# Neon Warp Arena — Typing Speed 3D + Quiz Challenge

A complete frontend-only browser game with two playable modes:
- **Typing Speed 3D:** animated canvas warp tunnel, random typing prompts, difficulty and duration controls, live net WPM/accuracy/CPS, and personal best.
- **Quiz Challenge:** category and difficulty selection, per-question countdown, instant answer feedback, streaks, explanations, final review, and saved best score.
- **Overview + Records:** player name, combined statistics, and recent game history.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

No build tools, server, API keys, frameworks, or dependencies are required. For the most consistent browser behavior, you can also run a local static server from this folder:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Project structure
```text
typing-speed-3d-quiz-arena/
├── index.html
├── README.md
├── css/
│   ├── base.css
│   ├── hud.css
│   ├── stage-3d.css
│   └── quiz.css
├── data/
│   ├── lines.js
│   └── questions.js
└── js/
    ├── storage.js
    ├── warp-3d.js
    ├── typing-engine.js
    ├── typing-app.js
    ├── quiz-app.js
    └── app.js
```

## Notes
- Records are stored in the browser's `localStorage` on the device/browser used to play.
- Clearing browser storage or using a different browser/device will not carry records over.
- This is a frontend-only project: it does not provide secure accounts, a shared leaderboard, or server-side exam supervision.
- To add quiz content, append objects to `data/questions.js` with `category`, `difficulty`, `topic`, `q`, `a`, `correct`, and `explain` fields.
