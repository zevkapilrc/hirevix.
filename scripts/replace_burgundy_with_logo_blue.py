import os
import re

replacements = {
    "#7A1F3D": "#1E264D",
    "#7a1f3d": "#1E264D",
    "#7A1635": "#1E264D",
    "#7a1635": "#1E264D",
    "#7A1025": "#1E264D",
    "#7a1025": "#1E264D",
    "#7F1734": "#1E264D",
    "#7f1734": "#1E264D",
    "#941B3D": "#2E3A75",
    "#941b3d": "#2E3A75",
    "#921A35": "#2E3A75",
    "#921a35": "#2E3A75",
    "#B21F45": "#3D66A8",
    "#b21f45": "#3D66A8",
    "#641832": "#171E3F",
    "#641832": "#171E3F",
    "#54152C": "#10152C",
    "#54152c": "#10152C",
    "#6B132C": "#171E3F",
    "#6b132c": "#171E3F",
    "#5C1027": "#10152C",
    "#5c1027": "#10152C",
    "#3B1020": "#0A0D1B",
    "#3b1020": "#0A0D1B",
    "#963452": "#2E3A75",
    "#F7E8ED": "#E6ECF7",
    "#f7e8ed": "#E6ECF7",
    "#FCF4F6": "#F4F7FC",
    "#fcf4f6": "#F4F7FC",
    "#FDF2F4": "#F4F7FC",
    "#fdf2f4": "#F4F7FC",
    "#F9E9EE": "#E6ECF7",
    "#f9e9ee": "#E6ECF7",
    "#E8C5D0": "#C5D3E8",
    "#e8c5d0": "#C5D3E8",
    "#E7BFCB": "#C5D3E8",
    "#e7bfcb": "#C5D3E8",
    "#D397AA": "#9EB6D9",
    "#d397aa": "#9EB6D9",
    "#D693A6": "#9EB6D9",
    "#d693a6": "#9EB6D9",
    "#B86380": "#6B8EC4",
    "#b86380": "#6B8EC4",
    "#BF5A76": "#6B8EC4",
    "#bf5a76": "#6B8EC4",
    "#AA2850": "#3D66A8",
    "#aa2850": "#3D66A8",
    "rgba(122, 31, 61": "rgba(30, 38, 77",
    "rgba(122, 16, 37": "rgba(30, 38, 77",
    "rgba(127, 23, 52": "rgba(30, 38, 77",
}

target_dirs = [
    r'frontend/src',
    r'frontend/app',
]

changed_files = 0
total_replacements = 0

for target_dir in target_dirs:
    for root, dirs, files in os.walk(target_dir):
        for f in files:
            if not f.endswith(('.tsx', '.ts', '.css', '.jsx', '.js', '.json')):
                continue
            path = os.path.join(root, f)
            try:
                with open(path, 'r', encoding='utf-8') as file:
                    content = file.read()
            except Exception as e:
                continue
            
            orig_content = content
            file_rep_count = 0
            for old, new in replacements.items():
                if old in content:
                    count = content.count(old)
                    file_rep_count += count
                    content = content.replace(old, new)
            
            if content != orig_content:
                with open(path, 'w', encoding='utf-8') as file:
                    file.write(content)
                changed_files += 1
                total_replacements += file_rep_count
                print(f"Updated {path} ({file_rep_count} replacements)")

print(f"\nDone! Updated {changed_files} files with {total_replacements} replacements.")
