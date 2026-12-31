"""A trial, on this branch alone: settings saved by drip 1.3.0, opened in both versions, after equal and unequal waits."""
import random, sys, time
import numpy as np
from pedalboard import load_plugin
A, B = sys.argv[1:3]
SR = 48000
NOTES = sorted([(bytes([0x90, n, v]), t) for n, v, t in ((60, 100, .05), (64, 90, .3), (67, 80, .55), (36, 110, .7), (38, 100, .9), (42, 90, 1.0))] +
               [(bytes([0x80, n, 0]), t) for n, t in ((60, .5), (64, .75), (67, 1.1), (36, .8), (38, 1.0), (42, 1.1))], key=lambda e: e[1])
began = time.time()
db = lambda x: round(20 * np.log10(max(float(np.abs(x).max()), 1e-20)))
def heard(path, state, waits):
    p = load_plugin(path)
    if state is not None: p.raw_state = state
    for _ in range(waits): p.process([], .1, SR, num_channels=2, buffer_size=512, reset=False)
    return p.process(NOTES, 1.6, SR, num_channels=2, buffer_size=512, reset=False)
def moved(change):
    p = load_plugin(A); all = p.parameters
    for n, v in change(all).items(): all[n].raw_value = v
    p.process([], .1, SR, num_channels=2, buffer_size=512, reset=False)
    return p.raw_state
skip = ('midi_', 'pitch_bend', 'pedal', 'all_notes', 'program')
own = lambda all: [n for n in all if not n.startswith(skip)]
def little(all):  # as the catalog's test: a quarter of the way to the end that is further away
    return {n: r + ((0 if r > .5 else 1) - r) * .25 for n in own(all) for r in [all[n].raw_value]}
def by_chance(seed):
    rnd = random.Random(seed)
    return lambda all: {n: rnd.random() if rnd.random() < .5 else all[n].raw_value for n in own(all) if n not in ('volume', 'sound_level')}
def drums(seed):
    def change(all):
        rnd = random.Random(seed); names = own(all)
        got = {n: rnd.random() for n in names if 'mute' in n or 'solo' in n or 'kit' in n or 'pan' in n}
        got.update({n: 1.0 for n in names if n in ('drum_machine', 'drums', 'pattern_play', 'instrument')})
        return got
    return change
p = load_plugin(A); print('own controls:', [n for n in own(p.parameters)][145:], flush=True); del p
for name, change in [('little', little), *[(f'drums {i}', drums(i)) for i in range(4)], *[(f'chance {i}', by_chance(i)) for i in range(12)]]:
    if time.time() - began > 1500: print('stopped before', name); break
    s = moved(change)
    a1, b1 = heard(A, s, 1), heard(B, s, 1)
    a20, b20 = heard(A, s, 20), heard(B, s, 20)
    print(f'{name}: loud {db(a1)}; equal waits, old against new {db(a1 - b1)} and {db(a20 - b20)}; old after 1 against old after 20: {db(a1 - a20)}; old after 1 against new after 20: {db(a1 - b20)}; the old one again {db(a1 - heard(A, s, 1))}', flush=True)
