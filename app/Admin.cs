// Yonetici paneli + canli kullanici durumu (aktif/offline, Microsoft/Crackli) + GitHub indirme istatistikleri.
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Nodes;

namespace Riven;

public static class Presence
{
    public const string DefaultTelemetryUrl = "https://corbel-launcher-default-rtdb.europe-west1.firebasedatabase.app/corbel_presence";
    static readonly object L = new();
    static readonly string LocalFile = Path.Combine(App.Home, "presence.json");
    static readonly HttpClient RemoteHttp = new() { Timeout = TimeSpan.FromSeconds(8) };

    public static string ClientId()
    {
        lock (App.DataLock)
        {
            var id = App.CfgStr("client_uid");
            if (string.IsNullOrWhiteSpace(id))
            {
                id = Convert.ToHexString(RandomNumberGenerator.GetBytes(8)).ToLowerInvariant();
                App.Cfg["client_uid"] = id;
                App.SaveCfg();
            }
            return id;
        }
    }

    public static JsonObject CurrentSnapshot(string status = "online")
    {
        var info = Auth.Info();
        var (user, _, _) = Auth.Current();
        var mode = (string)info["mode"] == "microsoft" ? "microsoft" : "cracked";
        bool mcRunning;
        lock (Instances.LaunchLock) mcRunning = App.Running.Count > 0;
        return new JsonObject
        {
            ["client_id"] = ClientId(),
            ["username"] = user,
            ["account_type"] = mode,
            ["version"] = App.Version,
            ["mc_running"] = mcRunning,
            ["status"] = status,
            ["os"] = OperatingSystem.IsWindows() ? "Windows" : OperatingSystem.IsMacOS() ? "macOS" : "Linux",
            ["last_seen"] = DateTime.UtcNow.ToString("o")
        };
    }

    public static void RecordLocal(string status = "online")
    {
        try
        {
            var snap = CurrentSnapshot(status);
            var cid = (string)snap["client_id"];
            lock (L)
            {
                var arr = App.ReadJson(LocalFile, new JsonArray()) as JsonArray ?? new JsonArray();
                JsonObject existing = null;
                foreach (var item in arr.OfType<JsonObject>())
                {
                    if ((string)item["client_id"] == cid && string.Equals((string)item["username"], (string)snap["username"], StringComparison.OrdinalIgnoreCase))
                    {
                        existing = item;
                        break;
                    }
                }
                if (existing == null)
                {
                    snap["first_seen"] = snap["last_seen"]?.DeepClone();
                    arr.Add(snap);
                }
                else
                {
                    foreach (var kv in snap) existing[kv.Key] = kv.Value?.DeepClone();
                }
                App.WriteJson(LocalFile, arr);
            }
        }
        catch { }
    }

