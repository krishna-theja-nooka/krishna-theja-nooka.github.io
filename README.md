# krishna-theja-nooka.github.io

Portfolio site. Plain HTML, CSS and JavaScript with no build step.

- `index.html`: all text, projects and experience
- `styles.css`: design (latest changes are in the `v5` block)
- `script.js`: filters, architecture map, and the demo player (`demos` list)
- `assets/demos/`: one video and a set of screenshots for each project

The demos were recorded from the project repositories with synthetic data.
Fonts: Space Grotesk and DM Sans (SIL Open Font License).

Preview: `python -m http.server 8000`, then open http://localhost:8000.

After changing `styles.css` or `script.js`, raise the `?v=` number in `index.html` so browsers fetch the new version.
