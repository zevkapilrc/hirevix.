import numpy as np
from PIL import Image, ImageFilter

img_path = r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg'
img = Image.open(img_path)
arr = np.array(img)

# Crop to logo bounds with small margin
# X: 124 to 207 (width 84)
# Y: 126 to 208 (height 83)
margin = 4
x0, x1 = 124 - margin, 207 + margin
y0, y1 = 126 - margin, 208 + margin
cropped = img.crop((x0, y0, x1 + 1, y1 + 1))
print("Cropped size:", cropped.size)

# Let's upscale using high quality Lanczos / Bicubic for ultra-clean anti-aliasing and tracing
scale = 8
highres = cropped.resize((cropped.width * scale, cropped.height * scale), Image.Resampling.LANCZOS)
highres_arr = np.array(highres)

# Let's separate the gold dot and the blue logo
# Gold dot is in the center
# In highres, gold dot is roughly:
# X: (164 - x0) * scale to (168 - x0) * scale
# Y: (159 - y0) * scale to (165 - y0) * scale

hr_r = highres_arr[:, :, 0].astype(float)
hr_g = highres_arr[:, :, 1].astype(float)
hr_b = highres_arr[:, :, 2].astype(float)
brightness = np.maximum(hr_r, np.maximum(hr_g, hr_b))

# Gold mask: where red is warm and brightness is high
gold_mask = (hr_r > 130) & (hr_g > 110) & (hr_r > hr_b + 10)
# Clean up gold mask (only central component)
gx_indices, gy_indices = np.where(gold_mask.T)
if len(gx_indices) > 0:
    center_gx = np.median(gx_indices)
    center_gy = np.median(gy_indices)
    # Only keep pixels within 30px of center_gx, center_gy
    dist_sq = (np.arange(highres_arr.shape[1])[None, :] - center_gx)**2 + (np.arange(highres_arr.shape[0])[:, None] - center_gy)**2
    gold_mask = gold_mask & (dist_sq < (scale * 5)**2)

# Blue mask: brightness > 25 and not gold
blue_mask = (brightness > 28) & (~gold_mask)

print(f"Blue pixels: {np.sum(blue_mask)}, Gold pixels: {np.sum(gold_mask)}")

# Let's save a pristine RGBA PNG with alpha channel
rgba = np.zeros((highres_arr.shape[0], highres_arr.shape[1], 4), dtype=np.uint8)

# The brand blue color from the logo:
# Let's find the exact primary brand hex
# The logo has a subtle, rich navy tone: #1E264D or #1F254B
BRAND_BLUE_RGB = (31, 38, 77) # #1F264D
GOLD_RGB = (212, 175, 55) # Warm metallic champagne gold #D4AF37

# For the PNG rendering, we can preserve the exact pixels or apply the brand colors with smooth alpha:
# Alpha based on brightness
alpha_blue = np.clip((brightness - 20) / (70 - 20) * 255, 0, 255).astype(np.uint8)
alpha_gold = np.clip((brightness - 40) / (120 - 40) * 255, 0, 255).astype(np.uint8)

# Wherever blue_mask is True, assign blue with alpha
for c in range(3):
    rgba[:, :, c] = np.where(gold_mask, highres_arr[:, :, c], np.where(blue_mask, highres_arr[:, :, c], 0))

# Smooth alpha channel
final_alpha = np.zeros_like(alpha_blue)
final_alpha[blue_mask] = alpha_blue[blue_mask]
final_alpha[gold_mask] = np.maximum(final_alpha[gold_mask], alpha_gold[gold_mask])
rgba[:, :, 3] = final_alpha

# Save full high-res PNG
clean_logo_img = Image.fromarray(rgba)
# Trim transparent edges
bbox = clean_logo_img.getbbox()
if bbox:
    clean_logo_img = clean_logo_img.crop(bbox)

# Add 10% breathing room padding
padded_size = max(clean_logo_img.width, clean_logo_img.height)
pad_w = int(padded_size * 1.15)
pad_h = int(padded_size * 1.15)
square_logo = Image.new("RGBA", (pad_w, pad_h), (0, 0, 0, 0))
offset_x = (pad_w - clean_logo_img.width) // 2
offset_y = (pad_h - clean_logo_img.height) // 2
square_logo.paste(clean_logo_img, (offset_x, offset_y), clean_logo_img)

# Save standard icons
square_logo.resize((512, 512), Image.Resampling.LANCZOS).save(r'frontend/public/logo-512.png')
square_logo.resize((192, 192), Image.Resampling.LANCZOS).save(r'frontend/public/logo-192.png')
square_logo.resize((128, 128), Image.Resampling.LANCZOS).save(r'frontend/public/logo.png')
square_logo.resize((64, 64), Image.Resampling.LANCZOS).save(r'frontend/public/icon.png')
square_logo.resize((180, 180), Image.Resampling.LANCZOS).save(r'frontend/public/apple-touch-icon.png')
square_logo.resize((32, 32), Image.Resampling.LANCZOS).save(r'frontend/public/favicon.ico')

print("Saved logo-512.png, logo-192.png, logo.png, icon.png, apple-touch-icon.png, favicon.ico")
