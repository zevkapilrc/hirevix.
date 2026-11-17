Add-Type -AssemblyName System.Drawing

$src = "C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\public\images\features\feat-resume.png"
$img = [System.Drawing.Image]::FromFile($src)

# Create 16x16 thumbnail for blurDataURL
$tiny = New-Object System.Drawing.Bitmap 16, 16
$g = [System.Drawing.Graphics]::FromImage($tiny)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($img, 0, 0, 16, 16)
$g.Dispose()

$ms = New-Object System.IO.MemoryStream
$tiny.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
$bytes = $ms.ToArray()
$ms.Dispose()
$tiny.Dispose()
$img.Dispose()

$base64 = [Convert]::ToBase64String($bytes)
$dataUrl = "data:image/png;base64," + $base64
Write-Host "BLUR_DATA_URL:"
Write-Host $dataUrl
