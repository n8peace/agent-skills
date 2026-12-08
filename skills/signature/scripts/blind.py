#!/usr/bin/env python3
"""Build blind-test sets: our screenshot among 3 references, unlabeled and shuffled.

Usage: blind.py OUT_DIR OURS.jpg REF1.jpg REF2.jpg REF3.jpg [--sets 3] [--seed 7]
Writes OUT_DIR/set1/A.jpg..D.jpg (and set2, set3 with different orders) and OUT_DIR/key.json.
Give a critic one set folder only. Never give it key.json or this folder's parent path names.
All four images are re-encoded to the same size and quality so file details give nothing away.
"""
import sys, json, random, argparse, subprocess, os

ap = argparse.ArgumentParser()
ap.add_argument('out'); ap.add_argument('ours'); ap.add_argument('refs', nargs=3)
ap.add_argument('--sets', type=int, default=3); ap.add_argument('--seed', type=int, default=7)
a = ap.parse_args()
rng = random.Random(a.seed)
key = {}
for n in range(1, a.sets + 1):
    items = [('ours', a.ours)] + [(os.path.basename(r), r) for r in a.refs]
    rng.shuffle(items)
    d = os.path.join(a.out, f'set{n}'); os.makedirs(d, exist_ok=True)
    key[f'set{n}'] = {}
    for letter, (who, src) in zip('ABCD', items):
        subprocess.run(['magick', src, '-resize', '1440x900!', '-strip', '-quality', '82', os.path.join(d, f'{letter}.jpg')], check=True)
        key[f'set{n}'][letter] = who
json.dump(key, open(os.path.join(a.out, 'key.json'), 'w'), indent=1)
print(json.dumps({k: [l for l, w in v.items() if w == 'ours'][0] for k, v in key.items()}))
