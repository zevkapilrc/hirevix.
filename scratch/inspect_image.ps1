Add-Type -AssemblyName System.Drawing

$src = "C:\Users\zevka\.gemini\antigravity-ide\brain\670c42ba-b9fc-4742-b63e-85d5d068d43a\.user_uploaded\media_1792331149641.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)

Write-Host "Image Dimensions: $($bmp.Width) x $($bmp.Height)"

# Sample 4 corners and borders
function Sample-Pixel($x, $y, $label) {
    $c = $bmp.GetPixel($x, $y)
    Write-Host ("{0} at ({1},{2}): RGB({3},{4},{5}) Hex: #{6:X2}{7:X2}{8:X2}" -f $label, $x, $y, $c.R, $c.G, $c.B, $c.R, $c.G, $c.B)
}

Sample-Pixel 0 0 "Top-Left"
Sample-Pixel ($bmp.Width - 1) 0 "Top-Right"
Sample-Pixel 0 ($bmp.Height - 1) "Bottom-Left"
Sample-Pixel ($bmp.Width - 1) ($bmp.Height - 1) "Bottom-Right"
Sample-Pixel [int]($bmp.Width / 2) 0 "Top-Center"
Sample-Pixel [int]($bmp.Width / 2) ($bmp.Height - 1) "Bottom-Center"
Sample-Pixel 0 [int]($bmp.Height / 2) "Middle-Left"
Sample-Pixel ($bmp.Width - 1) [int]($bmp.Height / 2) "Middle-Right"

# Check for watermarks in all 4 corners (120x120 area)
function Check-Watermark-Area($x1, $y1, $x2, $y2, $name) {
    $suspicious = 0
    $total = ($x2 - $x1) * ($y2 - $y1)
    for ($y = $y1; $y -lt $y2; $y++) {
        for ($x = $x1; $x -lt $x2; $x++) {
            $c = $bmp.GetPixel($x, $y)
            # Check deviation from background
            if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
                $suspicious++
            }
        }
    }
    Write-Host ("{0} ({1}px total): non-white/tinted pixels = {2}" -f $name, $total, $suspicious)
}

$w = $bmp.Width
$h = $bmp.Height

Check-Watermark-Area 0 0 120 120 "Top-Left Corner"
Check-Watermark-Area ($w - 120) 0 $w 120 "Top-Right Corner"
Check-Watermark-Area 0 ($h - 120) 120 $h "Bottom-Left Corner"
Check-Watermark-Area ($w - 120) ($h - 120) $w $h "Bottom-Right Corner"

# Also check bottom edge strip (h - 60 to h)
Check-Watermark-Area 0 ($h - 60) $w $h "Bottom Full Strip"

$bmp.Dispose()
