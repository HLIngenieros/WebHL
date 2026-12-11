"""Mezcla de Web HL: la pista de la biblioteca (sin partitura propia), recortada al tramo aprobado,
con fundido final, más dos efectos sutiles atados a acciones (el calco que se levanta y el sello).
Uso: $LIB/.venv/Scripts/python.exe mix.py  →  out/mix.wav"""
import os, sys, json, subprocess, numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
LIB = os.environ.get('LIB') or os.path.expanduser('~/lemo-opuscar')
sys.path.insert(0, os.path.join(LIB, 'core/audio'))
import sfx
from sfx import SR, add

PISTA = os.path.expanduser('~/.claude/skills/video-proyecto/musica/technology-corporate/pista.mp3')
DESDE, HASTA = 12.964, 53.0          # tramo aprobado (18 compases a 112 BPM y 1,5 s de cierre)
FUNDIDO = 1.5

ev = json.load(open(os.path.join(HERE, 'events.json')))
DUR = ev['dur']
N = int(round(DUR * SR))

# 1. pista: ffmpeg la decodifica a 48 kHz estéreo y se recorta al tramo
crudo = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(DESDE), '-t', str(HASTA - DESDE), '-i', PISTA,
                        '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], check=True, capture_output=True).stdout
mus = np.frombuffer(crudo, dtype=np.float32).reshape(-1, 2).astype(np.float64)
out = np.zeros((N, 2)); n = min(N, len(mus)); out[:n] = mus[:n]
fin = int(round((HASTA - DESDE) * SR)); a = max(0, fin - int(FUNDIDO * SR))
rampa = np.cos(np.linspace(0, np.pi / 2, fin - a)) ** 2
out[a:fin] *= rampa[:, None]; out[fin:] = 0

# 2. efectos sutiles, desde window.EV
fx = np.zeros((N, 2))
for e in ev['ev']:
    if e['type'] == 'papel': add(fx, sfx.whoosh(.55, .5), e['t'] - .2, .10)
    if e['type'] == 'sello': add(fx, sfx.thump(1, 80), e['t'], .22)
mix = out + fx
pico = np.abs(mix).max()
if pico > .98: mix *= .98 / pico
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
print('mix.wav', f'{N / SR:.2f} s', f'pico {pico:.2f}')
