// Donanim algilama + donanima gore oyun ici ayar (options.txt) ve Java (JVM) ayari. FPS BOOST kullanir.
using System.Diagnostics;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;

namespace Riven;

public static class Hardware
{
    public record Info(long RamMb, int Cores, string Cpu, string Gpu, bool Discrete, string Tier);
    public record Profile(string Tier, int RamMb, int XmsMb, string[] Jvm);

    static Info cache;
    static readonly object L = new();

    public static string TierName(string t) => t switch { "low" => "Düşük", "mid" => "Orta", "high" => "Yüksek", "ultra" => "Ultra", _ => t };

    static string Run(string exe, string args, int ms = 6000)
    {
        try
        {
            using var p = Process.Start(new ProcessStartInfo(exe, args) { RedirectStandardOutput = true, RedirectStandardError = true, UseShellExecute = false, CreateNoWindow = true });
            if (p == null) return "";
            var t = p.StandardOutput.ReadToEndAsync();
            if (!p.WaitForExit(ms)) { try { p.Kill(true); } catch { } return ""; }
            return t.GetAwaiter().GetResult();
        }
        catch { return ""; }
    }

    // Ekran kartı puanı (0 = tümleşik/zayıf ... 3 = güçlü ayrık kart)
    static double GpuScore(string g, out bool discrete)
    {
        var u = (g ?? "").ToUpperInvariant();
        discrete = Regex.IsMatch(u, @"NVIDIA|GEFORCE|RTX|GTX|QUADRO|RADEON RX|RADEON PRO|ARC A|ARC B|ARC PRO|TESLA");
        if (!discrete) return Regex.IsMatch(u, @"IRIS XE|RADEON (6|7|8)\d\dM|ARC GRAPHICS") ? 1 : 0;
        var m = Regex.Match(u, @"RTX\s*(\d)0\d\d");
        if (m.Success) return int.Parse(m.Groups[1].Value) >= 3 ? 3 : 2.5;
        if (u.Contains("RTX")) return 2.5;
        if (Regex.IsMatch(u, @"GTX\s*(16|10)\d\d")) return 2;
        if (u.Contains("GTX")) return 1.2;
        m = Regex.Match(u, @"RX\s*(\d)\d\d\d");
        if (m.Success) return int.Parse(m.Groups[1].Value) >= 6 ? 3 : 2;
        if (Regex.IsMatch(u, @"RX\s*\d\d\d\b")) return 1.5;
        if (Regex.IsMatch(u, @"ARC (A7|A5|B)")) return 2.5;
        return 2;
    }

    public static Info Detect()
    {
        lock (L)
        {
            if (cache != null) return cache;
            long ram = 0; try { ram = GC.GetGCMemoryInfo().TotalAvailableMemoryBytes / 1048576; } catch { }
            if (ram <= 0) ram = 8192;
            int cores = Math.Max(1, Environment.ProcessorCount);
            string cpu = ""; var gpus = new List<string>();
            try
            {
                if (OperatingSystem.IsWindows())
                {
                    // PowerShell süreci başlatmak yerine doğrudan Kayıt Defteri'nden oku (daha hızlı ve antivirüs dostu).
                    try
                    {
                        using var cpuKey = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(@"HARDWARE\DESCRIPTION\System\CentralProcessor\0");
                        cpu = (cpuKey?.GetValue("ProcessorNameString") as string ?? "").Trim();
                    }
                    catch { }
                    try
                    {
                        using var gpuClass = Microsoft.Win32.Registry.LocalMachine.OpenSubKey(@"SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}");
                        if (gpuClass != null)
                        {
                            foreach (var sub in gpuClass.GetSubKeyNames())
                            {
                                if (!Regex.IsMatch(sub, @"^\d{4}$")) continue;
                                try
                                {
                                    using var sk = gpuClass.OpenSubKey(sub);
                                    var desc = (sk?.GetValue("DriverDesc") as string ?? "").Trim();
                                    if (!string.IsNullOrEmpty(desc)) gpus.Add(desc);
                                }
                                catch { }
                            }
                        }
                    }
                    catch { }
                    if (cpu == "") cpu = Environment.GetEnvironmentVariable("PROCESSOR_IDENTIFIER") ?? "";
                }
                else
                {
                    foreach (var l in Run("lspci", "").Split('\n')) { var m = Regex.Match(l, @"(VGA compatible controller|3D controller|Display controller):\s*(.+)$"); if (m.Success) gpus.Add(m.Groups[2].Value.Trim()); }
                    try { foreach (var l in File.ReadLines("/proc/cpuinfo")) if (l.StartsWith("model name")) { cpu = l[(l.IndexOf(':') + 1)..].Trim(); break; } } catch { }
                }
            }
            catch { }
            gpus = gpus.Where(x => !Regex.IsMatch(x, "Basic Render|Basic Display|Virtual|Remote|Hyper-V|VMware|QXL", RegexOptions.IgnoreCase)).ToList();
            string best = ""; double bs = -1; bool disc = false;
            foreach (var g in gpus) { var s = GpuScore(g, out var d); if (s > bs) { bs = s; best = g; disc = d; } }
            if (bs < 0) bs = 0;
            double ramGb = ram / 1024.0;
            double ramS = ramGb >= 31 ? 3 : ramGb >= 15 ? 2 : ramGb >= 7 ? 1 : 0;
            double cpuS = cores >= 12 ? 3 : cores >= 8 ? 2 : cores >= 6 ? 1.5 : cores >= 4 ? 1 : 0;
            double sc = bs * 1.5 + cpuS + ramS;
            var tier = sc <= 2.5 ? "low" : sc <= 5 ? "mid" : sc <= 8 ? "high" : "ultra";
            if ((!disc || ramGb < 7) && (tier == "high" || tier == "ultra")) tier = "mid";
            cache = new Info(ram, cores, string.IsNullOrWhiteSpace(cpu) ? "Bilinmeyen işlemci" : cpu, string.IsNullOrWhiteSpace(best) ? "Bilinmeyen ekran kartı" : best, disc, tier);
            return cache;
        }
    }

