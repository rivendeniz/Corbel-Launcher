using System.Collections.Concurrent;
using System.Text.Json.Nodes;

namespace Riven;

// The window protocol uses only inherited stdin/stdout. The webview has no
// general-purpose Tauri commands or permission to run native executables.
internal static class Desktop
{
    static readonly ConcurrentDictionary<int, TaskCompletionSource<JsonObject>> Pending = new();
    static int nextId;
    public static void Send(string command, JsonObject body = null, int id = 0)
    {
        var request = new JsonObject { ["cmd"] = command, ["id"] = id, ["body"] = body?.DeepClone() };
        Console.WriteLine(request.ToJsonString());
    }

    public static JsonObject Bounds()
    {
        int id = Interlocked.Increment(ref nextId);
        var reply = new TaskCompletionSource<JsonObject>(TaskCreationOptions.RunContinuationsAsynchronously);
        Pending[id] = reply;
        try
        {
            Send("bounds", id: id);
            return reply.Task.WaitAsync(TimeSpan.FromSeconds(3)).GetAwaiter().GetResult();
        }
        finally { Pending.TryRemove(id, out _); }
    }

    public static void Run(int port)
    {
        Console.WriteLine(port);
        while (Console.ReadLine() is string line)
        {
            if (JsonNode.Parse(line) is JsonObject response &&
                Pending.TryGetValue((int)response["id"], out var reply))
                reply.TrySetResult(response);
        }
    }
}
