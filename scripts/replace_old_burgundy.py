import os
import re

replacements = {
    # Main burgundy hexes
    "#6E1423": "#1E264D",
    "#6e1423": "#1E264D",
    "#8F1538": "#1E264D",
    "#8f1538": "#1E264D",
    "#8C2233": "#2E3A75",
    "#8c2233": "#2E3A75",
    "#72102C": "#171E3F",
    "#72102c": "#171E3F",
    "#540D1A": "#10152C",
    "#540d1a": "#10152C",
    "#430A14": "#0A0D1B",
    "#430a14": "#0A0D1B",
    "#E07A8A": "#9EB6D9",
    "#e07a8a": "#9EB6D9",
    "#F3A5B1": "#C5D3E8",
    "#f3a5b1": "#C5D3E8",
    "#F3D1D7": "#E6ECF7",
    "#f3d1d7": "#E6ECF7",
    "#800020": "#1E264D",
    "#A31D3A": "#2E3A75",
    "#a31d3a": "#2E3A75",

    # RGBA strings
    "rgba(110, 20, 35": "rgba(30, 38, 77",
    "rgba(110,20,35": "rgba(30, 38, 77",
    "rgba(143, 21, 56": "rgba(30, 38, 77",
    "rgba(143,21,56": "rgba(30, 38, 77",
    "rgba(224, 122, 138": "rgba(158, 182, 217",
}

target_dirs = [
    r'frontend/src',
    r'frontend/app',
]

total_files_modified = 0
total_replacements = 0

for target_dir in target_dirs:
    for root, dirs, files in os.walk(target_dir):
        if 'node_modules' in root or '.next' in root:
            continue
        for file in files:
            if file.endswith(('.tsx', '.ts', '.css', '.html')):
                filepath = os.path.join(root, file)
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        content = f.read()
                    
                    new_content = content
                    count_in_file = 0
                    for old, new in replacements.items():
                        if old in new_content:
                            cnt = new_content.count(old)
                            count_in_file += cnt
                            new_content = new_content.replace(old, new)
                    
                    if count_in_file > 0:
                        with open(filepath, 'w', encoding='utf-8') as f:
                            f.write(new_content)
                        total_files_modified += 1
                        total_replacements += count_in_file
                        print(f"Updated {filepath} ({count_in_file} replacements)")
                except Exception as e:
                    print(f"Error reading {filepath}: {e}")

print(f"\nDone! Modified {total_files_modified} files with {total_replacements} total replacements.")
