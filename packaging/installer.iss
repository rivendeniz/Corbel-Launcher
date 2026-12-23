; Inno Setup: Windows kurulum paketi (C# + C++ surumu). ISCC /DAppVersion=2.6.9 packaging\installer.iss
#ifndef AppVersion
  #define AppVersion "2.6.9"
#endif
[Setup]
AppName=Corbel Launcher
AppVersion={#AppVersion}
AppPublisher=Corbel Launcher
VersionInfoCompany=Corbel Launcher
VersionInfoProductName=Corbel Launcher
VersionInfoDescription=Corbel Launcher Setup
VersionInfoCopyright=Copyright (C) 2026 Corbel Launcher
AppId={{B7E0C6A4-5E31-4B1F-9C55-0A1B2C3D4E5F}
DefaultDirName={autopf}\Corbel Launcher
DefaultGroupName=Corbel Launcher
OutputDir=..\build\installer
OutputBaseFilename=Corbel-Launcher-{#AppVersion}-Setup
SetupIconFile=..\riven.ico
UninstallDisplayIcon={app}\riven.ico
ChangesAssociations=no
WizardStyle=modern
WizardImageFile=..\installer_assets\wizard.bmp
WizardSmallImageFile=..\installer_assets\small.bmp
Compression=lzma2
SolidCompression=no
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=lowest
CloseApplications=yes
[InstallDelete]
Type: files; Name: "{autodesktop}\Corbel.lnk"
Type: files; Name: "{group}\Corbel.lnk"
Type: files; Name: "{app}\Corbel.exe"
[Files]
Source: "..\build\win\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion
[Icons]
Name: "{group}\Corbel Launcher"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"
Name: "{autodesktop}\Corbel Launcher"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"; Tasks: desktopicon
[Tasks]
Name: "desktopicon"; Description: "Masaüstü kısayolu"; Flags: unchecked
[Run]
Filename: "{app}\Corbel Launcher.exe"; Description: "Corbel Launcher'ı başlat"; Flags: nowait postinstall skipifsilent
; Otomatik güncellemede (sessiz kurulum) launcher kurulum bitince kendiliğinden yeniden açılır
Filename: "{app}\Corbel Launcher.exe"; Flags: nowait runasoriginaluser; Check: WizardSilent
