# Choose Your Own Adventure — Interactive Web Version

This is a simple browser-based "Choose Your Own Adventure" app built with HTML, CSS and vanilla JavaScript.

## What's included
- `index.html` — main page
- `css/styles.css` — styling
- `js/app.js` — story data and navigation logic
- `README.md` — this file

## How to use
1. Unzip the project.
2. Open `index.html` in your browser (double-click or `File -> Open`).
   - The project is fully client-side and works without a server.
3. Click choices to navigate the story. Use **Back** to return, **Restart** to start over.

## Customize
- Edit `js/app.js` and modify the `STORY` object to add, remove or change pages.
- Each page has:
  - `title` — page title
  - `text` — HTML content
  - `choices` — array of objects `{ text, target }` where `target` is the id of the next page.

## Git / Assignment notes
This project is intended to be used as the interactive deliverable for the MTM6407 Week 01 assignment. You can add it to a GitHub repo and share with your team.

Enjoy!
