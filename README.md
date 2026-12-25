# Gambit Chess

**Play it live: [vinayak.stream/Gambit](https://www.vinayak.stream/Gambit/)**

A chess game in the browser: play against Stockfish at adjustable difficulty, or local 1v1 on the same device. Themes, move history with review, undo, hints, board flip, and PGN export. No account, no build step.

## Host it yourself


Upload the extracted folder to a static host such as Netlify. The publish directory is the folder containing index.html. There is no build step. Keep the worker and WASM filenames together, serve .wasm as application/wasm, and allow same-origin workers and WebAssembly.

For local play, open a terminal in this folder and run `python -m http.server 8000` (Windows can use `py -m http.server 8000`). Visit http://localhost:8000. Opening index.html by double click will block JavaScript modules or workers in most browsers. The game requires no internet connection when served locally.

Click or drag pieces. Use New game to choose a clock and side. Local 1v1 shares a device. Settings can rotate the board between turns. F flips the board. Left and right arrows review moves. Return to Latest to resume. Undo removes the last turn against Stockfish or one half-move in local play. The download icon exports the full game in PGN.

The clock begins after the first move and runs during review. This is casual play. Repetition and the fifty-move rule trigger automatic draws. A timeout awards the game to the other side. The current game and preferences are stored in this browser. Export before starting a new game.

## Files

- game.js handles input, clocks, saved state and the Stockfish UCI worker. Difficulty presets vary skill, depth and thinking time. They are not Elo ratings.
- art.js contains ten illustrated worlds with matching SVG pieces and procedurally drawn squares. The palette button opens the theme gallery and a guide to the current pieces.
- index.html and style.css define layout and styling.
- chess.js 1.4.0 handles rules and notation. Icons are from Lucide and the font is Manrope.
- Stockfish.js 17.1.0 Lite single-threaded is bundled unmodified under GPLv3. Corresponding source and build instructions are at https://github.com/nmrugg/stockfish.js/tree/602fd7e1a571a2be71f242942db90483731f2a1f . Keep the license notices and source information when redistributing.
- Third-party licenses are in licenses/.
