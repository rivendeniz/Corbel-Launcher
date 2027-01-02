#ifndef Payload
#define Payload "payload"
#endif
[Setup]
AppId=CorbelLauncherRustPortable300
AppName=Corbel Launcher Rust
AppVersion=3.0.0
DefaultDirName={localappdata}\Programs\Corbel Launcher Rust
DisableDirPage=yes
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
OutputDir=dist
OutputBaseFilename=Corbel-Launcher-3.0.0-Rust-Setup
SetupIconFile=riven.ico
UninstallDisplayIcon={app}\Corbel Launcher.exe
Compression=none
SolidCompression=yes
CloseApplications=no
RestartApplications=no
WizardStyle=modern
AllowNoIcons=yes
#ifdef TestOnly
Uninstallable=no
CreateUninstallRegKey=no
#endif
[Languages]
Name: "turkish"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"
[Files]
Source: "{#Payload}\Corbel Launcher.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#Payload}\web\*"; DestDir: "{app}\web"; Excludes: "together.local.json"; Flags: ignoreversion recursesubdirs
Source: "{#Payload}\web\together.local.json"; DestDir: "{app}\web"; Flags: onlyifdoesntexist uninsneveruninstall
Source: "{#Payload}\mods\*.jar"; DestDir: "{app}\mods"; Flags: ignoreversion
Source: "{#Payload}\mods\README.txt"; DestDir: "{app}\mods"; Flags: ignoreversion
Source: "{#Payload}\ARKADAS.txt"; DestDir: "{app}"; Flags: ignoreversion
Source: "{#Payload}\TURN.txt"; DestDir: "{app}"; Flags: ignoreversion
#ifndef TestOnly
[Icons]
Name: "{userprograms}\Corbel Launcher Rust"; Filename: "{app}\Corbel Launcher.exe"; WorkingDir: "{app}"; Check: not WizardNoIcons
Name: "{userdesktop}\Corbel Launcher Rust"; Filename: "{app}\Corbel Launcher.exe"; WorkingDir: "{app}"; Check: not WizardNoIcons
[Run]
Filename: "{app}\Corbel Launcher.exe"; Description: "Corbel Launcher Rust"; Flags: postinstall nowait skipifsilent
#endif
