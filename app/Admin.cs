// Yonetici paneli + canli kullanici durumu (aktif/offline, Microsoft/Crackli) + GitHub indirme istatistikleri.
using System.Net;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Nodes;

namespace Riven;

public static class Presence
{
    public const string DefaultServer = "https://corbel-launcher-default-rtdb.europe-west1.firebasedatabase.app/corbel_presence";
    public static string Server
    {
        get
        {
            var url = App.CfgStr("telemetry_url").Trim().TrimEnd('/');
            return url == "" || url == DefaultServer + ".json" || url == new Uri(DefaultServer).GetLeftPart(UriPartial.Authority)
                ? DefaultServer : url;
        }
    }
    public static bool SharingRequested => !App.Cfg.ContainsKey("telemetry_enabled")
        || (App.Cfg["telemetry_enabled"] is JsonValue v && v.TryGetValue<bool>(out var enabled) && enabled);
    public static bool Enabled => SharingRequested && ValidEndpoint(Server);
    public static bool ValidEndpoint(string url) => Uri.TryCreate(url, UriKind.Absolute, out var uri)
        && uri.Scheme == Uri.UriSchemeHttps && !string.IsNullOrEmpty(uri.Host) && uri.UserInfo.Length == 0;
    static (string url, string key) Endpoint()
    {
        lock (App.DataLock)
        {
            var url = Server;
            if (!Enabled || !ValidEndpoint(url)) return ("", "");
            if (url == DefaultServer) return (url, "");
            var key = AdminSecrets.Read(App.Cfg, "telemetry_key");
            if (key.Length == 0 && App.Cfg.ContainsKey("dpapi_v1_telemetry_key")) return ("", "");
            return (url, key);
        }
    }
    static bool IsSafeClientId(string cid) => !string.IsNullOrEmpty(cid) && cid.Length <= 64 && cid.All(c => char.IsLetterOrDigit(c) || c == '_' || c == '-');
    static readonly object L = new();
    static readonly string LocalFile = Path.Combine(App.Home, "presence.json");
    static readonly HttpClient RemoteHttp = new(new HttpClientHandler { AllowAutoRedirect = false }) { Timeout = TimeSpan.FromSeconds(8) };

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
        // Presence only needs the display name. Never refresh credentials on a heartbeat.
        var account = Auth.Data;
        var user = (string)account?["name"] ?? App.CfgStr("offline_name", "Player");
        var mode = account != null ? "microsoft" : "cracked";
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

    static volatile string sendError = "";
    public static string SendError => sendError;

    static void SendUpdate(HttpRequestMessage request)
    {
        using var response = RemoteHttp.Send(request);
        response.EnsureSuccessStatusCode();
        sendError = "";
    }

    public static void PingRemote(string status = "online")
    {
        try
        {
            var (url, key) = Endpoint();
            if (url.Length == 0)
            {
                sendError = Enabled ? "Sunucu ayarları okunamadı" : "";
                return;
            }
            var snap = CurrentSnapshot(status);
            var cid = (string)snap["client_id"];
            if (!IsSafeClientId(cid)) throw new InvalidDataException();
            if (url.Contains("firebaseio.com", StringComparison.OrdinalIgnoreCase) || url.Contains("firebasedatabase.app", StringComparison.OrdinalIgnoreCase) || url.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
            {
                if (url == DefaultServer)
                {
                    snap = PresenceEnvelope.Seal(snap);
                    cid = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(cid)));
                }
                var baseUrl = url.TrimEnd('/');
                if (baseUrl.EndsWith(".json", StringComparison.OrdinalIgnoreCase)) baseUrl = baseUrl[..^5];
                var target = $"{baseUrl}/{Uri.EscapeDataString(cid)}.json" + (string.IsNullOrEmpty(key) ? "" : $"?auth={Uri.EscapeDataString(key)}");
                using var req = new HttpRequestMessage(HttpMethod.Put, target)
                {
                    Content = new StringContent(snap.ToJsonString(), Encoding.UTF8, "application/json")
                };
                SendUpdate(req);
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
            SendUpdate(post);
        }
        catch (Exception e)
        {
            // Never log request URLs, credentials or response bodies.
            var reason = e switch
            {
                HttpRequestException { StatusCode: { } code } => $"HTTP {(int)code}",
                OperationCanceledException => "Zaman aşımı",
                HttpRequestException => "Bağlantı hatası",
                CryptographicException => "Şifreleme hatası",
                _ => "Durum hazırlanamadı"
            };
            if (sendError != reason) App.Log("Uzak durum gönderilemedi: " + reason);
            sendError = reason;
        }
    }