    public static Profile Build(Info h)
    {
        long total = h.RamMb;
        int ram = total <= 4608 ? 2048 : (int)Math.Clamp((long)(total * 0.45), 3072, 8192);
        ram = ram / 256 * 256;
        bool big = h.Tier == "high" || h.Tier == "ultra";
        int xms = big && total >= 12288 ? ram : Math.Max(1024, ram / 2) / 256 * 256;
        int pgc = Math.Clamp(h.Cores - 1, 2, 8), conc = Math.Max(1, pgc / 4);
        var j = new List<string> { "-XX:+UnlockExperimentalVMOptions", "-XX:+UseG1GC", "-XX:+ParallelRefProcEnabled", "-XX:+DisableExplicitGC", "-XX:+PerfDisableSharedMem", "-Xshare:auto",
            $"-XX:ParallelGCThreads={pgc}", $"-XX:ConcGCThreads={conc}" };
        switch (h.Tier)
        {
            case "low": j.AddRange(new[] { "-XX:MaxGCPauseMillis=100", "-XX:G1HeapRegionSize=4M", "-XX:G1NewSizePercent=20", "-XX:G1ReservePercent=15" }); break;
            case "mid": j.AddRange(new[] { "-XX:MaxGCPauseMillis=60", "-XX:G1HeapRegionSize=8M", "-XX:G1NewSizePercent=25", "-XX:G1MaxNewSizePercent=40", "-XX:G1ReservePercent=20", "-XX:InitiatingHeapOccupancyPercent=20", "-XX:ReservedCodeCacheSize=256M" }); break;
            default: j.AddRange(new[] { "-XX:MaxGCPauseMillis=40", "-XX:G1HeapRegionSize=16M", "-XX:G1NewSizePercent=30", "-XX:G1MaxNewSizePercent=45", "-XX:G1ReservePercent=20", "-XX:InitiatingHeapOccupancyPercent=15",
                "-XX:G1MixedGCCountTarget=4", "-XX:G1MixedGCLiveThresholdPercent=90", "-XX:G1HeapWastePercent=5", "-XX:SurvivorRatio=32", "-XX:MaxTenuringThreshold=1", "-XX:ReservedCodeCacheSize=512M", "-XX:+UseStringDeduplication" }); break;
        }
        return new Profile(h.Tier, ram, xms, j.ToArray());
    }

    // Güvenli anahtarlar her zaman yazılır; grafik modu / bulut / AO gibi sürüme göre biçimi değişenler yalnızca options.txt'te "version:" satırı varsa (oyun en az bir kez açılıp kapanmışsa).
    static (Dictionary<string, string> safe, Dictionary<string, string> full) Opts(string tier)
    {
        int rd = tier switch { "low" => 6, "mid" => 10, "high" => 14, _ => 20 };
        int sim = tier switch { "low" => 5, "mid" => 8, "high" => 10, _ => 14 };
        var safe = new Dictionary<string, string>
        {
            ["renderDistance"] = rd.ToString(), ["simulationDistance"] = sim.ToString(), ["maxFps"] = tier == "low" ? "144" : "260", ["enableVsync"] = "false",
            ["particles"] = tier switch { "low" => "2", "mid" => "1", _ => "0" },
            ["entityDistanceScaling"] = tier switch { "low" => "0.5", "mid" => "0.75", "high" => "1.0", _ => "1.25" },
            ["biomeBlendRadius"] = tier switch { "low" => "0", "mid" => "1", "high" => "2", _ => "3" },
            ["mipmapLevels"] = tier switch { "low" => "0", "mid" => "2", _ => "4" },
            ["entityShadows"] = tier == "low" ? "false" : "true",
        };
        var full = new Dictionary<string, string>
        {
            ["graphicsMode"] = tier is "low" or "mid" ? "0" : "1", ["improvedTransparency"] = "false", ["fancyGraphics"] = tier == "low" ? "false" : "true", ["ao"] = tier == "low" ? "false" : "true",
            ["renderClouds"] = tier == "low" ? "\"false\"" : "\"fast\"", ["cloudStatus"] = tier == "low" ? "\"off\"" : "\"fast\"",
        };
        return (safe, full);
    }

