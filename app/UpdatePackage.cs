using System.Security.Cryptography;
using System.Text.Json.Nodes;
using System.Text.RegularExpressions;

namespace Riven;

internal sealed record UpdatePackage(string Version, string Url, long Size, string Hash)
{
    public const string Repo = "rivendeniz/Corbel-Launcher";
    public static UpdatePackage Select(JsonNode release, string current)
    {
        if ((bool?)release["draft"] != false || (bool?)release["prerelease"] != false) return null;
        string tag = (string)release["tag_name"] ?? "";
        if (!Regex.IsMatch(tag, @"\Av[0-9]+\.[0-9]+\.[0-9]+\z") ||
            !System.Version.TryParse(tag[1..], out var next) || next <= System.Version.Parse(current)) return null;
        string name = $"Corbel-Launcher-{next}-Setup.exe";
        string url = $"https://github.com/{Repo}/releases/download/{tag}/{name}";
        var asset = release["assets"].AsArray().Single(a => (string)a["name"] == name);
        string digest = (string)asset["digest"] ?? "";
        long size = (long?)asset["size"] ?? 0;
        if ((string)asset["browser_download_url"] != url || size is <= 0 or > 536870912 ||
            !Regex.IsMatch(digest, @"\Asha256:[a-fA-F0-9]{64}\z"))
            throw new InvalidDataException("Invalid GitHub release asset.");
        return new(next.ToString(), url, size, digest[7..]);
    }

    public void Verify(Stream input)
    {
        input.Position = 0;
        if (input.Length != Size || !Convert.ToHexString(SHA256.HashData(input)).Equals(Hash, StringComparison.OrdinalIgnoreCase))
            throw new InvalidDataException("Installer checksum mismatch.");
    }
}
