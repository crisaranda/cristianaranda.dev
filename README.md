# cristianaranda.dev

The code of my personal site, [cristianaranda.dev](https://cristianaranda.dev), where I write about building cloud infrastructure on AWS.

I built this site with an AI assistant. It wrote most of the templates and styles, and I directed and reviewed the work. The articles, the decisions and the infrastructure are mine.

## How it is published

A push to `main` runs [one workflow](.github/workflows/hugo.yaml). It builds the site and publishes it to GitHub Pages.

- Hugo is pinned to one version, and its download is checked against a SHA-256 sum.
- Each action is pinned to a full commit, not to a tag.
- The workflow starts with no permissions. Each job asks only for what it needs.
- The build stops on purpose if any sample content is left.

## How it is built

- Hugo, with no theme and no JavaScript framework.
- There is one script file of my own, and a short inline script that sets the saved theme.
- Plain CSS, in two files.
- The fonts are served from the site, with their licenses next to them.
- A page loads nothing from other sites. There are two exceptions, and each one is turned on per page. A diagram loads Mermaid from a CDN, and a video loads the YouTube player.
- The styles and my script file carry an integrity hash.
- No analytics and no cookies. The site only remembers the light or dark theme, in the browser.
- New articles go out by RSS.

## Run it

Install Hugo, version 0.170 or newer. Then, from this folder, run this.

```bash
hugo server --buildDrafts
```

Open `http://localhost:1313`. The page reloads by itself when a file is saved.

To build the site once without a server, run `hugo`. The result goes to `public/`, which is not saved in the repository.

## Change it

Where each text lives, and how to write an article or add a project, is in [docs/editing.md](docs/editing.md).
