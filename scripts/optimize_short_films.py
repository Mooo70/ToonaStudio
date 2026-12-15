"""Build separate, fast-start MP4s for hover previews and full-film playback."""
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from pathlib import Path
import subprocess

ROOT = Path(__file__).resolve().parents[1]
MEDIA = ROOT / 'public' / 'media' / 'videos'
STREAMS = ROOT / 'public' / 'media' / 'streams'


def encode(job, source_override=None, preview_version='v1', web_version='v2', frame_rate=30):
    name, preview = job
    source = source_override or MEDIA / f'{name}.mp4'
    target = MEDIA / f'{name}-{"preview-" + preview_version if preview else "web-" + web_version}.mp4'
    fps = 24 if preview else frame_rate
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


def segment(name, source_override=None, web_version='v2', stream_version='v1', frame_rate=30):
    target = STREAMS / f'{name}-{stream_version}'
    target.mkdir(parents=True, exist_ok=True)
    for quality in ('720p', '480p'):
        command = ['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y']
        if quality == '720p':
            command += ['-i', str(MEDIA / f'{name}-web-{web_version}.mp4'), '-c', 'copy']
        else:
            command += [
                '-i', str(source_override or MEDIA / f'{name}.mp4'), '-vf', f'scale=854:480,fps={frame_rate}',
                '-c:v', 'libx264', '-preset', 'slow', '-threads', '2', '-crf', '27',
                '-maxrate', '650k', '-bufsize', '1300k', '-g', str(frame_rate * 2),
                '-keyint_min', str(frame_rate * 2), '-sc_threshold', '0', '-pix_fmt', 'yuv420p',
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
    import argparse
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--streams-only', action='store_true')
    parser.add_argument('--film', action='append', help='Film ID; defaults to 199-4 and veins')
    parser.add_argument('--source', type=Path, help='External master file for a single film')
    parser.add_argument('--preview-version', default='v1')
    parser.add_argument('--web-version', default='v2')
    parser.add_argument('--stream-version', default='v1')
    parser.add_argument('--fps', type=int, choices=(24, 25, 30, 60), default=30)
    args = parser.parse_args()
    films = args.film or ['199-4', 'veins']
    if args.source and (len(films) != 1 or not args.source.is_file()):
        parser.error('--source requires one --film and an existing master file')
    encoder = partial(encode, source_override=args.source, preview_version=args.preview_version,
                      web_version=args.web_version, frame_rate=args.fps)
    segmenter = partial(segment, source_override=args.source, web_version=args.web_version,
                        stream_version=args.stream_version, frame_rate=args.fps)
    with ThreadPoolExecutor(max_workers=2) as pool:
        if not args.streams_only:
            list(pool.map(encoder, [(name, preview) for name in films for preview in (True, False)]))
        list(pool.map(segmenter, films))
