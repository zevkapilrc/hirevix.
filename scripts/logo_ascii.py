import numpy as np
from PIL import Image

img = Image.open(r'C:/Users/zevka/.gemini/antigravity-ide/brain/07c75e34-7290-427f-9a12-a0baf2f026cd/.user_uploaded/media_1790268113928.jpg')
arr = np.array(img)

# Crop exactly to the logo
# Y bounds: 126 to 208 (83 px high)
# X bounds: 124 to 207 (84 px wide)
sub = arr[125:210, 123:209]
print("Shape:", sub.shape)

# Let's print an ASCII map to see the logo structure clearly
lines = []
for y in range(sub.shape[0]):
    line = ""
    for x in range(sub.shape[1]):
        r, g, b = sub[y, x]
        if r > 100 and g > 80 and b < 180: # gold dot
            line += "*"
        elif max(r, g, b) > 35: # blue strokes
            line += "#"
        else:
            line += " "
    lines.append(line)

with open(r"scripts/ascii_logo.txt", "w") as f:
    f.write("\n".join(lines))

print("Wrote ascii_logo.txt")
