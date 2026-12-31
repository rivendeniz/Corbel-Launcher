using System.Globalization;
using System.Text.Json.Nodes;

namespace Riven;

internal static class PresenceStatus
{
    // Stored game flags are snapshots, valid only while the launcher is reporting.
    public static DateTime Normalize(JsonObject row, DateTime now)
    {
        bool valid = DateTime.TryParse(row["last_seen"]?.ToString(), CultureInfo.InvariantCulture,
            DateTimeStyles.AssumeUniversal | DateTimeStyles.AdjustToUniversal, out var seen);
        bool online = valid && !string.Equals(row["status"]?.ToString(), "offline", StringComparison.OrdinalIgnoreCase)
            && (now - seen).TotalSeconds is >= -90 and <= 90;
        row["online"] = online;
        row["status"] = online ? "online" : "offline";
        if (!online) row["mc_running"] = false;
        return seen;
    }
}
