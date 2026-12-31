using System.Text.Json.Nodes;
using Riven;

if (!OperatingSystem.IsWindows()) throw new PlatformNotSupportedException("Run these checks on Windows.");
int count = 0;
void Check(bool passed, string name)
{
    if (!passed) throw new Exception(name);
    Console.WriteLine($"PASS {++count}: {name}");
}
const string gh = "fake-github-value-çığ", tel = "fake-telemetry-value";
var config = new JsonObject { ["github_token"] = gh, ["telemetry_key"] = tel, ["lang"] = "tr", ["cf_key"] = "fake-curseforge" };
Check(AdminSecrets.Migrate(config), "migration");
var json = config.ToJsonString();
Check(!json.Contains("fake-") && !config.ContainsKey("github_token") && !config.ContainsKey("telemetry_key"), "no plaintext");
config = JsonNode.Parse(json).AsObject();
Check(!AdminSecrets.Migrate(config) && (string)config["lang"] == "tr", "idempotent migration");
Check(AdminSecrets.Read(config, "cf_key") == "fake-curseforge", "CurseForge migration");
Check(AdminSecrets.Read(config, "github_token") == gh, "GitHub round trip");
Check(AdminSecrets.Read(config, "telemetry_key") == tel, "telemetry round trip");
config["dpapi_v1_telemetry_key"] = (string)config["dpapi_v1_github_token"];
Check(AdminSecrets.Read(config, "telemetry_key") == "", "swapped fields rejected");
config["dpapi_v1_github_token"] = "invalid!";
Check(AdminSecrets.Read(config, "github_token") == "", "invalid encoding");
AdminSecrets.Set(config, "github_token", "replacement");
Check(AdminSecrets.Read(config, "github_token") == "replacement", "rotation");
AdminSecrets.Set(config, "github_token", "");
Check(!config.ContainsKey("dpapi_v1_github_token") && AdminSecrets.Read(config, "github_token") == "", "removal");

var payload = new byte[] { 12, 34, 56 };
string digest = "sha256:" + Convert.ToHexString(System.Security.Cryptography.SHA256.HashData(payload));
const string installer = "Corbel-Launcher-2.8.3-Setup.exe";
var asset = new JsonObject {
    ["name"] = installer, ["size"] = (long)payload.Length, ["digest"] = digest,
    ["browser_download_url"] = $"https://github.com/{UpdatePackage.Repo}/releases/download/v2.8.3/{installer}"
};
var release = new JsonObject {
    ["draft"] = false, ["prerelease"] = false, ["tag_name"] = "v2.8.3", ["assets"] = new JsonArray(asset)
};
var package = UpdatePackage.Select(release, "2.8.2");
Check(package.Version == "2.8.3", "new stable release");
Check(UpdatePackage.Select(release, "2.8.3") == null, "same version ignored");
Check(UpdatePackage.Select(release, "2.9.0") == null, "downgrade rejected");
release["prerelease"] = true;
Check(UpdatePackage.Select(release, "2.8.2") == null, "prerelease ignored");
release["prerelease"] = false;
release["draft"] = true;
Check(UpdatePackage.Select(release, "2.8.2") == null, "draft ignored");
release["draft"] = false;
package.Verify(new MemoryStream(payload));
void Reject(Action action, string name)
{
    try { action(); } catch (InvalidDataException) { Check(true, name); return; }
    throw new Exception(name);
}
Reject(() => package.Verify(new MemoryStream(new byte[] {12,34,57})), "tampered file rejected");
Reject(() => package.Verify(new MemoryStream(new byte[] {12,34})), "truncated file rejected");
asset["digest"] = null;
Reject(() => UpdatePackage.Select(release, "2.8.2"), "missing digest rejected");
asset["digest"] = digest;
asset["browser_download_url"] = "https://example.org/" + installer;
Reject(() => UpdatePackage.Select(release, "2.8.2"), "different origin rejected");
Check(!PublisherTrust.SamePublisher(Environment.ProcessPath), "unsigned app has no trusted publisher");
Check(PublisherTrust.AllowsVerifiedRelease(Environment.ProcessPath), "unsigned launcher accepts an unsigned candidate after package verification");
Check(!PublisherTrust.AllowsVerifiedRelease(Path.Combine(Path.GetTempPath(), Guid.NewGuid() + ".exe")), "missing candidate rejected");

using var reader = System.Security.Cryptography.RSA.Create(2048);
var users = new Dictionary<string, JsonObject>(StringComparer.OrdinalIgnoreCase);
var legacy = new JsonObject { ["client_id"] = "old", ["username"] = "Player", ["account_type"] = "cracked", ["last_seen"] = "2026-12-01T12:00:00Z" };
var broken = (JsonObject)legacy.DeepClone();
broken["cipher"] = "invalid";
PresenceEnvelope.Merge(users, new[] { broken }, reader);
Check(users.Count == 0, "damaged envelope cannot fall back to plaintext");
PresenceEnvelope.Merge(users, new[] { legacy }, reader);
Check(users.Count == 1, "legacy Firebase snapshot accepted");
var newer = (JsonObject)legacy.DeepClone();
newer["last_seen"] = "2026-12-02T12:00:00Z";
newer["account_type"] = "microsoft";
PresenceEnvelope.Merge(users, new[] { newer, legacy }, reader);
Check(users.Count == 1 && (string)users["old|Player"]["account_type"] == "microsoft", "newest snapshot wins across sources");

var now = DateTime.UtcNow;
foreach (var (status, age, expected) in new[] {
    ("online", 0, true), ("online", 90, true), ("online", 91, false),
    ("offline", 0, false), ("offline", 86400, false), ("online", -86400, false)
})
{
    var row = new JsonObject { ["last_seen"] = now.AddSeconds(-age).ToString("o"),
        ["status"] = status, ["mc_running"] = true };
    PresenceStatus.Normalize(row, now);
    Check((bool)row["online"] == expected && (bool)row["mc_running"] == expected,
        $"game status {status} age {age}s");
}
