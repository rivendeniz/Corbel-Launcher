using System.Runtime.InteropServices;
using System.Security.Cryptography.X509Certificates;

namespace Riven;

internal static class PublisherTrust
{
    [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
    struct FileData
    {
        public uint Size;
        [MarshalAs(UnmanagedType.LPWStr)] public string Path;
        public IntPtr Handle, KnownSubject;
    }

    [StructLayout(LayoutKind.Sequential)]
    struct TrustData
    {
        public uint Size;
        public IntPtr Policy, Callback;
        public uint UI, Revocation, Choice;
        public IntPtr File;
        public uint StateAction;
        public IntPtr State, Url;
        public uint Flags, Context;
        public IntPtr SignatureSettings;
    }

    [DllImport("wintrust.dll", ExactSpelling = true)]
    static extern int WinVerifyTrust(IntPtr window, ref Guid action, ref TrustData data);

    static int SignatureStatus(string path)
    {
        var policy = new Guid("00AAC56B-CD44-11d0-8CC2-00C04FC295EE");
        var file = new FileData { Size = (uint)Marshal.SizeOf<FileData>(), Path = path };
        var data = new TrustData
        {
            Size = (uint)Marshal.SizeOf<TrustData>(), UI = 2, Revocation = 1, Choice = 1,
            Flags = 0x80, File = Marshal.AllocHGlobal((int)file.Size)
        };
        Marshal.StructureToPtr(file, data.File, false);
        try { return WinVerifyTrust(new IntPtr(-1), ref policy, ref data); }
        finally
        {
            Marshal.DestroyStructure<FileData>(data.File);
            Marshal.FreeHGlobal(data.File);
        }
    }

    // Only unsigned installations can use the GitHub digest as their trust source.
    // Never treat a broken signature or a certificate change as an unsigned file.
    public static bool AllowsVerifiedRelease(string installer)
    {
        if (!OperatingSystem.IsWindows() || Environment.ProcessPath == null) return false;
        const int noSignature = unchecked((int)0x800B0100);
        return SignatureStatus(Environment.ProcessPath) == noSignature
            ? SignatureStatus(installer) == noSignature
            : SamePublisher(installer);
    }

    public static bool SamePublisher(string installer)
    {
        if (!OperatingSystem.IsWindows() || Environment.ProcessPath == null) return false;
        try
        {
            if (SignatureStatus(Environment.ProcessPath) != 0 || SignatureStatus(installer) != 0) return false;
            using var current = X509Certificate.CreateFromSignedFile(Environment.ProcessPath);
            using var next = X509Certificate.CreateFromSignedFile(installer);
            return current.GetRawCertData().SequenceEqual(next.GetRawCertData());
        }
        catch (Exception) { return false; }
    }
}
