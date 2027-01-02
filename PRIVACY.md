# Corbel Launcher privacy policy

Applies to the Windows launcher starting with version 2.8.1.
Project maintainer: rivendeniz, https://github.com/rivendeniz/Corbel-Launcher

## Automatic updates

Windows installations contact GitHub at startup and every three minutes by default. Requests include the launcher version and network address. New stable installers are downloaded to .corbel-tauri/updates. Select "Disable automatic update checks, downloads and silent installation" in Setup or turn off Automatic updates in Settings to stop checks and pending installations. Updates install silently when no game is running or preparing. The launcher restarts automatically. Unsigned installations rely on the official GitHub release and its SHA-256 digest. Cached installers may remain until deleted.

## Before installation

Discord activity is off by default. Remote presence starts automatically on new and upgraded profiles unless previously disabled. Without a custom server, the launcher uses Corbel Firebase. Turn sharing off in Settings → Appearance and language → Remote presence or select the disable option in Setup before first launch. Clearing the custom address restores the default. An explicit off preference persists across restarts. On an upgrade, select "Disable Discord activity and remote presence sharing" in Setup to turn both off at the next launch. Leaving that option clear keeps existing preferences. Uncheck the launch option to review your configuration before starting. Older releases, including 2.8.0, may send presence data automatically.

## Data on your computer

The launcher stores preferences, profile names, instance settings, world saves, screenshots, skins, friend identifiers, downloaded files and logs under %USERPROFILE%\.corbel-tauri or the relevant game directory. It reads CPU, GPU and memory information locally to adjust game settings. It runs a local interface on 127.0.0.1.

The local presence file (presence.json) records an installation ID, username, account type, launcher version, operating system, game status and timestamps even when remote reporting is off. This supports the local administrator view.

Windows DPAPI protects the saved Microsoft refresh token and GitHub, CurseForge and telemetry keys for the current Windows account. Existing plaintext keys migrate on first launch. Other configuration fields, including the telemetry address, are readable locally. Do not put secrets in the address. Older backups can still contain plaintext keys.

## Network connections

Each contacted service can receive your IP address, request time, client information and requested resource. Offline profiles can still make network requests for downloads and skins.

- Microsoft, Xbox and Minecraft services handle device sign-in, session renewal, profile lookups, skins and game downloads. A saved session can renew at startup. Sign out to remove the local refresh token. [Microsoft privacy](https://privacy.microsoft.com/privacystatement)
- Searching or installing content sends search terms, game versions and file identifiers to the selected providers and their download hosts. These include [Modrinth](https://modrinth.com/legal/privacy), [CurseForge and Overwolf](https://www.overwolf.com/legal/privacy/), Fabric, Forge and the BMCLAPI OptiFine mirror. Offline skin support may download authlib-injector from its project hosts. Third-party mods and game servers operate independently.
- Release pages and administrator statistics use [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). Statistics requests can include a configured GitHub token.
- When normal DNS resolution fails, the launcher may send the requested hostname to [Cloudflare](https://www.cloudflare.com/privacypolicy/) over HTTPS.
- If enabled in Discord settings, Rich Presence sends activity to the local [Discord client](https://discord.com/privacy). This can display game version, start time and optionally the instance name. Disable the integration to stop sharing.
- When sharing is active, the configured HTTPS server receives presence updates at startup, about every 30 seconds and on exit when possible. Updates include the installation ID, username, account type, launcher version, operating system, game status and time. The default destination is corbel-launcher-default-rtdb.europe-west1.firebasedatabase.app/corbel_presence. New default records are encrypted for the administrator before upload. A stable hash of the installation ID, record size and update activity remain visible. Older plaintext records are not migrated. The database currently allows unauthenticated reads and writes, so records are not proof of identity and can be forged or erased. Custom servers receive unencrypted JSON over HTTPS. Disable remote sharing to stop future updates.

## Retention and removal

Local records can persist after uninstallation. Close the launcher, back up any worlds you want to keep, then remove the relevant files or the entire .corbel-tauri folder to erase local launcher data. Removing the folder can permanently delete worlds. Disabling sharing does not erase previous remote records. Contact the configured server operator or relevant provider to request deletion.

For privacy questions, contact the maintainer via [the project](https://github.com/rivendeniz/Corbel-Launcher/issues). Issues are public. Do not post names, credentials, unredacted logs or private configuration files.

## Rust preview · Together and optional weather

Opening Together restores the Firebase session for the current Windows account. Its session record, including tokens, is protected using Windows DPAPI in the local profile. The launcher does not store your Together password. Use **Çıkış yap** before sharing a Windows account. Closing the launcher does not sign you out.

Automatic backgrounds use the computer clock by default. If you save a city, the launcher sends its name to [Open-Meteo](https://open-meteo.com/en/terms) and uses the matching city's coordinates to request current conditions every 30 minutes in automatic mode. No device location permission is required. Save an empty city to remove the preference. Selecting a fixed picture stops requests. Weather data by [Open-Meteo](https://open-meteo.com/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).


### Corbel AI chat

On Windows, the local recipe book reads game data for the selected profile. Local lookups and replies stay on the device and are excluded from cloud chat history. When you send a cloud message from the separate Corbel AI page opened by the mascot or from Together's Corbel AI box, the launcher sends the recent messages of that chat and your Firebase ID token over HTTPS to the Corbel AI Cloudflare Worker via the Corbel service gateway. The Worker verifies that the token belongs to a verified email/password Together account, forwards the recent messages with thinking disabled to Cloudflare Workers AI (`@cf/google/gemma-4-26b-a4b-it`) to generate a reply, and keeps only a daily hashed account identifier, request counters, timestamps and daily neuron budget totals for abuse and free-quota limits. Chat text and tokens are not stored by the Worker. Cloudflare processes these requests under its privacy policy. Chat history exists only in the open panel's memory. Clearing it, closing the AI page (including with ESC) or Together's inline AI box, closing Together or the launcher, or signing out removes the history and aborts any in-flight request. Do not send passwords or personal data; answers can be wrong.
