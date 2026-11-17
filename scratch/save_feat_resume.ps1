$destDir = "c:\Users\zevka\OneDrive\Desktop\CareerIQ-v3\frontend\public\images\features"
if (!(Test-Path $destDir)) { 
    New-Item -ItemType Directory -Path $destDir -Force | Out-Null 
}

Add-Type -AssemblyName System.Drawing
$src = "C:\Users\zevka\.gemini\antigravity-ide\brain\670c42ba-b9fc-4742-b63e-85d5d068d43a\.user_uploaded\media_1792331149641.jpg"
$dst = Join-Path $destDir "feat-resume.png"

$img = [System.Drawing.Image]::FromFile($src)
Write-Host "Original Dimensions: $($img.Width) x $($img.Height)"
$img.Save($dst, [System.Drawing.Imaging.ImageFormat]::Png)
$img.Dispose()

$file = Get-Item $dst
Write-Host "Saved: $($file.FullName) ($($file.Length) bytes)"
