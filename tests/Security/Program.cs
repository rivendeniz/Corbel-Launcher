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
