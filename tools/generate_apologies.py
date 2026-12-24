#!/usr/bin/env python3
"""Generate neural TTS audio for the "Apologies in a Restaurant" slide.

Uses Microsoft Edge's neural voices (via edge-tts) so each phrase is a real,
natural-sounding MP3.

Run:  .ttsvenv2/Scripts/python.exe tools/generate_apologies.py
Output: audio/apology/<slug>.mp3  (one file per phrase)
"""
import asyncio
import os
import re
import sys

try:
    import edge_tts
except ImportError:
    sys.exit("edge-tts is not installed. Run: pip install edge-tts")

VOICE = "en-US-AvaNeural"   # Expressive, Caring, Friendly
RATE = "-6%"                # a touch slower for learners
PITCH = "+0Hz"

PHRASES = [
    # 1. Apologizing
    "I'm very sorry about that.",
    "I'm very sorry for the inconvenience.",
    "I apologize for the mistake.",
    "That's our fault.",
    "I'm sorry we didn't meet your expectations.",
    "Please accept our apologies.",
    # 2. Accepting an apology
    "That's okay, thank you.",
    "That's okay.",
    "Thank you.",
    "I appreciate your apology.",
    "It's alright.",
    "No worries.",
    # 3. Refusing an apology
    "I'm still not satisfied with this.",
    "I'm still not happy with this.",
    "That's not acceptable.",
    "I don't think that's enough.",
    "I would like a better solution.",
    "I'm disappointed.",
]

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "audio", "apology")


def slug(text):
    s = text.lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


async def synth(text, path):
    last_err = None
    for attempt in range(5):
        try:
            communicate = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
            await communicate.save(path)
            if os.path.getsize(path) > 0:
                return
        except Exception as e:  # noqa: BLE001
            last_err = e
        await asyncio.sleep(1.5 * (attempt + 1))
    raise RuntimeError(f"Failed to synthesize '{text}' after retries: {last_err}")


async def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    for p in PHRASES:
        out = os.path.join(OUT_DIR, slug(p) + ".mp3")
        await synth(p, out)
        print(f"  -> {out} ({os.path.getsize(out)} bytes)")
        await asyncio.sleep(0.4)
    print("Done.")


if __name__ == "__main__":
    asyncio.run(main())
