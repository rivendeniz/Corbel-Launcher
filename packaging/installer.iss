; Inno Setup: Windows kurulum paketi (C# + C++ surumu). ISCC /DAppVersion=2.6.9 packaging\installer.iss
#ifndef AppVersion
  #define AppVersion "2.8.6"
#endif
[Setup]
InfoBeforeFile=..\PRIVACY.md
LicenseFile=..\LICENSE
AppPublisherURL=https://github.com/rivendeniz/Corbel-Launcher
AppName=Corbel Launcher
AppVersion={#AppVersion}
AppPublisher=Corbel Launcher
VersionInfoVersion={#AppVersion}.0
VersionInfoProductVersion={#AppVersion}.0
VersionInfoProductTextVersion={#AppVersion}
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
Source: "..\PRIVACY.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\CODE_SIGNING_POLICY.md"; DestDir: "{app}"; Flags: ignoreversion
Source: "..\build\win\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion
[Icons]
Name: "{group}\Corbel Launcher"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"
Name: "{autodesktop}\Corbel Launcher"; Filename: "{app}\Corbel Launcher.exe"; IconFilename: "{app}\riven.ico"; Tasks: desktopicon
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
    DataDir := ExpandConstant('{%USERPROFILE}\.riven');
    if not ForceDirectories(DataDir) or
       not SaveStringToFile(DataDir + '\disable-updates.flag', '1', False) then
      RaiseException('Could not save update preference.');
  end;
  if (CurStep = ssPostInstall) and WizardIsTaskSelected('resetsharingpreferences') then
  begin
    DataDir := ExpandConstant('{%USERPROFILE}\.riven');
    if not ForceDirectories(DataDir) or
       not SaveStringToFile(DataDir + '\disable-sharing.flag', '1', False) then
      RaiseException('Could not save privacy preferences.');
  end;
end;
