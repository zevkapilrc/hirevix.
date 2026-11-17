import numpy as np
from PIL import Image

# Let's inspect the high-resolution blue mask and find contours
img_path = r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg'
img = Image.open(img_path)
arr = np.array(img)

# Bounding box of the logo
# y: 126 to 208, x: 124 to 207
sub_arr = arr[126:209, 124:208]
h, w, _ = sub_arr.shape
print(f"Logo shape: {w}x{h}")

# We can also do a polygon/path contour extraction
# Let's identify the paths in normalized coordinates [0, 100]x[0, 100]
# 1. Left leg + document top + fold:
# Let's inspect the key coordinates of:
# - Outer boundary
# - Inner cutout (between the legs)
# - The fold triangle at top-right
# - The swoosh / curve
# - The gold square/dot

# Let's write a script that analyzes the contours or segments
def binarize(threshold=30):
    brightness = np.max(sub_arr, axis=-1)
    return brightness > threshold

bin_img = binarize()
print("Non-zero fraction:", np.mean(bin_img))
