import numpy as np
from PIL import Image

img = Image.open(r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg')
arr = np.array(img)

# Let's inspect the exact coordinates in the 320x320 image
# Non-zero mask
mask = np.any(arr > 30, axis=-1)
# Find bounding box
y_indices, x_indices = np.where(mask)
min_y, max_y = y_indices.min(), y_indices.max()
min_x, max_x = x_indices.min(), x_indices.max()
print(f"Bounding box: X=[{min_x}, {max_x}] (width {max_x - min_x + 1}), Y=[{min_y}, {max_y}] (height {max_y - min_y + 1})")

# Let's inspect the gold dot coordinates
gold_mask = (arr[:, :, 0] > 140) & (arr[:, :, 1] > 120) & (arr[:, :, 2] < 190)
gy, gx = np.where(gold_mask)
print(f"Gold dot: X=[{gx.min()}, {gx.max()}] (center {(gx.min()+gx.max())/2:.1f}), Y=[{gy.min()}, {gy.max()}] (center {(gy.min()+gy.max())/2:.1f})")

# Let's print the colors of the gold dot
for y, x in zip(gy, gx):
    print(f"Gold pixel at ({x}, {y}): RGB {tuple(arr[y, x])} -> #{arr[y,x,0]:02x}{arr[y,x,1]:02x}{arr[y,x,2]:02x}")
