# Contact sheets: one small frame every STEP seconds, labelled with its time, 8 per row.
import subprocess, sys, os, io
from PIL import Image, ImageDraw
FF = os.path.abspath("node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe")
clip, step, h = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]) if len(sys.argv) > 3 else 300
src = [f for f in os.listdir("../clips") if f.startswith(clip)][0]
dur = float(subprocess.run([FF.replace("ffmpeg", "ffprobe"), "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"../clips/{src}"], capture_output=True, text=True).stdout)
frames = []
t = 1.0
while t < dur:
    png = subprocess.run([FF, "-v", "error", "-ss", str(t), "-i", f"../clips/{src}", "-frames:v", "1", "-vf", f"scale=-2:{h}", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
    if png:
        im = Image.open(io.BytesIO(png)).convert("RGB"); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, 70, 22], fill="black"); d.text((4, 4), f"{t:.0f}s", fill="yellow")
        frames.append(im)
    t += step
w = frames[0].width; cols = 8
os.makedirs("tools/out/sheets", exist_ok=True)
for p in range(0, len(frames), cols * 3):
    page = frames[p:p + cols * 3]; rows = (len(page) + cols - 1) // cols
    sheet = Image.new("RGB", (w * cols, h * rows), "white")
    for i, im in enumerate(page): sheet.paste(im, ((i % cols) * w, (i // cols) * h))
    sheet.save(f"tools/out/sheets/{clip}_{p // (cols * 3)}.jpg", quality=80)
print(clip, len(frames), "frames")
