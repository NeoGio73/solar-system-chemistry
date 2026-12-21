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
play at a similar loudness (EBU R128, ffmpeg loudnorm), and each is stored as a mono MP3. The Enceladus
and Europa recordings are also cleaned (December 2026, each version chosen by ear by the owner):
  Enceladus: the clicks are taken out (frames where the empty band above 4.5 kHz jumps more than 8 dB above
    its running median, or most of the spectrum jumps more than 4 dB at once, are replaced by the median of
    the frames around them), the rumble below 200 Hz is cut, and 2 dB is added around 2.4 kHz so the whistles
    are crisper. Its steady hiss is left in on purpose: removing it made the whistles sound watery.
  Europa: the team built this sound from blocks of spectra about 19 ms long, and the block edges buzz; each
    frequency's loudness is averaged over 4 short frames (about 23 ms) so the edges stop buzzing, the steady
    background noise is lowered with the noisereduce package (stationary, 75 %), the rumble below 60 Hz is
    cut, and 2.5 dB is added around 1.8 kHz and 1.5 dB above 3 kHz so it is crisper.
Nothing is added or re-pitched. The file is a classic script holding data: URLs, so the tool still opens from
a folder. Needs ffmpeg, numpy, scipy and noisereduce (pip install noisereduce).
"""
import base64, json, pathlib, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'sounds-source'
FILES = {
    'enceladus': 'PIA07869.mov',
    'europa': 'jno-E45-LFRH-22-272-0836-1006-1st-try-Matlab-modified.wav',
}


# extra ffmpeg filters, applied before the level is evened out
FILTERS = {
    'enceladus': 'highpass=f=200:p=2,equalizer=f=2400:t=q:w=0.9:g=2,',
    'europa': 'highpass=f=60:p=2,equalizer=f=1800:t=q:w=0.9:g=2.5,treble=g=1.5:f=3000,',
}
DECLICK = {'enceladus': (4500, 11000)}   # the band the recording leaves empty, where clicks show (Hz)


def remove_clicks(wav_in, wav_out, quiet_band, sr=44100, nfft=1024, hop=256, jump_db=8.0, span=31):
    import numpy as np, wave
    from scipy.signal import stft, istft
    from scipy.ndimage import median_filter
    w = wave.open(str(wav_in)); x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768.0; w.close()
    f, t, Z = stft(x, sr, nperseg=nfft, noverlap=nfft - hop)
    M = np.abs(Z) + 1e-12
    qb = (f > quiet_band[0]) & (f < quiet_band[1])
    e = 10 * np.log10((M[qb] ** 2).sum(0))
    flag = (e - median_filter(e, span, mode='nearest')) > jump_db
    # or most bins jump by more than 4 dB at once (a click under the signal, not a tone)
    L = 20 * np.log10(M)
    band = (f > 150) & (f < 12000)
    flag |= np.mean((L - median_filter(L, size=(1, 9), mode='nearest'))[band] > 4.0, axis=0) > 0.55
    flag = np.convolve(flag, np.ones(3), 'same') > 0          # and the frame either side
    Mm = median_filter(M, size=(1, 9), mode='nearest')
    M = np.where(flag[None, :], np.minimum(M, Mm), M)
    _, y = istft(M * np.exp(1j * np.angle(Z)), sr, nperseg=nfft, noverlap=nfft - hop)
    y = np.clip(y[:len(x)], -1, 1)
    w = wave.open(str(wav_out), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
    return int(flag.sum())


def _read(path):
    import numpy as np, wave
    w = wave.open(str(path)); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768.0
    w.close(); return x


def _write(path, x, sr=44100):
    import numpy as np, wave
    w = wave.open(str(path), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()


def smooth_blocks_and_denoise(wav_in, wav_out, frames=4, prop=0.75, std=1.6, sr=44100, nfft=2048, hop=256):
    """Europa: average each frequency's loudness over a few short frames (the phase is kept), then lower the
    steady background noise over the part of the file that has sound."""
    import numpy as np, noisereduce as nr
    from scipy.signal import stft, istft
    from scipy.ndimage import uniform_filter1d
    x = _read(wav_in)
    f, t, Z = stft(x, sr, nperseg=nfft, noverlap=nfft - hop)
    M = uniform_filter1d(np.abs(Z), size=frames, axis=1, mode='nearest')
    _, y = istft(M * np.exp(1j * np.angle(Z)), sr, nperseg=nfft, noverlap=nfft - hop)
    y = y[:len(x)].astype(np.float32)
    act = np.abs(y) > 1e-3
    i0, i1 = int(np.argmax(act)), len(y) - int(np.argmax(act[::-1]))
    y[i0:i1] = nr.reduce_noise(y=y[i0:i1], sr=sr, stationary=True, prop_decrease=prop, n_std_thresh_stationary=std,
                               n_fft=2048, freq_mask_smooth_hz=120, time_mask_smooth_ms=60)
    _write(wav_out, y)


def mp3(src, world):
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        wav = tmp / 'a.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(src), '-vn', '-ac', '1', '-ar', '44100', str(wav)], check=True)
        if world in DECLICK:
            n = remove_clicks(wav, tmp / 'b.wav', DECLICK[world])
            wav = tmp / 'b.wav'
            print(world, 'click frames repaired:', n)
        if world == 'europa':
            smooth_blocks_and_denoise(wav, tmp / 'c.wav')
            wav = tmp / 'c.wav'
        out = tmp / 'a.mp3'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-af', FILTERS[world] + 'loudnorm=I=-20:TP=-2:LRA=11', '-ar', '44100',
                        '-c:a', 'libmp3lame', '-b:a', '96k', str(out)], check=True)
        return out.read_bytes()


def main():
    out = {}
    for world, name in FILES.items():
        data = mp3(SRC / name, world)
        out[world] = 'data:audio/mpeg;base64,' + base64.b64encode(data).decode('ascii')
        print(world, name, round(len(data) / 1024), 'KB')
    (ROOT / 'sounds').mkdir(exist_ok=True)
    js = ('// Real spacecraft recordings (radio and plasma waves made audible), written by tools/sounds.py.\n'
          '// Credits in THIRD-PARTY-NOTICES.md. Generated file: do not edit.\n'
          'window.SSC_SOUNDS=' + json.dumps(out) + ';\n')
    (ROOT / 'sounds' / 'sounds.js').write_text(js, encoding='utf-8')
    print('sounds/sounds.js', round(len(js) / 1024), 'KB')


if __name__ == '__main__':
    main()
