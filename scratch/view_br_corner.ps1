Add-Type -AssemblyName System.Drawing

$src = "C:\Users\zevka\.gemini\antigravity-ide\brain\670c42ba-b9fc-4742-b63e-85d5d068d43a\.user_uploaded\media_1792331149641.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)

Write-Host "Detailed bottom-right scan (x: 970..1023, y: 970..1023):"
for ($y = 970; $y -lt 1024; $y += 2) {
    $line = ""
    for ($x = 970; $x -lt 1024; $x += 2) {
        $c = $bmp.GetPixel($x, $y)
        if ($c.R -lt 200 -or $c.G -lt 200 -or $c.B -lt 200) {
            $line += "#"
        } elseif ($c.R -lt 245 -or $c.G -lt 245 -or $c.B -lt 245) {
            $line += "."
        } else {
            $line += " "
        }
    }
    if ($line.Trim().Length -gt 0) {
        Write-Host ("y={0:D4}: {1}" -f $y, $line)
    }
}

$bmp.Dispose()