    public static Task Start(CancellationToken ct) => Task.Run(async () =>
    {
        while (!ct.IsCancellationRequested)
        {
            RecordLocal("online");
            PingRemote("online");
            try { await Task.Delay(TimeSpan.FromSeconds(30), ct); }
            catch (OperationCanceledException) when (ct.IsCancellationRequested) { break; }
        }
    });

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

        var (url, key) = Endpoint();
        if (!string.IsNullOrEmpty(url))
        {
            try
            {
                using var reader = url == DefaultServer ? PresenceEnvelope.OpenReader() : null;
                string fetchUrl = url;
                if (url.Contains("supabase.co", StringComparison.OrdinalIgnoreCase) && !url.Contains("select=", StringComparison.OrdinalIgnoreCase))
                    fetchUrl += (url.Contains('?') ? "&" : "?") + "select=*&order=last_seen.desc&limit=500";
                else if (url.Contains("firebaseio.com", StringComparison.OrdinalIgnoreCase) || url.Contains("firebasedatabase.app", StringComparison.OrdinalIgnoreCase))
                {
                    if (!url.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
                        fetchUrl = url.TrimEnd('/') + ".json";
                    if (!string.IsNullOrEmpty(key)) fetchUrl += $"?auth={Uri.EscapeDataString(key)}";
                }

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
                PresenceEnvelope.Merge(byKey, remoteList, reader);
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
    // Varsayilan PIN duz metin yerine PBKDF2-SHA256 (100k iterasyon) olarak saklanir.
    const string DefaultPinSaltB64 = "nzx6HlstgEbEqR9+O20ghQ==";
    const string DefaultPinHashB64 = "DUbPszJOBW/NuzT3WSxV0VP5Z5eI9aFmA1eSirZM8Ow=";
    const int Pbkdf2Iterations = 100_000;
    const int MaxFailedAttempts = 5;
    static readonly TimeSpan SessionLifetime = TimeSpan.FromHours(12);

    static readonly object AuthLock = new();
    static int failedAttempts;
    static DateTime lockedUntil = DateTime.MinValue;
    static DateTime sessionExpires = DateTime.MinValue;

    public static string SessionToken { get; private set; } = "";
    static DateTime cacheAt = DateTime.MinValue;
    static JsonObject cachedGh;
    static string cachedRepo = "";

    static string LegacyHashPin(string pin) => Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes("corbel-admin:" + (pin ?? "")))).ToLowerInvariant();
    static string HashPinPbkdf2(string pin)
    {
        var salt = RandomNumberGenerator.GetBytes(16);
        var hash = Rfc2898DeriveBytes.Pbkdf2(Encoding.UTF8.GetBytes(pin ?? ""), salt, Pbkdf2Iterations, HashAlgorithmName.SHA256, 32);
        return $"pbkdf2${Pbkdf2Iterations}${Convert.ToBase64String(salt)}${Convert.ToBase64String(hash)}";
    }
    static bool VerifyPin(string pin)
    {
        var input = Encoding.UTF8.GetBytes(pin ?? "");
        var stored = App.CfgStr("admin_pin_hash");
        if (string.IsNullOrEmpty(stored))
        {
            var salt = Convert.FromBase64String(DefaultPinSaltB64);
            var expected = Convert.FromBase64String(DefaultPinHashB64);
            var actual = Rfc2898DeriveBytes.Pbkdf2(input, salt, Pbkdf2Iterations, HashAlgorithmName.SHA256, expected.Length);
            return CryptographicOperations.FixedTimeEquals(actual, expected);
        }
        if (stored.StartsWith("pbkdf2$", StringComparison.Ordinal))
        {
            var parts = stored.Split('$');
            if (parts.Length != 4 || !int.TryParse(parts[1], out var iters) || iters < 10_000) return false;
            try
            {
                var salt = Convert.FromBase64String(parts[2]);
                var expected = Convert.FromBase64String(parts[3]);
                var actual = Rfc2898DeriveBytes.Pbkdf2(input, salt, iters, HashAlgorithmName.SHA256, expected.Length);
                return CryptographicOperations.FixedTimeEquals(actual, expected);
            }
            catch { return false; }
        }
        // Eski config.json'lardaki SHA-256 hash ile geriye donuk uyumluluk.
        var legacyActual = Encoding.UTF8.GetBytes(LegacyHashPin(pin));
        var legacyExpected = Encoding.UTF8.GetBytes(stored.ToLowerInvariant());
        return CryptographicOperations.FixedTimeEquals(legacyActual, legacyExpected);
    }
    static void CheckLockout()
    {
        if (DateTime.UtcNow < lockedUntil)
        {
            var left = Math.Max(1, (int)Math.Ceiling((lockedUntil - DateTime.UtcNow).TotalSeconds));
            throw new ApiError($"Çok fazla hatalı deneme. {left} sn sonra tekrar dene.", 429);
        }
    }
    static void RegisterFailure()
    {
        failedAttempts++;
        if (failedAttempts >= MaxFailedAttempts)
        {
            var mult = Math.Min(15, 1 + (failedAttempts - MaxFailedAttempts));
            lockedUntil = DateTime.UtcNow.AddSeconds(60 * mult);
        }
    }

    public static bool IsUnlocked(HttpListenerRequest req)
    {
        lock (AuthLock)
        {
            if (string.IsNullOrEmpty(SessionToken) || DateTime.UtcNow > sessionExpires) { SessionToken = ""; return false; }
            var tok = Encoding.UTF8.GetBytes(req.Headers["X-Admin-Token"] ?? "");
            var cur = Encoding.UTF8.GetBytes(SessionToken);
            return tok.Length == cur.Length && CryptographicOperations.FixedTimeEquals(tok, cur);
        }
    }

    public static void Require(HttpListenerRequest req)
    {
        if (!IsUnlocked(req)) throw new ApiError("Yönetici yetkisi gerekli.", 403);
    }

    public static JsonObject Login(string pin)
    {
        lock (AuthLock)
        {
            CheckLockout();
            if (!VerifyPin(pin))
            {
                RegisterFailure();
                throw new ApiError("Hatalı yönetici şifresi / PIN.", 403);
            }
            failedAttempts = 0;
            lockedUntil = DateTime.MinValue;
            SessionToken = Convert.ToBase64String(RandomNumberGenerator.GetBytes(24)).Replace('+', '-').Replace('/', '_');
            sessionExpires = DateTime.UtcNow.Add(SessionLifetime);
            return new JsonObject
            {
                ["ok"] = true,
                ["admin_token"] = SessionToken,
                ["is_default_pin"] = string.IsNullOrEmpty(App.CfgStr("admin_pin_hash"))
            };
        }
    }

    public static JsonObject Logout()
    {
        lock (AuthLock)
        {
            SessionToken = "";
            sessionExpires = DateTime.MinValue;
        }
        return new JsonObject { ["ok"] = true };
    }

    public static JsonObject ChangePin(string oldPin, string newPin)
    {
        lock (AuthLock)
        {
            CheckLockout();
            if (!VerifyPin(oldPin))
            {
                RegisterFailure();
                throw new ApiError("Mevcut şifre hatalı.", 403);
            }
            if (string.IsNullOrWhiteSpace(newPin) || newPin.Length < 4 || newPin.Length > 64)
                throw new ApiError("Yeni şifre 4-64 karakter olmalı.");
            failedAttempts = 0;
            lockedUntil = DateTime.MinValue;
            App.Cfg["admin_pin_hash"] = HashPinPbkdf2(newPin);
            App.SaveCfg();
            return new JsonObject { ["ok"] = true };
        }
    }

    public static JsonObject GetConfig()
    {
        var ghTok = AdminSecrets.Read(App.Cfg, "github_token");
        var telKey = AdminSecrets.Read(App.Cfg, "telemetry_key");
        return new JsonObject
        {
            ["stats_repo"] = App.CfgStr("stats_repo", App.DefaultStatsRepo),
            ["update_repo"] = App.UpdateRepo,
            ["auto_update_enabled"] = Updater.Enabled,
            ["has_github_token"] = !string.IsNullOrEmpty(ghTok),
            ["telemetry_url"] = Presence.Server,
            ["telemetry_enabled"] = Presence.Enabled,
            ["sharing_requested"] = Presence.SharingRequested,
            ["has_telemetry_key"] = !string.IsNullOrEmpty(telKey),
            ["is_default_pin"] = string.IsNullOrEmpty(App.CfgStr("admin_pin_hash"))
        };
    }

    public static JsonObject SaveConfig(JsonObject b)
    {
        lock (App.DataLock)
        {
            var next = (JsonObject)App.Cfg.DeepClone();
            if (b["telemetry_url"] != null || b["telemetry_enabled"] != null)
            {
                var target = ((string)b["telemetry_url"] ?? Presence.Server).Trim();
                bool enabled = (bool?)b["telemetry_enabled"] ?? Presence.SharingRequested;
                if (target.Length == 0) target = Presence.DefaultServer;
                if (enabled && target.Length > 0 && !Presence.ValidEndpoint(target)) throw new ApiError("Geçerli bir HTTPS adresi girin.");
                if (target != Presence.Server) AdminSecrets.Set(next, "telemetry_key", "");
                next["telemetry_enabled"] = enabled;
            }
            if (b["stats_repo"] != null)
            {
                var r = ((string)b["stats_repo"] ?? "").Trim();
                if (r == "") r = App.DefaultStatsRepo;
                next["stats_repo"] = r;
                cachedGh = null;
            }
            if (b["github_token"] != null)
            {
                var t = ((string)b["github_token"] ?? "").Trim();
                if (t != "__KEEP__") { AdminSecrets.Set(next, "github_token", t); cachedGh = null; }
            }
            if (b["telemetry_url"] != null) next["telemetry_url"] = ((string)b["telemetry_url"] ?? "").Trim();
            if (b["telemetry_key"] != null)
            {
                var k = ((string)b["telemetry_key"] ?? "").Trim();
                if (k != "__KEEP__") AdminSecrets.Set(next, "telemetry_key", k);
            }
            App.WriteJson(App.ConfigFile, next);
            App.Cfg = next;
        }
        return GetConfig();
    }

    public static JsonObject GitHubStats(bool force = false)
    {
        var repo = App.CfgStr("stats_repo", App.DefaultStatsRepo).Trim();
        if (string.IsNullOrEmpty(repo)) repo = App.DefaultStatsRepo;
        if (!force && cachedGh != null && cachedRepo == repo && (DateTime.UtcNow - cacheAt).TotalSeconds < 60)
            return (JsonObject)cachedGh.DeepClone();

        var hdrs = new List<(string, string)> { ("Accept", "application/vnd.github+json") };
        var tok = AdminSecrets.Read(App.Cfg, "github_token").Trim();
        if (!string.IsNullOrEmpty(tok)) hdrs.Add(("Authorization", "Bearer " + tok));

        try
        {
            var repoInfo = Net.Json($"https://api.github.com/repos/{repo}", hdrs.ToArray());
            IEnumerable<JsonObject> Releases()
            {
                for (int page = 1; ; page++)
                {
                    var batch = Net.Json($"https://api.github.com/repos/{repo}/releases?per_page=100&page={page}", hdrs.ToArray())
                        as JsonArray ?? throw new ApiError("GitHub sürüm listesi okunamadı.");
                    foreach (var release in batch.OfType<JsonObject>()) yield return release;
                    if (batch.Count < 100) yield break;
                }
            }

            long totalDownloads = 0;
            var releasesOut = new JsonArray();
            foreach (var rel in Releases())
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

    public static JsonObject Dashboard(bool forceGithub = false, bool includeGithub = true)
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
                ["send_error"] = Presence.Enabled ? Presence.SendError : "",
                ["launcher_version"] = App.Version,
                ["auto_update_enabled"] = Updater.Enabled
            },
            ["users"] = users,
            ["github"] = includeGithub ? GitHubStats(forceGithub) : null,
            ["config"] = GetConfig()
        };
    }
}
