
param([int]$Only=0,[switch]$Motion)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$root=(Resolve-Path (Join-Path $PSScriptRoot '../out/thirteenth-bell')).Path
$timeline=Get-Content (Join-Path $root 'timeline.json') -Raw | ConvertFrom-Json
$names=@('Cold open: the bell','Level one','Level five hundred','The square laughs','Thirteen tolls','Sleeve grab','Under the gate','Badges chime','The old well','The lamplighter','Only a number','Repeat the count','Stone wakes','Spark goes out','Listen','Day one','Day thirty','Day ninety','The badge is the test','The ground splits','Brother falls','Thirteen beats','Stop the floor','Hold on','The badges go dark','Level thirteen','Door under the throne','The other voice','My turn','The thirteenth bell')
function Export-Grid($Files,$Out,$Cols,$Width,$Height,$Title,$ExtractIndex,$Start) {
  $labelHeight=48; $top=53; $rows=[int][Math]::Ceiling($Files.Count/$Cols)
  $img=[Drawing.Bitmap]::new($Cols*($Width+8)+16,$top+$rows*($Height+$labelHeight+8)+10)
  $g=[Drawing.Graphics]::FromImage($img)
  try {
    $g.Clear([Drawing.Color]::FromArgb(17,23,36))
    $g.InterpolationMode=[Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $font=[Drawing.Font]::new('Segoe UI',13,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
    $head=[Drawing.Font]::new('Segoe UI',24,[Drawing.FontStyle]::Bold,[Drawing.GraphicsUnit]::Pixel)
    $g.DrawString($Title,$head,[Drawing.Brushes]::White,11,10)
    for ($i=0;$i -lt $Files.Count;$i++) {
      $f=$Files[$i]; $x=12+($i%$Cols)*($Width+8); $y=$top+[Math]::Floor($i/$Cols)*($Height+$labelHeight+8)
      $src=[Drawing.Bitmap]::FromFile($f.FullName)
      try {
        if ($ExtractIndex -ge 0) {
          $index=if($i+$Start -eq 0){0}else{2}
          if($i+$Start -in @(5,12,15,16,17,19,22,24,25,29)){$index=4}
          $sw=[int]($src.Width/6)
          $g.DrawImage($src,[Drawing.Rectangle]::new($x,$y,$Width,$Height),$index*$sw,0,$sw,$src.Height,[Drawing.GraphicsUnit]::Pixel)
          $j=$i+$Start
          $label=('{0:00}   {1:00.00}s' -f ($j+1),$timeline[$j].start)
          $g.DrawString($label,$font,[Drawing.Brushes]::White,$x,$y+$Height+4)
          $g.DrawString($names[$j],$font,[Drawing.Brushes]::LightSkyBlue,$x,$y+$Height+22)
        } else {
          $g.DrawImage($src,[Drawing.Rectangle]::new($x,$y,$Width,$Height))
          $g.DrawString($f.BaseName,$font,[Drawing.Brushes]::White,$x,$y+$Height+4)
        }
      } finally {$src.Dispose()}
    }
    $img.Save((Join-Path $root $Out),[Drawing.Imaging.ImageFormat]::Jpeg)
  } finally { $g.Dispose(); $img.Dispose() }
}
if($Motion) {
  foreach($dir in Get-ChildItem (Join-Path $root 'motion') -Directory) {
    $files=@(Get-ChildItem $dir.FullName -Filter '*.png' | Sort-Object Name)
    if($files.Count) { Export-Grid $files ('motion/'+$dir.Name+'.jpg') 8 145 258 $dir.Name -1 0 }
  }
} else {
  $qa=Join-Path $root 'qa'
  $files=@(Get-ChildItem $qa -Filter 'shot_*.png' | Sort-Object Name)
  if($Only) {
    Export-Grid @($files|Select-Object -First $Only) 'draft-sheet.jpg' 5 198 352 'The Thirteenth Bell | Draft review' 0 0
  } else {
    if($files.Count -ne $timeline.Count) {throw "Incomplete QA: $($files.Count) shots"}
    Export-Grid $files 'frame-sheet.jpg' 6 198 352 'The Thirteenth Bell | Shot approval' 0 0
    for($j=0;$j -lt 30;$j+=5) {
      Export-Grid @($files|Select-Object -Skip $j -First 5) ('qa/review-'+($j+1)+'.jpg') 1 1440 427 ('Shots '+($j+1)+' to '+($j+5)+' | First, 25%, middle, 75%, last, flicker map') -1 0
    }
  }
}
