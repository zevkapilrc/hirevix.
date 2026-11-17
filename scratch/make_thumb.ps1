Add-Type -AssemblyName System.Drawing

$src = "C:\Users\zevka\.gemini\antigravity-ide\brain\670c42ba-b9fc-4742-b63e-85d5d068d43a\.user_uploaded\media_1792331149641.jpg"
$bmp = [System.Drawing.Bitmap]::FromFile($src)

# Create a 256x256 thumbnail
$thumb = New-Object System.Drawing.Bitmap 256, 256
$g = [System.Drawing.Graphics]::FromImage($thumb)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.DrawImage($bmp, 0, 0, 256, 256)
$g.Dispose()

$thumbPath = "C:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\scratch\feat-resume-thumb.png"
$thumb.Save($thumbPath, [System.Drawing.Imaging.ImageFormat]::Png)
$thumb.Dispose()
$bmp.Dispose()
Write-Host "Thumbnail saved to $thumbPath"
