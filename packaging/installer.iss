; Inno Setup: Windows kurulum paketi (C# + C++ surumu). ISCC /DAppVersion=2.5.3 packaging\installer.iss
#ifndef AppVersion
  #define AppVersion "2.5.3"
#endif
[Setup]
AppName=Corbel
AppVersion={#AppVersion}
AppId={{B7E0C6A4-5E31-4B1F-9C55-0A1B2C3D4E5F}
DefaultDirName={autopf}\Corbel
DefaultGroupName=Corbel
OutputDir=..\build\installer
OutputBaseFilename=Corbel-{#AppVersion}-Setup
SetupIconFile=..\riven.ico
UninstallDisplayIcon={app}\riven.ico
ChangesAssociations=no
WizardStyle=modern
WizardImageFile=..\installer_assets\wizard.bmp
WizardSmallImageFile=..\installer_assets\small.bmp
Compression=lzma2
SolidCompression=yes
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
PrivilegesRequired=lowest
CloseApplications=yes
[InstallDelete]
Type: files; Name: "{autodesktop}\Corbel.lnk"
Type: files; Name: "{group}\Corbel.lnk"
[Files]
Source: "..\build\win\*"; DestDir: "{app}"; Flags: recursesubdirs ignoreversion
[Icons]
Name: "{group}\Corbel"; Filename: "{app}\Corbel.exe"; IconFilename: "{app}\riven.ico"
Name: "{autodesktop}\Corbel"; Filename: "{app}\Corbel.exe"; IconFilename: "{app}\riven.ico"; Tasks: desktopicon
[Tasks]
Name: "desktopicon"; Description: "Masaüstü kısayolu"; Flags: unchecked
[Run]
Filename: "{sys}\ie4uinit.exe"; Parameters: "-show"; Flags: runhidden skipifdoesntexist; StatusMsg: "Simge önbelleği yenileniyor..."
Filename: "{app}\Corbel.exe"; Description: "Corbel'ı başlat"; Flags: nowait postinstall skipifsilent
; Otomatik güncellemede (sessiz kurulum) launcher kurulum bitince kendiliğinden yeniden açılır
Filename: "{app}\Corbel.exe"; Flags: nowait runasoriginaluser; Check: WizardSilent
