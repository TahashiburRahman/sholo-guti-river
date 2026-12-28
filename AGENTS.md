# Agent guidance

## Project overview

Sholo Guti River Arena is a browser game implemented with plain HTML, CSS, and
JavaScript. `index.html` loads the game directly; there is no build step or
package manager.

## File map

- `index.html`: UI structure and script loading order.
- `css/style.css`: layout, colors, and responsive styling.
- `js/rules.js`: board graph and legal move/capture rules.
- `js/ai.js`: built-in AI and custom-AI worker runner.
- `js/art.js`, `js/water.js`, `js/sound.js`: visuals and audio.
- `js/game.js`: rendering, interaction, turns, and game state.

## Working conventions

- Keep the game dependency-free and compatible with current browsers.
- Preserve the script load order in `index.html`; scripts use shared globals.
- Keep board rules in `js/rules.js`, AI behavior in `js/ai.js`, and UI/game
  flow in `js/game.js`.
- Use semantic HTML and retain accessible labels and reduced-motion support.

## Validation

There is no automated test or build setup. For changes, inspect the affected
code and run the game by opening `index.html` in a browser. Verify gameplay
interactions and the browser console when relevant.

## Deployment

The GitHub Actions workflow in `.github/workflows/pages.yml` publishes the
repository root to GitHub Pages when changes are pushed to `main`.
