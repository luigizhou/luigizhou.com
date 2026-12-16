# luigizhou.com

Personal website and technical writing: https://www.luigizhou.com

Built with [Hugo](https://gohugo.io/) (extended, 0.146.0 on Netlify) using standalone custom layouts in `layouts/` — no theme dependency. Styling lives in `static/css/site.css`; the only JavaScript is the persisted dark-mode toggle in `static/js/site.js`.

## Develop

```bash
hugo server
```

## Build

```bash
hugo --gc --minify
```

Posts live in `content/posts/`; the homepage sections (writing, work, leadership, about) are composed in `layouts/index.html`.
