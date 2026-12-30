using System.Security.Cryptography;
using System.Text.Json;
using System.Text.Json.Nodes;

namespace Riven;

internal static class PresenceEnvelope
{
    const string PublicKey = "MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEAwzxH7Wt8jPZx0oofDVvi82X1x79QQy2Af6MjGMOC1KiAKKfIawcp37h6myMJBn0i1+q7s42znPovpkQU0bTxostxUmVtw0sF4lfQ8Vj2mg3Htt4FR896Dh+07Hi+wOj8CMGey3V6gMw38vVeFFym/TiaHIKRbGyux25Fz1dH26O36TyHKqnVi/Xw1s/mv67ZLorbebmz4lt4libixOf8NTm86xjdYznG9wsrjbOFxzCv0ZNXEi9hBZj08lFv+VtJ0TfkT8LwR9epMLYx9Kk+CJD1SL4JE/MIuJ2RQTEBEWbNLhGLHPBGWKq6Tgg4xKXXfM3/v9Qv8m2HYA4631UDguq1eOmcy85F7zxvbUavYj8OUpiH3vli28Ex2qsVbe6bWWgkzbZsaDKYfIZjvakRCaPYU36syeOgS3OOlKeXY32HqKV3hra7sKmCCCFNVQkNk64unS5HqWXlx9s7+qOw7pzQmfT2UPZLUx+NYdq/6NxLsiTM0yC2mMQungZk+EM+qWUPpsxJbn4UyEI7NaHlh+rIWX7qPIhw28i5v3sPaKJYLyKgI2DrJCI1WqBUSqmTLPYXS86hIpKe6IXhdc47LIsTBe6L4DuN0wXzCLIgdeXtphrAdH4gZAJRuCwzE75NRFnUaCVuy8mmd9hKGmvOZ4XOQI8pTaXu6pfkpNeF8VkCAwEAAQ==";
    public static RSA OpenReader()
    {
        var path = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
            "CorbelLauncher", "presence-admin.key");
        if (!OperatingSystem.IsWindows() || !File.Exists(path)) throw new InvalidOperationException("presence-admin.key gerekli");
        var bytes = ProtectedData.Unprotect(File.ReadAllBytes(path), null, DataProtectionScope.CurrentUser);
        var rsa = RSA.Create();
        try
        {
            rsa.ImportPkcs8PrivateKey(bytes, out _);
            return rsa;
        }
        catch { rsa.Dispose(); throw; }
        finally { CryptographicOperations.ZeroMemory(bytes); }
    }

    public static JsonObject Seal(JsonObject snapshot)
    {
        using var rsa = RSA.Create();
        rsa.ImportSubjectPublicKeyInfo(Convert.FromBase64String(PublicKey), out _);
        var key = RandomNumberGenerator.GetBytes(32);
        try
        {
            using var aes = new AesGcm(key, 16);
            var nonce = RandomNumberGenerator.GetBytes(12);
            var plain = JsonSerializer.SerializeToUtf8Bytes(snapshot);
            var cipher = new byte[plain.Length];
            var tag = new byte[16];
            aes.Encrypt(nonce, plain, cipher, tag);
            return new JsonObject {
                ["wrapped"] = Convert.ToBase64String(rsa.Encrypt(key, RSAEncryptionPadding.OaepSHA256)),
                ["nonce"] = Convert.ToBase64String(nonce), ["tag"] = Convert.ToBase64String(tag),
                ["cipher"] = Convert.ToBase64String(cipher)
            };
        }
        finally { CryptographicOperations.ZeroMemory(key); }
    }

    // Firebase contains both pre-2.8.4 snapshots and encrypted envelopes.
    // Never fall back to plaintext fields on a damaged envelope.
    public static void Merge(Dictionary<string, JsonObject> users, IEnumerable<JsonObject> rows, RSA reader)
    {
        foreach (var row in rows)
        {
            bool encrypted = row.ContainsKey("wrapped") || row.ContainsKey("nonce")
                || row.ContainsKey("tag") || row.ContainsKey("cipher");
            var snapshot = encrypted && reader != null ? Read(reader, row) : row;
            if (snapshot == null) continue;
            string Text(string field) => snapshot[field] is JsonValue v && v.TryGetValue<string>(out var value)
                ? value.Trim() : "";
            var id = Text("client_id");
            var name = Text("username");
            var type = Text("account_type").ToLowerInvariant();
            if (id.Length is 0 or > 64 || name.Length is 0 or > 128 || id.Contains('|')
                || type is not ("microsoft" or "cracked" or "offline")
                || !DateTimeOffset.TryParse(Text("last_seen"), out var seen)) continue;
            var key = $"{id}|{name}";
            if (users.TryGetValue(key, out var previous)
                && DateTimeOffset.TryParse(previous["last_seen"]?.ToString(), out var last)
                && seen <= last) continue;
            users[key] = new JsonObject
            {
                ["client_id"] = id, ["username"] = name, ["account_type"] = type,
                ["last_seen"] = seen.UtcDateTime.ToString("o"), ["status"] = Text("status"),
                ["version"] = Text("version"), ["os"] = Text("os"),
                ["mc_running"] = snapshot["mc_running"] is JsonValue flag && flag.TryGetValue<bool>(out var running) && running
            };
        }
    }

    static JsonObject Read(RSA reader, JsonObject row)
    {
        byte[] Field(string name) => Convert.FromBase64String((string)row[name] ?? "");
        try
        {
            var key = reader.Decrypt(Field("wrapped"), RSAEncryptionPadding.OaepSHA256);
            try
            {
                using var aes = new AesGcm(key, 16);
                var cipher = Field("cipher");
                var plain = new byte[cipher.Length];
                aes.Decrypt(Field("nonce"), cipher, Field("tag"), plain);
                return JsonNode.Parse(plain) as JsonObject;
            }
            finally { CryptographicOperations.ZeroMemory(key); }
        }
        catch (Exception e) when (e is FormatException or CryptographicException or ArgumentException or InvalidOperationException or JsonException)
        { return null; }
    }
}
