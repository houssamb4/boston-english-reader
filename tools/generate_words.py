#!/usr/bin/env python3
"""Generate neural TTS audio for the vocabulary words (New Vocabulary slides).

Uses Microsoft Edge's neural voices (via edge-tts) so each word/phrase is a
real, natural-sounding MP3.

Run:  .ttsvenv2/Scripts/python.exe tools/generate_words.py
Output: audio/<slug>.mp3  (one file per word/phrase)
"""
import asyncio
import os
import sys

try:
    import edge_tts
except ImportError:
    sys.exit("edge-tts is not installed. Run: pip install edge-tts")

VOICE = "en-US-AvaNeural"   # Expressive, Caring, Friendly
RATE = "-8%"                # a touch slower for learners
PITCH = "+0Hz"

# Slide 9 - New Vocabulary 2
WORDS = [
    "medium steak",
    "rare",
    "apologize",
    "appreciate",
    "kitchen",
    "fresh fries",
    "certainly",
    "sorted",
    "right away",
    "as quickly as possible",
]

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "audio")


def slug(text):
    return text.lower().replace(" ", "-")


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
    for w in WORDS:
        out = os.path.join(OUT_DIR, slug(w) + ".mp3")
        await synth(w, out)
        print(f"  -> {out} ({os.path.getsize(out)} bytes)")
        await asyncio.sleep(0.4)
    print("Done.")


if __name__ == "__main__":
    asyncio.run(main())