    static bool HasVersion(string opt) { try { return File.Exists(opt) && File.ReadLines(opt).Any(l => l.StartsWith("version:")); } catch { return false; } }

    static void OptionsSet(string opt, Dictionary<string, string> kv)
    {
        var lines = File.Exists(opt) ? File.ReadAllLines(opt).ToList() : new List<string>();
        foreach (var (k, v) in kv)
        {
            int i = lines.FindIndex(l => l.StartsWith(k + ":")); var line = k + ":" + v;
            if (i >= 0) lines[i] = line; else lines.Add(line);
        }
        File.WriteAllLines(opt, lines);
    }

    static void SetInst(string id, Action<JsonObject> f)
    {
        lock (App.DataLock)
        {
            var items = App.LoadInstances(); var it = items.OfType<JsonObject>().FirstOrDefault(i => (string)i["id"] == id); if (it == null) return;
            f(it); App.WriteJson(App.InstancesFile, items);
        }
    }

    public static string Describe(Info h) => $"{h.Cpu} ({h.Cores} iş parçacığı) • {h.Gpu} • {Math.Round(h.RamMb / 1024.0, 1)} GB RAM";

    /// <summary>FPS BOOST: donanımı okur, instance'a RAM + JVM bayraklarını yazar, oyun içi ayarları options.txt'ye işler.</summary>
    public static string Apply(JsonObject inst)
    {
        var h = Detect(); var p = Build(h); var id = (string)inst["id"];
        SetInst(id, it =>
        {
            it["ram"] = p.RamMb; it["jvm_xms"] = p.XmsMb; it["hw_tier"] = h.Tier; it["hw_full_done"] = false;
            it["jvm_args"] = new JsonArray(p.Jvm.Select(x => (JsonNode)x).ToArray());
        });
        var gd = App.InstanceDir(inst); Directory.CreateDirectory(gd); var opt = Path.Combine(gd, "options.txt");
        var (safe, full) = Opts(h.Tier); OptionsSet(opt, safe);
        bool fullNow = HasVersion(opt); if (fullNow) { OptionsSet(opt, full); SetInst(id, it => it["hw_full_done"] = true); }
        App.Log($"FPS BOOST donanım: {Describe(h)} → seviye {TierName(h.Tier)}, RAM {p.RamMb} MB, render mesafesi {safe["renderDistance"]}");
        return $"Seviye: {TierName(h.Tier)} • Java: {p.RamMb / 1024.0:0.#} GB RAM + {(h.Tier is "low" ? "hafif" : "gelişmiş")} G1 ayarları • Render mesafesi {safe["renderDistance"]}";
    }

    /// <summary>Her oyun başlatışında: instance henüz donanıma göre ayarlanmadıysa otomatik olarak en yüksek FPS profilini uygular; grafik/bulut ayarları eksikse options.txt'ye işler.</summary>
    public static void OnLaunch(JsonObject inst, string gameDir)
    {
        var tier = (string)inst["hw_tier"];
        if (string.IsNullOrEmpty(tier))
        {
            var h = Detect();
            var p = Build(h);
            var id = (string)inst["id"];
            tier = h.Tier;
            inst["ram"] = p.RamMb;
            inst["jvm_xms"] = p.XmsMb;
            inst["hw_tier"] = h.Tier;
            inst["hw_full_done"] = false;
            inst["jvm_args"] = new JsonArray(p.Jvm.Select(x => (JsonNode)x).ToArray());
            SetInst(id, it =>
            {
                it["ram"] = p.RamMb;
                it["jvm_xms"] = p.XmsMb;
                it["hw_tier"] = h.Tier;
                it["hw_full_done"] = false;
                it["jvm_args"] = new JsonArray(p.Jvm.Select(x => (JsonNode)x).ToArray());
            });
            Directory.CreateDirectory(gameDir);
            var opt0 = Path.Combine(gameDir, "options.txt");
            var (safe, full) = Opts(h.Tier);
            OptionsSet(opt0, safe);
            if (HasVersion(opt0))
            {
                OptionsSet(opt0, full);
                inst["hw_full_done"] = true;
                SetInst(id, it => it["hw_full_done"] = true);
            }
            App.Log($"Otomatik FPS ayarı ({inst["name"]}): {Describe(h)} → seviye {TierName(h.Tier)}, RAM {p.RamMb} MB, render mesafesi {safe["renderDistance"]}");
            return;
        }
        if ((bool?)inst["hw_full_done"] == true) return;
        var opt = Path.Combine(gameDir, "options.txt");
        if (!HasVersion(opt)) return;
        OptionsSet(opt, Opts(tier).full);
        inst["hw_full_done"] = true;
        SetInst((string)inst["id"], it => it["hw_full_done"] = true);
    }
}
