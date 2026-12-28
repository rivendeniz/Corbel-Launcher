using System.Security.Cryptography;
using System.Text;
using System.Text.Json.Nodes;

namespace Riven;

internal static class AdminSecrets
{
    const string Prefix = "dpapi_v1_";
    static byte[] Purpose(string name) => Encoding.UTF8.GetBytes("Corbel Launcher/" + name);

    public static void Set(JsonObject config, string name, string value)
    {
        if (string.IsNullOrEmpty(value)) config.Remove(Prefix + name);
        else
        {
            if (!OperatingSystem.IsWindows()) throw new PlatformNotSupportedException("Windows DPAPI gerekli.");
            var bytes = Encoding.UTF8.GetBytes(value);
            try
            {
                var encrypted = ProtectedData.Protect(bytes, Purpose(name), DataProtectionScope.CurrentUser);
                config[Prefix + name] = Convert.ToBase64String(encrypted);
            }
            finally { CryptographicOperations.ZeroMemory(bytes); }
        }
        config.Remove(name);
    }

    public static string Read(JsonObject config, string name)
    {
        if (!OperatingSystem.IsWindows() || config[Prefix + name] is not JsonValue node ||
            !node.TryGetValue<string>(out var encoded) || string.IsNullOrEmpty(encoded)) return "";
        try
        {
            var bytes = ProtectedData.Unprotect(Convert.FromBase64String(encoded), Purpose(name), DataProtectionScope.CurrentUser);
            try { return Encoding.UTF8.GetString(bytes); }
            finally { CryptographicOperations.ZeroMemory(bytes); }
        }
        catch (Exception ex) when (ex is CryptographicException or FormatException)
        {
            // Never send an unreadable value or fall back to a stale plaintext copy.
            return "";
        }
    }

    public static bool Migrate(JsonObject config)
    {
        bool changed = false;
        foreach (string name in new[] { "github_token", "telemetry_key", "cf_key" })
        {
            if (!config.ContainsKey(name)) continue;
            Set(config, name, (string)config[name] ?? "");
            changed = true;
        }
        return changed;
    }
}
