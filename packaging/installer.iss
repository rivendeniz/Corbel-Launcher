; Inno Setup: Windows kurulum paketi (Tauri + C# + C++). ISCC /DAppVersion=3.0.0 packaging\installer.iss
#ifndef AppVersion
  #define AppVersion "3.0.0"
#endif
[Setup]
InfoBeforeFile=..\PRIVACY.md
LicenseFile=..\LICENSE
AppPublisherURL=https://github.com/rivendeniz/Corbel-Launcher
AppName=Corbel Launcher Tauri
AppVersion={#AppVersion}
AppPublisher=Corbel Launcher
VersionInfoVersion={#AppVersion}.0
VersionInfoProductVersion={#AppVersion}.0
VersionInfoProductTextVersion={#AppVersion}
VersionInfoCompany=Corbel Launcher
VersionInfoProductName=Corbel Launcher
VersionInfoDescription=Corbel Launcher Setup
VersionInfoCopyright=Copyright (C) 2026 Corbel Launcher
AppId={{60E18EF1-EC24-46C6-86FF-DA86CB128412}
DefaultDirName={autopf}\Corbel Launcher Tauri
DefaultGroupName=Corbel Launcher Tauri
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
[Files]
Source: "..\PRIVACY.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\CODE_SIGNING_POLICY.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\build\win\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion
[Icons]
Name: "{group}\Corbel Launcher Tauri"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"
Name: "{autodesktop}\Corbel Launcher Tauri"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"; Tasks: desktopicon
[Tasks]
Name: "disableupdates"; Description: "Disable automatic update checks, downloads and silent installation"; Flags: unchecked
Name: "resetsharingpreferences"; Description: "Disable remote presence (on by default, sends account and activity details to Corbel Firebase unless customized) and Discord activity"; Flags: unchecked
Name: "desktopicon"; Description: "Masaüstü kısayolu"; Flags: unchecked
[Run]
Filename: "{app}\Corbel Launcher.exe"; Flags: nowait skipifnotsilent; Check: RestartAfterUpdate
Filename: "{app}\Corbel Launcher.exe"; Description: "Corbel Launcher'ı başlat"; Flags: nowait postinstall skipifsilent unchecked

[Code]
function RestartAfterUpdate: Boolean;
begin
  Result := ExpandConstant('{param:CORBELRESTART|0}') = '1';
end;

procedure CurStepChanged(CurStep: TSetupStep);
var
  DataDir: String;
begin
  if (CurStep = ssPostInstall) and WizardIsTaskSelected('disableupdates') then
  begin
    DataDir := ExpandConstant('{%USERPROFILE}\.corbel-tauri');
    if not ForceDirectories(DataDir) or
       not SaveStringToFile(DataDir + '\disable-updates.flag', '1', False) then
      RaiseException('Could not save update preference.');
  end;
  if (CurStep = ssPostInstall) and WizardIsTaskSelected('resetsharingpreferences') then
  begin
    DataDir := ExpandConstant('{%USERPROFILE}\.corbel-tauri');
    if not ForceDirectories(DataDir) or
       not SaveStringToFile(DataDir + '\disable-sharing.flag', '1', False) then
      RaiseException('Could not save privacy preferences.');
  end;
end;
