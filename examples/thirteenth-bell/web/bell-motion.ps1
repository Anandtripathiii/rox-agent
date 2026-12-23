
param([double]$Dpr=.5,[switch]$CrowdOnly)
$ErrorActionPreference='Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$env:TOWN_PAGE='bell.html'
$env:TOWN_DPR=[string]$Dpr
$base='out/thirteenth-bell'
$windows=@(
  @{name='01-cold-open'; from=0; to=2.2},
  @{name='05-bell-and-sleeve'; from=8.4; to=11.2},
  @{name='14-spark'; from=23.8; to=26.55},
  @{name='18-roof'; from=31.32; to=34.03},
  @{name='20-ground-split'; from=35.55; to=38.15},
  @{name='24-rescue'; from=43.15; to=46.14},
  @{name='25-crowd-blackout'; from=45.73; to=48.3},
  @{name='27-door'; from=49.65; to=52.25},
  @{name='30-final-bell'; from=56.15; to=58.75}
)
if($CrowdOnly){$windows=$windows | Where-Object { $_.name -match "^(20|24|25)-" }}
foreach ($window in $windows) {
  $name=$window.name
  $silent="$base/motion/$name-silent.mp4"
  $preview="$base/motion/$name.mp4"
  $frameDir="$base/motion/$name"
  node web/render.mjs video $silent $window.from $window.to
  if($LASTEXITCODE){exit $LASTEXITCODE}
  ffmpeg -y -v error -i $silent -ss $window.from -i "$base/audio/voice.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -shortest $preview
  if($LASTEXITCODE){exit $LASTEXITCODE}
  New-Item -ItemType Directory -Path $frameDir -Force | Out-Null
  ffmpeg -y -v error -i $preview -vf fps=10 "$frameDir/%03d.png"
  if($LASTEXITCODE){exit $LASTEXITCODE}
}
& web/bell-review.ps1 -Motion
