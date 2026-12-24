# Boston English Center — A2 Advanced Unit 4: Common Complaints

An interactive, self-contained English lesson reader for **A2 Advanced Unit 4 — Common Complaints**.
Built as a single static page that works fully offline and on **GitHub Pages**.

## Features

- **Slide-based reader** with a sidebar of thumbnails and keyboard/button navigation.
- **Vocabulary audio** — each word has a pre-generated MP3 (Microsoft neural voice, `en-US-AriaNeural`), so pronunciation works on any device without relying on the browser's built-in speech engine.
- **"Play all words"** button to hear the full vocabulary list in sequence.
- **Dark mode** support.
- Fully **static** — no server, no API keys, no build step.

## Project structure

```
.
├── index.html            # The lesson page (markup + slide navigation + audio player)
├── assets/
│   ├── css/
│   │   ├── reader.css    # Base reader styles (downloaded from bostonenglishcenter.com)
│   │   └── styles.css    # Custom lesson styles (slide visibility, sidebar, etc.)
│   ├── fonts/            # Web fonts (Plus Jakarta Sans, Font Awesome)
│   └── img/              # Icons, flags, globe images
├── audio/                # Pre-generated vocabulary MP3s
└── README.md
```

## Running locally

Because the page loads local assets, serve it over HTTP (opening the file directly can
block some requests):

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
4. Choose the `main` branch and the `/ (root)` folder, then **Save**.
5. The site will be published at `https://<username>.github.io/<repo>/`.

All asset paths are relative, so the page works from any subpath.

## Regenerating the audio

The MP3s in `audio/` were generated with [`edge-tts`](https://github.com/rany2/edge-tts).
To regenerate or add words:

```powershell
python -m venv .ttsvenv
.\.ttsvenv\Scripts\python.exe -m pip install edge-tts
.\.ttsvenv\Scripts\python.exe -c "import asyncio, edge_tts; asyncio.run(edge_tts.Communicate('undercooked', 'en-US-AriaNeural', rate='-10%').save('audio/undercooked.mp3'))"
```

The filename must match the button's `data-say` attribute with spaces replaced by hyphens
(e.g. `data-say="free drink"` → `audio/free-drink.mp3`).
