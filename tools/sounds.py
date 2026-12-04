"""Builds sounds/sounds.js, the real spacecraft recordings, from the downloaded files. Run once:

    python3 tools/sounds.py <folder with the downloaded files>

The recordings (credits also in THIRD-PARTY-NOTICES.md):
  PIA07869.mov   "Sounds of Enceladus", Cassini magnetometer, flybys of 17 February and 9 March 2005.
                 NASA/JPL. https://science.nasa.gov/photojournal/sounds-of-enceladus/
  jno-E45-LFRH-22-272-0836-1006-1st-try-Matlab-modified.wav
                 Juno Waves, Europa flyby of 29 September 2022. NASA/JPL-Caltech/SwRI/University of Iowa;
                 University of Iowa Radio and Plasma Wave Group, CC BY 3.0.
                 https://space.physics.uiowa.edu/plasma-wave/juno/audio/202209/jno-E45-LFRH-Europa-fuh-22-272-0836-1006-blk.html

What is changed: only the sound track is kept (from the NASA video), the level is evened out so the two
play at a similar loudness (EBU R128, ffmpeg loudnorm), and each is stored as a mono MP3. Nothing is added,
cut or re-pitched. The file is a classic script holding data: URLs, so the tool still opens from a folder.
Needs ffmpeg.
"""
import base64, json, pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'sounds-source'
FILES = {
    'enceladus': 'PIA07869.mov',
    'europa': 'jno-E45-LFRH-22-272-0836-1006-1st-try-Matlab-modified.wav',
}


def mp3(src):
    with tempfile.TemporaryDirectory() as tmp:
        out = pathlib.Path(tmp) / 'a.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-vn', '-ac', '1', '-ar', '44100',
                        '-af', 'loudnorm=I=-20:TP=-2:LRA=11', '-c:a', 'libmp3lame', '-b:a', '96k', str(out)], check=True)
        return out.read_bytes()


def main():
    out = {}
    for world, name in FILES.items():
        data = mp3(SRC / name)
        out[world] = 'data:audio/mpeg;base64,' + base64.b64encode(data).decode('ascii')
        print(world, name, round(len(data) / 1024), 'KB')
    (ROOT / 'sounds').mkdir(exist_ok=True)
    js = ('// Real spacecraft recordings (radio and plasma waves made audible), written by tools/sounds.py.\n'
          '// Credits in THIRD-PARTY-NOTICES.md. Generated file: do not edit.\n'
          'window.SSC_SOUNDS=' + json.dumps(out) + ';\n')
    (ROOT / 'sounds' / 'sounds.js').write_text(js)
    print('sounds/sounds.js', round(len(js) / 1024), 'KB')


if __name__ == '__main__':
    main()
