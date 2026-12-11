# Recording the narration yourself

The script comes as numbered lines. Record each line as its own short take. The film re-times itself to your reads, so you never have to hit a length.

## Setup (10 minutes)
- **Room:** a small room full of soft things. A closet of clothes is ideal; a bedroom with the door shut works. Avoid kitchens, bathrooms and empty offices, which echo.
- **Off:** AC, fans and fridge, and silence your notifications.
- **Mic:** an iPhone's built-in mic is fine with **Voice Memos** set to **Lossless** (Settings → Voice Memos → Audio Quality). A USB or lavalier mic is better if you have one.
- **Distance:** hold the phone about a hand-width (6–8 in) from your mouth, slightly off to the side so you don't blow air into it. Keep the same distance for every line.
- **Level test:** record one line, play it back on headphones and listen for hiss and echo.

## How to read
- **Talk to one doctor across a desk.** Don't announce; explain.
- **Pace:** a little slower than feels natural. Pause at every period.
- **Before each take,** say the line number ("Line 12"), wait one second, then read. Leave two seconds of silence at the end.
- **If you stumble,** pause and re-read the whole line. Keep going; I'll pick the best take.
- **Smile on the opening and the call-to-action lines.** You can hear it.
- **Numbers:** say them the way you would on a call ("sixty-five hundred dollars").

## Sending
- Send the files as they are (m4a or wav) in one folder or zip. Don't trim them and don't add effects.
- I run every take through `tools/voice_polish.py`:
  - noise reduction, plus a soft expander between phrases;
  - room-tone EQ, a presence lift and a de-esser;
  - two-stage leveling, and loudness set to the mix target.
- That makes it clean, even and warm without changing your pitch, so it still sounds like you.
