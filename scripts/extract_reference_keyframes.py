import cv2
import os

video1_path = r"C:\Users\zevka\.gemini\antigravity\brain\6f0059ae-2ded-4e36-89ed-fcdff53cba6c\.user_uploaded\media_1795373940814_a47fbabe.mp4"
video2_path = r"C:\Users\zevka\.gemini\antigravity\brain\6f0059ae-2ded-4e36-89ed-fcdff53cba6c\.user_uploaded\media_1795373947151_eaf2fa92.mp4"

out_base = r"C:\Users\zevka\.gemini\antigravity\brain\6f0059ae-2ded-4e36-89ed-fcdff53cba6c\reference_videos"
v1_out = os.path.join(out_base, "video1_builder")
v2_out = os.path.join(out_base, "video2_analysis")

os.makedirs(v1_out, exist_ok=True)
os.makedirs(v2_out, exist_ok=True)

def process_video(vpath, out_dir, label, sample_interval_sec=2.0):
    cap = cv2.VideoCapture(vpath)
    if not cap.isOpened():
        print(f"Error opening {vpath}")
        return
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    duration = total_frames / fps
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"[{label}] Duration: {duration:.1f}s, FPS: {fps:.1f}, Resolution: {width}x{height}, Total frames: {total_frames}")

    frame_step = int(fps * sample_interval_sec)
    frame_idx = 0
    saved_count = 0

    while True:
        ret, frame = cap.read()
        if not ret:
            break
        if frame_idx % frame_step == 0:
            timestamp_sec = frame_idx / fps
            out_name = f"{label}_sec_{int(timestamp_sec):03d}.jpg"
            out_path = os.path.join(out_dir, out_name)
            cv2.imwrite(out_path, frame, [cv2.IMWRITE_JPEG_QUALITY, 85])
            saved_count += 1
        frame_idx += 1

    cap.release()
    print(f"[{label}] Saved {saved_count} frames to {out_dir}")

print("Processing Video 1: Resume Builder...")
process_video(video1_path, v1_out, "v1_builder", sample_interval_sec=3.0)

print("\nProcessing Video 2: Resume Analysis...")
process_video(video2_path, v2_out, "v2_analysis", sample_interval_sec=3.0)

print("\nKeyframe extraction complete.")
