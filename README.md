# Artist Archive Site

Minimal archival portfolio with:
- index-style landing grid
- dedicated project pages
- separate Bio/CV page

## Files

- `index.html` - landing archive index
- `project.html` - project detail template
- `about.html` - Bio/CV page
- `projects-data.js` - all project data (cards + detail media)
- `app.js` - landing grid rendering
- `project.js` - project detail rendering
- `styles.css` - shared visual system

## Edit Projects

Update objects in `projects-data.js`.

Each project supports:
- `thumbnail` for the landing card
- `summary` for project description
- `media` array with:
  - image: `{ type: "image", src, caption }`
  - video: `{ type: "video", src, poster, caption }`

## Run Locally

Open `index.html` in a browser, or serve locally:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).
