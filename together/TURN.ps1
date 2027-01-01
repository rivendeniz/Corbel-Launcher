# Private operator tool. Never send the provider API key to the launcher or peer.
$ErrorActionPreference='Stop'
$ProgressPreference='SilentlyContinue'
function New-CorbelTicket($response,$started) {
  if ($response.s -ne 'ok') { throw 'provider' }
  $servers=@(foreach($s in $response.v.iceServers){
    if(!$s.username -or !$s.credential){ continue }
    $urls=@($s.urls | Where-Object { $_ -match '^turns?:(?:[a-z0-9-]+\.)+xirsys\.(com|net)(?::[0-9]{1,5})?(?:\?transport=(tcp|udp))?$' })
    if($urls.Count){[ordered]@{urls=$urls;username=[string]$s.username;credential=[string]$s.credential}}
  })
  if(!$servers.Count){throw 'no relay'}
  [ordered]@{expiresAt=($started+570000);servers=$servers}
}
function Request-CorbelTicket {
  $ident=(Read-Host 'Xirsys ident (kullanici adi)').Trim()
  $channel=(Read-Host 'Connect kanal adi [corbel]').Trim()
  if(!$channel){$channel='corbel'}
  if($channel -notmatch '^[A-Za-z0-9_-]{1,64}$' -or $ident -notmatch '^[A-Za-z0-9@._+-]{1,128}$'){throw 'input'}
  $secret=Read-Host 'Xirsys API Key (gizli giris, sohbete yazma)' -AsSecureString
  if(!$secret.Length){throw 'secret'}
  try{
    $key=([System.Net.NetworkCredential]::new('',$secret)).Password
    $auth=[Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($ident+':'+$key))
    $started=[DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
    $response=Invoke-RestMethod -Uri "https://global.xirsys.net/_turn/$channel" -Method Put -Headers @{Authorization="Basic $auth"} -ContentType 'application/json' -Body '{"format":"urls","expire":600}' -MaximumRedirection 0 -TimeoutSec 15
    $ticket=New-CorbelTicket $response $started
    foreach($s in $ticket.servers){if($s.credential -eq $key){throw 'static'}}
    return $ticket
  }finally{$secret.Dispose();$key=$auth=$null}
}
if($MyInvocation.InvocationName -eq '.'){return}
try {
  $dir=Join-Path $env:LOCALAPPDATA 'CorbelTogether'
  [IO.Directory]::CreateDirectory($dir) | Out-Null
  $ticket=Request-CorbelTicket
  $target=Join-Path $dir 'turn.local.json'
  $data=$ticket | ConvertTo-Json -Depth 6 -Compress
  [IO.File]::WriteAllText($target,$data,[Text.UTF8Encoding]::new($false))
  Write-Host 'Hazir. Together > TURN kontrolu. 9 dakika icinde baglantiyi baslat.'
  Write-Host 'Pencereyi acik birak. Erisimi erken kaldirmak icin Enter tusuna bas.'
  while([DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds() -lt $ticket.expiresAt){
    if([Console]::KeyAvailable -and [Console]::ReadKey($true).Key -eq 'Enter'){break}
    Start-Sleep -Milliseconds 1000
  }
  if([IO.File]::Exists($target) -and [IO.File]::ReadAllText($target) -ceq $data){Remove-Item -LiteralPath $target}
} catch {
  Write-Host 'Erisim alinamadi. Free plan, ident, API Key, kanal adi, ag ve kotayi kontrol et. Kart ekleme.'
  exit 1
}
