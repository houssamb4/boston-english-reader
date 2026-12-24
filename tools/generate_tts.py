#!/usr/bin/env python3
"""Generate high-quality neural TTS audio for the lesson dialogues.

Uses Microsoft Edge's neural voices (via edge-tts) - the same engine as Azure
Neural TTS - so every dialogue line is a real, natural-sounding MP3.

Run:  .ttsvenv2/Scripts/python.exe tools/generate_tts.py
Output: audio/dialogue/<id>.mp3  (one file per dialogue, lines concatenated)
        audio/dialogue/<id>.json (timing/line metadata for the player)
"""
import asyncio
import json
import os
import re
import sys

try:
    import edge_tts
except ImportError:
    sys.exit("edge-tts is not installed. Run: pip install edge-tts")

# --- Voice cast: best conversational neural voices -------------------------
# Customer = warm, expressive female; Waiter = warm, confident male.
VOICES = {
    "customer": "en-US-AvaNeural",     # Expressive, Caring, Friendly
    "waiter": "en-US-AndrewNeural",    # Warm, Confident, Authentic
    "narrator": "en-US-EmmaNeural",    # Cheerful, Clear, Conversational
}
RATE = "-4%"   # slightly slower for learners
PITCH = "+0Hz"

# --- Dialogue definitions --------------------------------------------------
# Each dialogue: id -> list of (speaker, text)
DIALOGUES = {
    "slide7-wrong-order": [
        ("customer", "Excuse me. I think there's a mistake with my order."),
        ("waiter", "I'm sorry about that. What seems to be the problem?"),
        ("customer", "I ordered the chicken sandwich, but this looks like beef."),
        ("waiter", "Let me check your order. You're right. That is beef. I apologize."),
        ("customer", "It's okay. Can I please get the chicken sandwich instead?"),
        ("waiter", "Of course. I'll take this back and bring the correct one right away."),
        ("customer", "Also, could I get some extra napkins, please?"),
        ("waiter", "Sure. I'll bring napkins with your sandwich."),
        ("customer", "Is the chicken sandwich spicy?"),
        ("waiter", "No, it's not spicy. It's made with a mild sauce."),
        ("customer", "That sounds good. I'm looking forward to it."),
    ],
    "slide8-undercooked-steak": [
        ("customer", "Excuse me, I ordered my steak medium, but it's almost rare."),
        ("waiter", "I apologize for that. Would you like me to have it cooked a bit more?"),
        ("customer", "Yes, I would appreciate that. Thank you."),
        ("waiter", "No problem. I'll take it back to the kitchen right away."),
        ("customer", "Thanks. While you're at it, could you also bring me some fresh fries?"),
        ("waiter", "Certainly, I'll have everything sorted for you as quickly as possible."),
    ],
    "slide3-order-problem": [
        ("customer", "Excuse me, I have a problem with my order."),
        ("waiter", "I'm sorry about that. What's wrong?"),
        ("customer", "This isn't what I ordered. I asked for the chicken salad."),
        ("waiter", "I'm very sorry. Let me bring you the right dish."),
        ("customer", "Thank you. I appreciate it."),
    ],
}

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "audio", "dialogue")


async def synth_line(text, voice, path):
    last_err = None
    for attempt in range(5):
        try:
            communicate = edge_tts.Communicate(text, voice, rate=RATE, pitch=PITCH)
            await communicate.save(path)
            if os.path.getsize(path) > 0:
                return
        except Exception as e:  # noqa: BLE001
            last_err = e
        await asyncio.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Failed to synthesize after retries: {last_err}")


async def build_dialogue(did, lines):
    os.makedirs(OUT_DIR, exist_ok=True)
    parts = []
    meta = []
    for i, (speaker, text) in enumerate(lines):
        voice = VOICES.get(speaker, VOICES["narrator"])
        part = os.path.join(OUT_DIR, f"_{did}_{i:02d}.mp3")
        await synth_line(text, voice, part)
        parts.append(part)
        meta.append({"speaker": speaker, "text": text, "file": os.path.basename(part)})
        print(f"  [{i+1}/{len(lines)}] {speaker}: {text[:50]}...")
        await asyncio.sleep(0.4)

    # Concatenate MP3 parts into one file (MP3 frames concatenate cleanly).
    out_mp3 = os.path.join(OUT_DIR, f"{did}.mp3")
    with open(out_mp3, "wb") as out:
        for p in parts:
            with open(p, "rb") as f:
                out.write(f.read())
    for p in parts:
        os.remove(p)

    with open(os.path.join(OUT_DIR, f"{did}.json"), "w", encoding="utf-8") as f:
        json.dump({"id": did, "lines": meta}, f, ensure_ascii=False, indent=2)

    size = os.path.getsize(out_mp3)
    print(f"  -> {out_mp3} ({size} bytes)")


async def main():
    for did, lines in DIALOGUES.items():
        print(f"Generating {did} ({len(lines)} lines)...")
        await build_dialogue(did, lines)
    print("Done.")


if __name__ == "__main__":
    asyncio.run(main())
