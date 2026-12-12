# Kristina Hildebrandt: a personal library of work & ideas

Vanilla HTML, CSS and JavaScript. No build step.

## Run locally
    python -m http.server
then open http://localhost:8000 (needed so the pages can load the JSON files).

## Where to edit
- Projects: `data/projects.json`, or `python tools/add_project.py add | delete <id> | list`
- Experience / Skills: `data/experience.json`, `data/skills.json`
- Email, GitHub, LinkedIn: top of `js/site.js` (GitHub and LinkedIn are `#` placeholders)
- Resume: replace `assets/resume.pdf` (feeds both the download button and the preview)
- Career Aspirations: `aspirations.html` is a placeholder page
- Book art: `assets/books/*.svg` (swap any file; same filename)

## Design notes
- Fonts (Google Fonts): Kapakana, Fraunces, DM Sans. Colors are in `:root` in `css/style.css`.
- The homepage is laid out in Figma coordinates (1440 x 1004) and scales with the window width.
- The shelf wood is CSS (the Figma wood textures were raster images not included in the SVG export).
- On screens under 820px wide the About Me open book switches to a flat page with the same text.
