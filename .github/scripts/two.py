"""A trial, on this branch alone: where drip 1.4.0 sounds other than 1.3.0 at the same settings."""
import random, sys, time
import numpy as np
from pedalboard import load_plugin
A, B = sys.argv[1:3]
SR, SECS = 48000, 1.6
NOTES = [(bytes([0x90, n, v]), t) for n, v, t in ((60, 100, .05), (64, 90, .3), (67, 80, .55), (36, 110, .7), (38, 100, .9), (42, 90, 1.0))] + \
        [(bytes([0x80, n, 0]), t) for n, t in ((60, .5), (64, .75), (67, 1.1), (36, .8), (38, 1.0), (42, 1.1))]
NOTES.sort(key=lambda e: e[1])
began = time.time()
def play(path, moved):
    p = load_plugin(path)
    for name, value in moved.items():
        p.parameters[name].raw_value = value
    return p.process(NOTES, SECS, SR, num_channels=2, buffer_size=512, reset=False)
db = lambda x: 20 * np.log10(max(float(np.abs(x).max()), 1e-20))
def apart(moved):
    a, b = play(A, moved), play(B, moved)
    return db(a - b), db(a)
a, b = load_plugin(A), load_plugin(B)
old, new = a.parameters, b.parameters
rest = {n: p.raw_value for n, p in old.items()}
print(len(old), 'controls before,', len(new), 'now; gone:', [n for n in old if n not in new][:9])
print('new:', [n for n in new if n not in old])
print('other rest:', [n for n in old if n in new and abs(new[n].raw_value - rest[n]) > 1e-6])
print('as it comes', apart({}), 'again', db(play(A, {}) - play(A, {})), flush=True)
names = [n for n in old if n in new]
print('names:', names)
# Each control alone, at three places.
odd = {}
for n in names:
    for v in (0.0, 0.5, 1.0):
        d, loud = apart({n: v})
        if d > -100:
            again = db(play(A, {n: v}) - play(A, {n: v}))
            odd[(n, v)] = (round(d), round(loud), round(again))
    if time.time() - began > 900: print('stopped at', n); break
print('alone, apart by more than -100 dB (apart, loud, the old one against itself):', odd, flush=True)
# Many at once, a little, as the catalog's test does; and then as few of them as still make the difference.
rnd = random.Random(1)
for go in range(12):
    if time.time() - began > 1800: break
    moved = {n: min(1, max(0, rest[n] + rnd.choice((-1, 1)) * rnd.uniform(.02, .3))) for n in names}
    d, loud = apart(moved)
    again = db(play(A, moved) - play(A, moved))
    print('set', go, 'apart', round(d), 'loud', round(loud), 'again', round(again), flush=True)
    if d <= -100 or again > -100: continue
    keep = list(moved); size = len(keep) // 2
    while size and time.time() - began < 1800:
        i = 0
        while i < len(keep):
            fewer = keep[:i] + keep[i + size:]
            if fewer and apart({n: moved[n] for n in fewer})[0] > -100: keep = fewer
            else: i += size
        size //= 2
    print('  enough:', {n: round(moved[n], 3) for n in keep}, apart({n: moved[n] for n in keep}), flush=True)
