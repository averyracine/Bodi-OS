"""Write an SRT from a V2 narration timeline (every spoken line, including ones also set as on-screen type).
Lines longer than ~42 characters are split into two caption rows at the nearest space to the middle."""
import json, os, sys
film, out = sys.argv[1], sys.argv[2]
tl = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'timeline', 'v2', f'{film}.timeline.json')))
def tc(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s_, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s_:02},{ms:03}'
def wrap(t):
    if len(t) <= 42: return t
    mid = len(t) // 2; i = min((i for i, c in enumerate(t) if c == ' '), key=lambda i: abs(i - mid))
    return t[:i] + '\n' + t[i + 1:]
with open(out, 'w') as f:
    for i, l in enumerate(tl['lines'], 1):
        f.write(f"{i}\n{tc(l['start'])} --> {tc(l['end'] + 0.25)}\n{wrap(l['text'])}\n\n")
print('srt', out, len(tl['lines']), 'cues')
