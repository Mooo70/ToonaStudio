"""Build separate, fast-start MP4s for hover previews and full-film playback."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public' / 'media' / 'videos'
STREAMS = ROOT / 'public' / 'media' / 'streams'


def encode(job):
    name, preview = job
    source = MEDIA / f'{name}.mp4'
    target = MEDIA / f'{name}-{"preview-v1" if preview else "web-v2"}.mp4'
    fps = 24 if preview else 30
    command = [
        'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(source),
        '-map', '0:v:0', '-vf', f'scale={640 if preview else 1280}:-2,fps={fps}',
        '-c:v', 'libx264', '-preset', 'slow', '-threads', '2',
        '-crf', '29' if preview else '26',
        '-maxrate', '450k' if preview else ('1100k' if name == '199-4' else '1500k'),
        '-bufsize', '900k' if preview else '2200k' if name == '199-4' else '3000k',
        '-g', str(fps), '-keyint_min', str(fps), '-sc_threshold', '0',
        '-pix_fmt', 'yuv420p',
    ]
    if preview:
        command += ['-an']
    else:
        command += ['-map', '0:a:0?', '-c:a', 'aac', '-b:a', '96k']
    command += ['-movflags', '+faststart', str(target)]
    print(f'Encoding {target.name}', flush=True)
    subprocess.run(command, check=True)
    print(f'{target.name}: {target.stat().st_size / 1_000_000:.2f} MB', flush=True)


def segment(name):
    target = STREAMS / f'{name}-v1'
    target.mkdir(parents=True, exist_ok=True)
    for quality in ('720p', '480p'):
        command = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y']
        if quality == '720p':
            command += ['-i', str(MEDIA / f'{name}-web-v2.mp4'), '-c', 'copy']
        else:
            command += [
                '-i', str(MEDIA / f'{name}.mp4'), '-vf', 'scale=854:480,fps=30',
                '-c:v', 'libx264', '-preset', 'slow', '-threads', '2', '-crf', '27',
                '-maxrate', '650k', '-bufsize', '1300k', '-g', '60',
                '-keyint_min', '60', '-sc_threshold', '0', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '96k',
            ]
        command += [
            '-f', 'hls', '-hls_time', '2', '-hls_playlist_type', 'vod',
            '-hls_flags', 'independent_segments',
            '-hls_segment_filename', str(target / f'{quality}-%03d.ts'),
            str(target / f'{quality}.m3u8'),
        ]
        print(f'Building {name} / {quality} stream', flush=True)
        subprocess.run(command, check=True)
    (target / 'master.m3u8').write_text(
        '#EXTM3U\n#EXT-X-VERSION:3\n'
        '#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=854x480\n480p.m3u8\n'
        '#EXT-X-STREAM-INF:BANDWIDTH=1700000,RESOLUTION=1280x720\n720p.m3u8\n',
        encoding='utf-8',
    )


if __name__ == '__main__':
    import sys
    with ThreadPoolExecutor(max_workers=2) as pool:
        if '--streams-only' not in sys.argv:
            list(pool.map(encode, [(name, preview) for name in ('199-4', 'veins') for preview in (True, False)]))
        list(pool.map(segment, ('199-4', 'veins')))
