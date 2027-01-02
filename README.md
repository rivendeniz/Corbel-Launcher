# Corbel Launcher 3.0.0 · Tauri preview

[Windows Rust Setup · preview](https://github.com/rivendeniz/Corbel-Launcher/releases/download/rust-portable-v3.0.0-preview.glass1/Corbel-Launcher-3.0.0-Rust-Setup.exe) · [Rust source](https://github.com/rivendeniz/Corbel-Launcher/blob/tauri-3.0.0/rust-portable/README.md) · [Portable ZIP](https://github.com/rivendeniz/Corbel-Launcher/releases/download/rust-portable-v3.0.0-preview.glass1/Corbel-Launcher-3.0.0-Rust-Portable.zip) · [Two-network test guide (Türkçe)](together/ARKADAS.txt)

This Windows development branch uses Tauri 2 and WebView2 for the desktop window. The bundled .NET 8 service keeps the existing local HTTP API and C++ game integration. The latest link below points to the stable 2.x line. This preview has a separate installation and profile under `%USERPROFILE%\.corbel-tauri`. Accounts and instances from 2.x are not migrated automatically. The standard Minecraft library cache is shared.

[Download for Windows x64](https://github.com/rivendeniz/Corbel-Launcher/releases/latest) · [Code signing policy](CODE_SIGNING_POLICY.md) · [Privacy policy](PRIVACY.md) · [Türkçe](README.tr.md)

Corbel Launcher is an open-source Minecraft launcher for Windows. Keep different game versions in separate instances, install mods and modpacks, and manage skins and worlds from one window. Each instance has its own settings, so you can try a modpack without changing your main installation.

## Preview scope

| Area | Status on this branch |
| --- | --- |
| Windows | Rust/Tauri desktop shell. Build from source below. Check the release number before installing. |
| New Year | At midnight on 1 January 2027 in Istanbul, the countdown becomes a persistent greeting. Other themes show it in the header. Motion follows the system preference. Check with `node tests/newyear.cjs`. |
| Linux | No verified package or build. This preview uses Windows APIs, DPAPI and WebView2; Linux support has not been ported. |
| Corbel Together | Verified email accounts, private requests and friend management. [Firebase Spark setup (TR)](together/README.tr.md). Private text chat and one-to-one WebRTC calls. The separate native Windows portable build adds experimental Fabric 26.1.2 world sharing. This preview service lacks the Rust tunnel. |

Together uses a separate Firebase project. Its social identity does not establish a Minecraft license. Keep game and voice traffic out of Firestore.

### Contributing

Target `tauri-3.0.0` for preview fixes. Include reproduction steps, tested platforms and results. Exclude profiles, credentials, logs and build outputs.

## Install and play

1. Open [Releases](https://github.com/rivendeniz/Corbel-Launcher/releases) and download the Windows Setup.exe and SHA256SUMS.txt for the same version. The JAR files are companion mods.
2. In PowerShell, open the download folder and run `Get-FileHash .\Corbel-Launcher-2.8.6-Setup.exe -Algorithm SHA256`. Compare the result with the entry in SHA256SUMS.txt. Stop if it differs. A matching hash checks file integrity. It cannot establish publisher identity.
3. Run Setup and review the sharing options. Remote presence uses Corbel Firebase by default. To opt out before launch, select the option to disable sharing in Setup. **Version 2.8.6 is unsigned.** If Windows or your antivirus blocks a file, keep protection enabled and report the detection name, version and file hash.
4. Open Corbel Launcher, sign in with Microsoft or select an offline profile, then create an instance. Select a Minecraft version and optional mod loader before playing. Online features may require a licensed account.

The launcher adjusts memory, Java options and game settings based on hardware. Back up worlds and customized settings before upgrading. Modrinth and CurseForge content is available for supported versions. Some CurseForge files require a manual download. Review third-party mods before installing them.

To uninstall, open Windows Settings > Apps > Installed apps and remove Corbel Launcher. Your game data remains in `%USERPROFILE%\.riven`. Back up saves before removing that folder.

## Automatic updates

Install 2.8.6 manually once if you are on 2.8.1 or earlier. Windows installations check GitHub at startup and every three minutes by default. Under Settings > Appearance and language, turn off Automatic updates to stop checks, downloads and pending installations. The GitHub link remains available.

The launcher checks the release URL, size, SHA-256 digest and product metadata. The launcher waits for game preparation and gameplay to finish, then silently installs the update and restarts. Signed installations require the same trusted signing certificate. Unsigned installations accept unsigned packages from the official release. This relies on the security of the GitHub repository. The digest alone cannot authenticate a publisher.

## Code signing policy

The [Code signing policy](CODE_SIGNING_POLICY.md) lists the maintainer, review process and signing status. SignPath Foundation has not signed version 2.8.6. See the [Privacy policy](PRIVACY.md) for network requests, local data and sharing controls.

## Build from source

Use Windows x64 with Rust stable (MSVC), WebView2, .NET 8 SDK, CMake, Visual Studio C++17 tools, vcpkg and Inno Setup 6. Set VCPKG_ROOT to your vcpkg directory. From the repository root in PowerShell, run these commands for a local build using the bundled mods.

```powershell
dotnet run --project tests/Security -c Release
vcpkg install zlib:x64-windows
cmake -S core -B build/core -A x64 "-DCMAKE_TOOLCHAIN_FILE=$env:VCPKG_ROOT/scripts/buildsystems/vcpkg.cmake"
cmake --build build/core --config Release
dotnet publish app/Corbel.csproj -c Release -r win-x64 --self-contained true -o build/win
Copy-Item build/core/Release/*.dll build/win/
cargo build --release --locked --manifest-path src-tauri/Cargo.toml
Copy-Item src-tauri/target/release/corbel-desktop.exe "build/win/Corbel Launcher.exe"
& "${env:ProgramFiles(x86)}\Inno Setup 6\ISCC.exe" packaging/installer.iss
```

The [build workflow](.github/workflows/build.yml) rebuilds CorbelTag from source, runs Windows credential tests and packages the installer. See [build history](https://github.com/rivendeniz/Corbel-Launcher/actions) and the [changelog](CHANGELOG.md). Tests cover credential storage. Game launch, native code and first-run setup still need manual testing.

Run `build/win/Corbel Launcher.exe` with its adjacent service, runtime and web assets. For isolated local tests, add `--sandbox` in a writable build folder. This uses a separate sandbox directory for the profile and Minecraft cache, with updates, Discord and remote status disabled on startup.

## License

The launcher is distributed under [GNU GPL version 3 only](LICENSE) starting with 2.8.1. Version 2.8.0 remains under its [MIT license](LICENSE-MIT.txt). CorbelTag retains its MIT license. Third-party components retain their own licenses. This project is independent of Mojang and Microsoft.

## Corbel Together (Rust Portable preview)

Friend requests, messaging, voice calls and Minecraft world invites live in
`web/together.js` + `together/` on this branch, backed by Firebase
Authentication and Cloud Firestore (separate Together project, Spark). See
`together/firestore.rules` and `together/README.tr.md` (Turkish) for setup.

- **Rust Portable package** (ZIP): the prerelease asset in Releases. Extract
  it fully and keep `Corbel Launcher.exe` together with the `web/` and
  `mods/` folders. `ARKADAS.txt` and `TURN.txt` inside the ZIP explain
  setup button by button (Turkish).
- **Automatic TURN (host only)**: the host enters the Dynamic ident/secret of
  the `corbel` channel on their free Xirsys account once; the values are
  stored only on that machine with Windows DPAPI and are never distributed.
  Accepting an invite requests a 180-second temporary TURN ticket. Guests
  need no TURN setup. The default mode is **Automatic**: direct P2P
  candidates are tried first and remote TURN candidates are held back about
  4 seconds, added only if no direct path works. Check the free development quota before testing relay traffic. Stop if the remaining allowance is unclear.
- **Rust Setup and Portable ZIP** contain the same Windows build. Appearance → Automatic follows local time. A saved city enables Open-Meteo. Selecting a picture turns automatic changes off. Together restores your session on this Windows account. Use Sign out on shared computers.
- **Corbel AI (preview)**: verified Together members can chat with the assistant without a separate Cloudflare account or API key. Click the small mascot above the **Dünya paylaşımı** button to open a dedicated Corbel AI page with only the chat (Together stays closed); alternatively use **✦ Corbel AI** inside Together. The official build connects to the project's Cloudflare Worker; it uses Google Gemma 4 26B A4B (`@cf/google/gemma-4-26b-a4b-it`) with thinking disabled, so only the final reply is shown. Only the most recent messages of the current chat are sent to generate a reply. Limits apply per player and per day (20 and 220 model requests, 8-second pause, and an 8,000-neuron daily Worker hard cap that keeps 2,000 of the 10,000 free daily neurons for other account usage). The Worker reserves at most 34 neurons per request, reconciles actual input/output usage after success, and keeps the reservation on failures, timeouts or aborts. When a limit is reached the box stops safely and shows the reason; there is no automatic paid fallback. Chat text is not stored by the proxy, and history stays only in memory. Closing the AI page with Kapat or ESC, pressing clear, signing out, or closing the inline AI box or Together panel clears history and aborts any pending request. Do not send passwords or personal data; answers can be wrong. Player setup: none. Maintainer and privacy notes: `corbel-ai/Rehber.txt`, `PRIVACY.md`.
- **Verified / not verified**: verification, friendship, blocking, messaging
  and chat rate/duplicate rules were checked with local Firebase emulators,
  direct Firestore REST calls, two Edge sessions, a virtual microphone and the
  Rust TCP echo test. AI page and inline AI open/close, ESC, sign-out and
  request abort were verified in the emulator; the live AI Worker was checked
  for unauthenticated rejection, a real model reply, body limits and
  quota/cooldown responses. Real Minecraft gameplay across two separate
  networks/cities, two-device voice calls, live Xirsys P2P/TURN relay,
  invite, reconnect and messaging; Microsoft account sign-in, a Linux build
  and long-running Cloudflare free-quota stress **have not been verified**.
  The local TCP echo test is not a multiplayer acceptance test. For these
  reasons this stays a **prerelease**, never marked stable.
- One guest or one voice call at a time. Private messages are not
  end-to-end encrypted.
- The Firebase values in `web/together.local.json` are public *client*
  configuration (apiKey/appId/projectId), not admin credentials. TURN keys,
  passwords and session tokens never enter the repository or packages.

## Local Java recipe book
Select a profile on Home or open its page, then open the mascot. Search the local recipe book by item name or ask “Meşale nasıl yapılır?”. The Rust launcher reads the selected Java game archive on demand. Recognized recipe queries stay local, including misses. No AI quota is spent. Versions without JSON recipes, special logic stored only in game code, mod changes and world data packs may not be represented. Local data is not used to train the model.
