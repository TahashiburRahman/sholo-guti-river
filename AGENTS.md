# Agent guidance

## Project overview

Sholo Guti River Arena is a browser game implemented with plain HTML, CSS, and
JavaScript. `index.html` loads the game directly; there is no build step or
package manager.

## File map

- `index.html`: UI structure and script loading order.
- `css/style.css`: layout, colors, and responsive styling.
- `js/rules.js`: board graph and legal move/capture rules.
- `js/ai.js`: built-in AI.
- `js/art.js`: procedural textures for the board and pond wildlife.
- `js/water.js`: animated river shader.
- `js/sound.js`: sound effects and optional ambient music.
- `js/game.js`: rendering, side scenery, interaction, turns, and game state.

## Working conventions

- Keep the game dependency-free and compatible with current browsers.
- Preserve the script load order in `index.html`; scripts use shared globals.
- Keep board rules in `js/rules.js`, AI behavior in `js/ai.js`, and UI/game
  flow in `js/game.js`.
- Use semantic HTML and retain accessible labels and reduced-motion support.

## Validation

Run the board-rule regression tests with `node --test tests/rules.test.mjs`.
There is no build step. For UI or game-flow changes, open `index.html` in a
browser and verify gameplay interactions and the browser console.

## Deployment

GitHub Pages publishes the repository root from the `main` branch.
