using System.Diagnostics;
using System.Text.Json.Nodes;

namespace Riven;

internal static class Updater
{
    static readonly object Gate = new();
    static readonly HttpClient Http = new() { Timeout = TimeSpan.FromMinutes(5) };
    static readonly string Folder = Path.Combine(App.Home, "updates");
    static CancellationTokenSource active;
    static UpdatePackage ready;
    static string path, state = "idle";
    static bool installed, restarting, stopping;
    public static bool Enabled => (bool?)App.Cfg["auto_update"] ?? true;

    public static JsonObject Snapshot()
    {
        lock (Gate) return new JsonObject { ["enabled"] = Enabled, ["state"] = state, ["version"] = ready?.Version };
    }

    public static void Start(CancellationToken shutdown)
    {
        installed = OperatingSystem.IsWindows() && File.Exists(Path.Combine(App.Base, "unins000.exe"));
        if (!installed) { state = "portable"; return; }
        _ = Task.Run(async () =>
        {
            try
            {
                await Task.Delay(3000, shutdown);
                while (!shutdown.IsCancellationRequested)
                {
                    lock (Gate) Check();
                    await Task.Delay(TimeSpan.FromMinutes(3), shutdown);
                }
            }
            catch (OperationCanceledException) { }
        });
    }

    public static JsonObject Set(bool enabled)
    {
        lock (Gate)
        {
            lock (App.DataLock)
            {
                bool previous = Enabled;
                App.Cfg["auto_update"] = enabled;
                try { App.SaveCfg(); }
                catch { App.Cfg["auto_update"] = previous; throw; }
            }
            if (!enabled)
            {
                active?.Cancel();
                active = null;
                ready = null;
                restarting = false;
                state = "off";
                if (path != null) Remove(path);
            }
            else Check();
            return Snapshot();
        }
    }

    static async Task RestartWhenIdle()
    {
        while (true)
        {
            lock (Gate)
            {
                if (stopping || !Enabled || ready == null) return;
                lock (Instances.LaunchLock)
                {
                    if (App.Running.Count == 0 && App.Preparing == null)
                    {
                        restarting = true;
                        break;
                    }
                }
            }
            await Task.Delay(3000);
        }
        Program.CloseForUpdate();
    }

    static void Check()
    {
        if (!Enabled || !installed || stopping || active != null || ready != null) return;
        state = "checking";
        var job = active = new CancellationTokenSource(TimeSpan.FromMinutes(5));
        _ = Task.Run(() => Fetch(job));
    }

    static void Remove(string name)
    {
        try { File.Delete(name); } catch (IOException) { } catch (UnauthorizedAccessException) { }
    }

    static void Verify(UpdatePackage package, string name, Stream file)
    {
        package.Verify(file);
        var info = FileVersionInfo.GetVersionInfo(name);
        if (info.ProductName?.Trim() != "Corbel Launcher" || info.ProductVersion?.Trim() != package.Version)
            throw new InvalidDataException("Unexpected installer metadata.");
    }

    static async Task Fetch(CancellationTokenSource job)
    {
        var token = job.Token;
        string part = Path.Combine(Folder, Guid.NewGuid().ToString("N") + ".part");
        try
        {
            using var request = new HttpRequestMessage(HttpMethod.Get, $"https://api.github.com/repos/{UpdatePackage.Repo}/releases/latest");
            request.Headers.UserAgent.ParseAdd("CorbelLauncher/" + App.Version);
            using var response = await Http.SendAsync(request, token);
            response.EnsureSuccessStatusCode();
            var package = UpdatePackage.Select(JsonNode.Parse(await response.Content.ReadAsStringAsync(token)), App.Version);
            lock (Gate)
            {
                if (active != job) return;
                if (package == null) { state = "current"; return; }
                state = "downloading";
            }
            Directory.CreateDirectory(Folder);
            var target = Path.Combine(Folder, $"Corbel-Launcher-{package.Version}-Setup.exe");
            bool cached = false;
            if (File.Exists(target))
            {
                using var old = File.OpenRead(target);
                try { Verify(package, target, old); cached = true; } catch (InvalidDataException) { }
            }
            if (!cached)
            {
                using var download = await Http.GetAsync(package.Url, HttpCompletionOption.ResponseHeadersRead, token);
                download.EnsureSuccessStatusCode();
                if (download.Content.Headers.ContentLength is long size && size != package.Size) throw new InvalidDataException();
                await using var input = await download.Content.ReadAsStreamAsync(token);
                using (var output = new FileStream(part, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                {
                    var buffer = new byte[81920];
                    int n;
                    while ((n = await input.ReadAsync(buffer, token)) > 0)
                    {
                        if (output.Position + n > package.Size) throw new InvalidDataException();
                        await output.WriteAsync(buffer.AsMemory(0, n), token);
                    }
                }
                using (var check = File.OpenRead(part)) Verify(package, part, check);
                lock (Gate)
                {
                    if (active != job) return;
                    File.Move(part, target, true);
                }
            }
            if (!PublisherTrust.AllowsVerifiedRelease(target)) throw new InvalidDataException("Yayıncı doğrulaması başarısız.");
            lock (Gate)
            {
                if (active != job || !Enabled) return;
                path = target;
                ready = package;
                state = "ready";
                App.Log($"Corbel {package.Version} hazır.");
            }
            await RestartWhenIdle();
        }
        catch (Exception e)
        {
            lock (Gate) if (active == job) { state = "error"; App.Log("Güncelleme denetimi başarısız: " + e.Message); }
        }
        finally
        {
            Remove(part);
            lock (Gate) if (active == job) active = null;
            job.Dispose();
        }
    }

    public static void OnExit()
    {
        lock (Gate)
        {
            stopping = true;
            active?.Cancel();
            active = null;
            if (!Enabled || !installed || ready == null || state != "ready") return;
            lock (Instances.LaunchLock) if (App.Running.Count != 0 || App.Preparing != null) return;
            try
            {
                using var file = File.OpenRead(path);
                Verify(ready, path, file);
                if (!PublisherTrust.AllowsVerifiedRelease(path)) return;
                var setup = new ProcessStartInfo(path) { UseShellExecute = false };
                foreach (var arg in new[] { "/SP-", "/VERYSILENT", "/SUPPRESSMSGBOXES", "/NORESTART",
                    "/NOCLOSEAPPLICATIONS", "/MERGETASKS=!resetsharingpreferences,!disableupdates",
                    "/DIR=" + Path.TrimEndingDirectorySeparator(App.Base) })
                    setup.ArgumentList.Add(arg);
                if (restarting) setup.ArgumentList.Add("/CORBELRESTART=1");
                Process.Start(setup);
            }
            catch (Exception e) { App.Log("Güncelleme kurulamadı: " + e.Message); }
        }
    }
}
