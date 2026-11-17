Add-Type -AssemblyName System.Drawing

$src = "C:\Users\zevka\.gemini\antigravity-ide\brain\670c42ba-b9fc-4742-b63e-85d5d068d43a\.user_uploaded\media_1792331149641.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)

Write-Host "Checking bottom right corner (x: 850..1023, y: 850..1023):"
$minX = 9999; $maxX = 0; $minY = 9999; $maxY = 0; $count = 0
for ($y = 850; $y -lt 1024; $y++) {
    for ($x = 850; $x -lt 1024; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
            $count++
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}
Write-Host "Bottom right non-white count: $count, Box: [$minX, $minY] to [$maxX, $maxY]"

Write-Host "Checking bottom left corner (x: 0..200, y: 850..1023):"
$minX = 9999; $maxX = 0; $minY = 9999; $maxY = 0; $count = 0
for ($y = 850; $y -lt 1024; $y++) {
    for ($x = 0; $x -lt 200; $x++) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
            $count++
            if ($x -lt $minX) { $minX = $x }
            if ($x -gt $maxX) { $maxX = $x }
            if ($y -lt $minY) { $minY = $y }
            if ($y -gt $maxY) { $maxY = $y }
        }
    }
}
Write-Host "Bottom left non-white count: $count, Box: [$minX, $minY] to [$maxX, $maxY]"

$bmp.Dispose()