    public static void PingRemote(string status = "online")
    {
        var url = App.CfgStr("telemetry_url", DefaultTelemetryUrl).Trim();
        if (string.IsNullOrEmpty(url)) url = DefaultTelemetryUrl;
        var key = App.CfgStr("telemetry_key").Trim();
        var snap = CurrentSnapshot(status);
        var cid = (string)snap["client_id"];
        try
        {
            if (url.Contains("firebaseio.com", StringComparison.OrdinalIgnoreCase) || url.Contains("firebasedatabase.app", StringComparison.OrdinalIgnoreCase) || url.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
            {
                var baseUrl = url.TrimEnd('/');
                if (baseUrl.EndsWith(".json", StringComparison.OrdinalIgnoreCase)) baseUrl = baseUrl[..^5];
                var target = $"{baseUrl}/{cid}.json" + (string.IsNullOrEmpty(key) ? "" : $"?auth={Uri.EscapeDataString(key)}");
                using var req = new HttpRequestMessage(HttpMethod.Put, target)
                {
                    Content = new StringContent(snap.ToJsonString(), Encoding.UTF8, "application/json")
                };
                RemoteHttp.Send(req).Dispose();
                return;
            }

            using var post = new HttpRequestMessage(HttpMethod.Post, url)
            {
                Content = new StringContent(snap.ToJsonString(), Encoding.UTF8, "application/json")
            };
            if (!string.IsNullOrEmpty(key))
            {
                if (url.Contains("supabase.co", StringComparison.OrdinalIgnoreCase))
                {
                    post.Headers.TryAddWithoutValidation("apikey", key);
                    post.Headers.TryAddWithoutValidation("Authorization", "Bearer " + key);
                    post.Headers.TryAddWithoutValidation("Prefer", "resolution=merge-duplicates");
                }
                else
                {
                    post.Headers.TryAddWithoutValidation("X-Api-Key", key);
                    post.Headers.TryAddWithoutValidation("Authorization", "Bearer " + key);
                }
            }
            RemoteHttp.Send(post).Dispose();
        }
        catch { }
    }

    public static void Start(CancellationToken ct)
    {
        Task.Run(async () =>
        {
            RecordLocal("online");
            PingRemote("online");
            while (!ct.IsCancellationRequested)
            {
                try { await Task.Delay(TimeSpan.FromSeconds(30), ct); } catch { break; }
                RecordLocal("online");
                PingRemote("online");
            }
        }, ct);
    }

    public static void SetOffline()
    {
        RecordLocal("offline");
        PingRemote("offline");
    }

    public static (JsonArray users, string source, string remoteError) FetchAllUsers()
    {
        RecordLocal("online");
        var byKey = new Dictionary<string, JsonObject>(StringComparer.OrdinalIgnoreCase);
        string source = "local";
        string remoteError = "";

        lock (L)
        {
            var local = App.ReadJson(LocalFile, new JsonArray()) as JsonArray ?? new JsonArray();
            foreach (var item in local.OfType<JsonObject>())
            {
                var k = $"{(string)item["client_id"]}|{(string)item["username"]}";
                byKey[k] = (JsonObject)item.DeepClone();
            }
        }

        var url = App.CfgStr("telemetry_url", DefaultTelemetryUrl).Trim();
        if (string.IsNullOrEmpty(url)) url = DefaultTelemetryUrl;
        var key = App.CfgStr("telemetry_key").Trim();
        if (!string.IsNullOrEmpty(url))
        {
            try
            {
                string fetchUrl = url;
                if (url.Contains("supabase.co", StringComparison.OrdinalIgnoreCase) && !url.Contains("select=", StringComparison.OrdinalIgnoreCase))
                    fetchUrl += (url.Contains('?') ? "&" : "?") + "select=*&order=last_seen.desc&limit=500";
                else if ((url.Contains("firebaseio.com", StringComparison.OrdinalIgnoreCase) || url.Contains("firebasedatabase.app", StringComparison.OrdinalIgnoreCase)) && !url.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
                    fetchUrl = url.TrimEnd('/') + ".json" + (string.IsNullOrEmpty(key) ? "" : $"?auth={Uri.EscapeDataString(key)}");

                using var req = new HttpRequestMessage(HttpMethod.Get, fetchUrl);
                if (!string.IsNullOrEmpty(key))
                {
                    if (url.Contains("supabase.co", StringComparison.OrdinalIgnoreCase))
                    {
                        req.Headers.TryAddWithoutValidation("apikey", key);
                        req.Headers.TryAddWithoutValidation("Authorization", "Bearer " + key);
                    }
                    else if (!url.Contains("firebaseio.com", StringComparison.OrdinalIgnoreCase) && !url.Contains("firebasedatabase.app", StringComparison.OrdinalIgnoreCase))
                    {
                        req.Headers.TryAddWithoutValidation("X-Api-Key", key);
                        req.Headers.TryAddWithoutValidation("Authorization", "Bearer " + key);
                    }
                }

                using var res = RemoteHttp.Send(req);
                res.EnsureSuccessStatusCode();
                var raw = res.Content.ReadAsStringAsync().GetAwaiter().GetResult();
                var node = JsonNode.Parse(raw);
                IEnumerable<JsonObject> remoteList = Enumerable.Empty<JsonObject>();
                if (node is JsonArray arr) remoteList = arr.OfType<JsonObject>();
                else if (node is JsonObject obj)
                {
                    if (obj["users"] is JsonArray ua) remoteList = ua.OfType<JsonObject>();
                    else remoteList = obj.Select(kv => kv.Value).OfType<JsonObject>();
                }
                foreach (var r in remoteList)
                {
                    var k = $"{(string)r["client_id"]}|{(string)r["username"]}";
                    byKey[k] = (JsonObject)r.DeepClone();
                }
                source = "remote+local";
            }
            catch (Exception e)
            {
                remoteError = e.Message;
            }
        }

        var now = DateTime.UtcNow;
        var list = new List<(DateTime ts, JsonObject obj)>();
        foreach (var u in byKey.Values)
        {
            DateTime lastSeen = DateTime.TryParse((string)u["last_seen"], null, System.Globalization.DateTimeStyles.AdjustToUniversal, out var parsed)
                ? parsed : DateTime.MinValue;
            bool isOnline = (string)u["status"] != "offline" && (now - lastSeen).TotalSeconds <= 90;
            u["online"] = isOnline;
            u["status"] = isOnline ? "online" : "offline";
            var acct = ((string)u["account_type"] ?? "cracked").ToLowerInvariant();
            u["account_type"] = acct == "microsoft" ? "microsoft" : "cracked";
            list.Add((lastSeen, u));
        }

        var outArr = new JsonArray();
        foreach (var (_, u) in list.OrderByDescending(x => (bool?)x.obj["online"] == true).ThenByDescending(x => x.ts))
            outArr.Add(u);

        return (outArr, source, remoteError);
    }
}

public static class Admin
{
    const string DefaultPin = "dy2811dy";
    public static string SessionToken { get; private set; } = "";
    static DateTime cacheAt = DateTime.MinValue;
    static JsonObject cachedGh;
    static string cachedRepo = "";

    static string HashPin(string pin) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes("corbel-admin:" + (pin ?? "")))).ToLowerInvariant();
    static string ExpectedHash()
    {
        var h = App.CfgStr("admin_pin_hash");
        return string.IsNullOrEmpty(h) ? HashPin(DefaultPin) : h;
    }

