import os
from pathlib import Path
from rembg import remove

frames_folder= Path("frames")
processed_folder = Path("processed_frames")
processed_folder.mkdir(exist_ok=True)

valid_exts = {".jpg",".jpeg",".png",".bmp",".tiff"}

for i,frame_path in enumerate(sorted(frames_folder.iterdir())):
    if frame_path.suffix.lower() not in valid_exts:
        continue
    
    try:
        with open(frame_path, "rb") as f:
            input_bytes = f.read()

        output_bytes = remove(input_bytes)
            
        
        out_name = frame_path.stem + ".png"
        out_path = processed_folder / out_name
        with open(out_path, "wb") as f:
            f.write(output_bytes)

        # progress print
        if (i + 1) % 50 == 0:
            print(f"Processed {i + 1} frames...")
    
    except Exception as e:
        print(f"Error processing {frame_path.name}: {e}")
        # optional: continue to next frame
        continue

print(f"Done — processed frames saved to: {processed_folder}")