    public static bool IsUnlocked(HttpListenerRequest req)
    {
        var tok = req.Headers["X-Admin-Token"] ?? "";
        return !string.IsNullOrEmpty(SessionToken) && string.Equals(tok, SessionToken, StringComparison.Ordinal);
    }

    public static void Require(HttpListenerRequest req)
    {
        if (!IsUnlocked(req)) throw new ApiError("Yönetici yetkisi gerekli.", 403);
    }

    public static JsonObject Login(string pin)
    {
        if (!string.Equals(HashPin(pin), ExpectedHash(), StringComparison.OrdinalIgnoreCase))
            throw new ApiError("Hatalı yönetici şifresi / PIN.", 403);
        SessionToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(24)).Replace('+', '-').Replace('/', '_');
        return new JsonObject
        {
            ["ok"] = true,
            ["admin_token"] = SessionToken,
            ["is_default_pin"] = string.IsNullOrEmpty(App.CfgStr("admin_pin_hash"))
        };
    }

    public static JsonObject Logout()
    {
        SessionToken = "";
        return new JsonObject { ["ok"] = true };
    }

    public static JsonObject ChangePin(string oldPin, string newPin)
    {
        if (!string.Equals(HashPin(oldPin), ExpectedHash(), StringComparison.OrdinalIgnoreCase))
            throw new ApiError("Mevcut şifre hatalı.", 403);
        if (string.IsNullOrWhiteSpace(newPin) || newPin.Length < 4 || newPin.Length > 64)
            throw new ApiError("Yeni şifre 4-64 karakter olmalı.");
        App.Cfg["admin_pin_hash"] = HashPin(newPin);
        App.SaveCfg();
        return new JsonObject { ["ok"] = true };
    }

    public static JsonObject GetConfig()
    {
        var ghTok = App.CfgStr("github_token");
        var telKey = App.CfgStr("telemetry_key");
        return new JsonObject
        {
            ["stats_repo"] = App.CfgStr("stats_repo", App.DefaultStatsRepo),
            ["update_repo"] = App.UpdateRepo,
            ["auto_update_enabled"] = !string.IsNullOrWhiteSpace(App.UpdateRepo),
            ["has_github_token"] = !string.IsNullOrEmpty(ghTok),
            ["telemetry_url"] = string.IsNullOrWhiteSpace(App.CfgStr("telemetry_url")) ? Presence.DefaultTelemetryUrl : App.CfgStr("telemetry_url"),
            ["has_telemetry_key"] = !string.IsNullOrEmpty(telKey),
            ["is_default_pin"] = string.IsNullOrEmpty(App.CfgStr("admin_pin_hash"))
        };
    }

    public static JsonObject SaveConfig(JsonObject b)
    {
        if (b["stats_repo"] != null)
        {
            var r = ((string)b["stats_repo"] ?? "").Trim();
            if (r == "") r = App.DefaultStatsRepo;
            App.Cfg["stats_repo"] = r;
            cachedGh = null;
        }
        if (b["github_token"] != null)
        {
            var t = ((string)b["github_token"] ?? "").Trim();
            if (t != "__KEEP__") { App.Cfg["github_token"] = t; cachedGh = null; }
        }
        if (b["telemetry_url"] != null) App.Cfg["telemetry_url"] = ((string)b["telemetry_url"] ?? "").Trim();
        if (b["telemetry_key"] != null)
        {
            var k = ((string)b["telemetry_key"] ?? "").Trim();
            if (k != "__KEEP__") App.Cfg["telemetry_key"] = k;
        }
        App.SaveCfg();
        return GetConfig();
    }

    public static JsonObject GitHubStats(bool force = false)
    {
        var repo = App.CfgStr("stats_repo", App.DefaultStatsRepo).Trim();
        if (string.IsNullOrEmpty(repo)) repo = App.DefaultStatsRepo;
        if (!force && cachedGh != null && cachedRepo == repo && (DateTime.UtcNow - cacheAt).TotalSeconds < 60)
            return (JsonObject)cachedGh.DeepClone();

        var hdrs = new List<(string, string)> { ("Accept", "application/vnd.github+json") };
        var tok = App.CfgStr("github_token").Trim();
        if (!string.IsNullOrEmpty(tok)) hdrs.Add(("Authorization", "Bearer " + tok));

        try
        {
            var repoInfo = Net.Json($"https://api.github.com/repos/{repo}", hdrs.ToArray());
            var releasesNode = Net.Json($"https://api.github.com/repos/{repo}/releases?per_page=30", hdrs.ToArray()) as JsonArray ?? new JsonArray();

            long totalDownloads = 0;
            var releasesOut = new JsonArray();
            foreach (var rel in releasesNode.OfType<JsonObject>())
            {
                long relDownloads = 0;
                var assetsOut = new JsonArray();
                if (rel["assets"] is JsonArray assets)
                {
                    foreach (var a in assets.OfType<JsonObject>())
                    {
                        long dc = (long?)a["download_count"] ?? 0;
                        relDownloads += dc;
                        assetsOut.Add(new JsonObject
                        {
                            ["name"] = (string)a["name"] ?? "",
                            ["size"] = (long?)a["size"] ?? 0,
                            ["download_count"] = dc,
                            ["url"] = (string)a["browser_download_url"] ?? ""
                        });
                    }
                }
                totalDownloads += relDownloads;
                releasesOut.Add(new JsonObject
                {
                    ["tag_name"] = (string)rel["tag_name"] ?? "",
                    ["name"] = (string)rel["name"] ?? (string)rel["tag_name"] ?? "",
                    ["published_at"] = (string)rel["published_at"] ?? "",
                    ["prerelease"] = (bool?)rel["prerelease"] == true,
                    ["draft"] = (bool?)rel["draft"] == true,
                    ["downloads"] = relDownloads,
                    ["html_url"] = (string)rel["html_url"] ?? "",
                    ["assets"] = assetsOut
                });
            }

            var res = new JsonObject
            {
                ["ok"] = true,
                ["repo"] = repo,
                ["html_url"] = (string)repoInfo["html_url"] ?? $"https://github.com/{repo}",
                ["stars"] = (int?)repoInfo["stargazers_count"] ?? 0,
                ["forks"] = (int?)repoInfo["forks_count"] ?? 0,
                ["watchers"] = (int?)repoInfo["subscribers_count"] ?? (int?)repoInfo["watchers_count"] ?? 0,
                ["open_issues"] = (int?)repoInfo["open_issues_count"] ?? 0,
                ["default_branch"] = (string)repoInfo["default_branch"] ?? "main",
                ["updated_at"] = (string)repoInfo["pushed_at"] ?? (string)repoInfo["updated_at"] ?? "",
                ["total_downloads"] = totalDownloads,
                ["release_count"] = releasesOut.Count,
                ["latest_tag"] = releasesOut.FirstOrDefault() is JsonObject first ? (string)first["tag_name"] ?? "" : "",
                ["releases"] = releasesOut
            };
            cachedGh = (JsonObject)res.DeepClone();
            cachedRepo = repo;
            cacheAt = DateTime.UtcNow;
            return res;
        }
        catch (Exception e)
        {
            return new JsonObject
            {
                ["ok"] = false,
                ["repo"] = repo,
                ["error"] = e.Message,
                ["total_downloads"] = 0,
                ["releases"] = new JsonArray()
            };
        }
    }

    public static JsonObject Dashboard(bool forceGithub = false)
    {
        var (users, source, remoteError) = Presence.FetchAllUsers();
        int total = users.Count;
        int online = users.OfType<JsonObject>().Count(u => (bool?)u["online"] == true);
        int offline = total - online;
        int microsoft = users.OfType<JsonObject>().Count(u => (string)u["account_type"] == "microsoft");
        int cracked = total - microsoft;

        return new JsonObject
        {
            ["summary"] = new JsonObject
            {
                ["total_users"] = total,
                ["online_users"] = online,
                ["offline_users"] = offline,
                ["microsoft_users"] = microsoft,
                ["cracked_users"] = cracked,
                ["source"] = source,
                ["remote_error"] = remoteError,
                ["launcher_version"] = App.Version,
                ["auto_update_enabled"] = !string.IsNullOrWhiteSpace(App.UpdateRepo)
            },
            ["users"] = users,
            ["github"] = GitHubStats(forceGithub),
            ["config"] = GetConfig()
        };
    }
}
