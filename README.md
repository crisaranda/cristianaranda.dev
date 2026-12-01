# cristianaranda.dev

This is the code of my personal site, where I write about building cloud infrastructure on AWS.
It is built with Hugo, with no theme and no JavaScript framework.

I built this site with an AI assistant. It wrote most of the templates and styles, and I directed and reviewed the work. The articles, the decisions and the infrastructure are mine.

## Where things are

| I want to change… | Open… |
|---|---|
| The big headline and intro of the home page | `content/_index.md`, under the second `+++` |
| The terminal block and the four items on the home page | `content/_index.md`, `terminal` and `[[franja]]` |
| My story on the About page | `content/about.md`, under the second `+++` |
| My work history, education or photo | `content/about.md`, `[[trayectoria]]`, `[[estudios]]` and `foto` |
| The image shown when a link is shared | `static/og-image.png`, 1200 by 630. Its source is `assets/og-image.svg`. If the home headline changes, the image has to be made again |
| Keep a page out of search engines | `noindex = true` in its front matter. Empty sections and the 404 page are kept out by themselves |
| The card "At a glance" on About (role, place, languages, focus) | `hugo.toml`, `rol`, `lugar`, `zona`, `idiomas` and `enfoque` |
| An article | `content/writing/<name-of-the-article>/index.md` |
| The intro of the Writing page | `content/writing/_index.md` |
| The list of topics | `data/topics.toml` |
| A project, its stages, method and documents | `content/projects/<name>.md`, for example `content/projects/ohtli.md` |
| The intro of the Projects page | `content/projects/_index.md` |
| The menu | `hugo.toml`, the `[[menus.main]]` blocks |
| The footer text and my links | `hugo.toml`, `pie`, `lema`, `sistemas`, `github`, `linkedin` and `youtube` |
| The status bar at the top | `hugo.toml`, `estado`, `lugar`, `zona`, `sistemas` and `relojZona` |
| The description search engines show | `hugo.toml`, `description`. An article or project uses its own `description` |
| The texts of the email box | `i18n/en.toml`, the keys that start with `suscribir_` |
| The Buttondown username of the email box | `hugo.toml`, `buttondown` |
| Any small label on the site (buttons, section titles, "min read") | `i18n/en.toml` |
| Colours and fonts | `assets/css/theme.css`, the variables at the top. The font files and their licenses are in `static/fonts/`, served from this site |
| The logo in the header | `layouts/_partials/sprite.html`, the symbol `logo` |
| The favicon | `static/favicon.svg`, `static/favicon.ico` and `static/apple-touch-icon.png` |
| The icons | `layouts/_partials/sprite.html` |
| The look of a page type | The template in `layouts/`, see the list at the end |
| The look of code blocks, tables, diagrams and callouts | `assets/css/articulo.css` and the files in `layouts/_markup/` and `layouts/_shortcodes/` |
| Any other spacing, card or colour on a page | `assets/css/theme.css`, which has one commented block per part of the site |

## Write an article

```bash
hugo new content writing/name-of-the-article
```

This creates the folder `content/writing/name-of-the-article/` with an `index.md` inside. The folder name becomes the address, `/writing/name-of-the-article/`. The article starts as a draft.

The fields at the top of `index.md` do this.

- `title` is the title of the article.
- `date` is the date it shows. Articles are listed newest first.
- `draft = true` keeps it off the published site. Change it to `false` to publish.
- `description` is one line under the title, on the lists and for search engines.
- `topics` is one topic, written as its `id` in `data/topics.toml`, for example `['networking']`.
- `repo` is an optional link to the code or design note. It shows as a button at the end.
- `project` is the file name of a project without `.md`, for example `'ohtli'`. The article then shows on that project.
- `stage` is optional. The number of a stage, for example `1`, lists the article under that stage on the project page.
- `video` is optional and not in the starting file. A YouTube video id shows the video at the top of the article.

To add an image, put the file in the same folder as `index.md` and write this in the text.

```markdown
![What the image shows](diagram.png)
```

A code block with a header is a fenced block with a language. `file` and `caption` are optional. With the language `console`, the Copy button copies only the lines that start with `$ `. With `output`, the block looks quieter.

````markdown
```hcl {file="main.tf" caption="A short note under the code"}
resource "aws_s3_bucket" "logs" {}
```
````

A diagram is a fenced block with the language `mermaid`. Add `wide=true` for a big one that should scroll sideways.

````markdown
```mermaid {caption="What the diagram shows"}
flowchart LR
  A[Sign-in] --> B[Alert]
```
````

A callout uses `aviso`. `tipo` is `note`, `tip`, `warn` or `danger`. `titulo` is optional.

```markdown
{{< aviso tipo="warn" titulo="Watch out" >}}
The text of the callout.
{{< /aviso >}}
```

A "predict before you read" block uses `predice`. The reader sees the question and opens the answer.

```markdown
{{< predice pregunta="Why did the alert not arrive?" >}}
The answer.
{{< /predice >}}
```

Tables are plain Markdown tables. Headings `##` and `###` build the "On this page" index when there are more than two.

To see drafts on my computer, run `hugo server --buildDrafts`. To publish, change `draft = true` to `draft = false`.

## Add a project

```bash
hugo new content projects/name-of-the-project.md
```

It starts as a draft. The file explains each field in its comments. The main ones are `description` (one line for the card), `estado` (`next` shows as In progress, `done` or `planned`), `chips` and the start `date`. Everything else is optional, and each block of the project page shows only when its data is there.

- `porque` is one or two sentences on why the project exists. It shows on the card.
- `repo` is the link to the public code. While it is empty, `codigo_pronto` can say when the code opens.
- `[real]` has `inventado` and `real`, what is made up and what is real.
- `[[metodo]]` is how I run each stage, as numbered steps.
- `[[etapas]]` are the stages, numbered from 01. `nota_etapas` is one line above them.
- `[[etapas.documentos]]` inside a stage lists its documents in the code repository, with `titulo` and `ruta`. They link to GitHub only when `repo` is set.
- `[[deja]]` is what each stage leaves behind, with the folder in the repository in `carpeta`.

The home page shows the newest three projects. The project marked `next` also shows on About.

## Close a stage

1. In the project file, change the stage's `estado` from `'next'` to `'done'` and add `cierre` with the date, for example `cierre = 2027-01-15`.
2. Change the next stage from `'planned'` to `'next'`.
3. Add the stage's documents with `[[etapas.documentos]]` if there are new ones.
4. Update the terminal block in `content/_index.md` so it says which stage I am on.

## Run it on my computer

Install Hugo, version 0.170 or newer. Then, from this folder, run this.

```bash
hugo server --buildDrafts
```

Open `http://localhost:1313`. The page reloads by itself when I save a file. Stop it with Ctrl+C.

To build the site once without a server, run `hugo`. The result goes to `public/`, which is not saved in the repository.

## Before the site goes live

- [x] Delete the sample article, the folder `content/writing/sample-how-an-article-looks/`.
- [x] Set `muestra = false` in `hugo.toml`. While any page or the site has `muestra = true`, a production build stops with an error on purpose, so a sample is never published by mistake.
- [ ] Set `repo` in `content/projects/ohtli.md` when the code repository is public.
- [ ] Check that the terminal block in `content/_index.md` says the right stage.

## How the folders are organised

- `archetypes/` holds the starting files for `hugo new`. `writing/index.md` is a new article and `projects.md` a new project.
- `assets/css/` holds the styles. `theme.css` is the whole site and `articulo.css` the inside of an article.
- `assets/js/sitio.js` is the only script of my own. It switches light and dark, runs the clock and the TTFB in the status bar, copies code and marks the index while reading.
- `content/` holds every text of the site, one file or folder per page.
- `data/topics.toml` is the list of topics.
- `i18n/en.toml` holds every small label.
- `static/` holds files copied as they are: the favicons, the fonts and the image for link previews.
- `layouts/` holds the templates, described below.
- `hugo.toml` holds the site settings.

The templates in `layouts/` have Spanish names. This is what each one is.

- `baseof.html` is the frame of every page. It also holds the sample lock and loads the diagram script only on pages with a diagram.
- `home.html` is the home page.
- `about.html` is the About page.
- `page.html` is an article.
- `writing/section.html` is the Writing page with all the articles.
- `projects/section.html` is the Projects page and `projects/page.html` the page of one project.
- `taxonomy.html` is the list of topics at `/topics/` and `term.html` the page of one topic.
- `subscribe.html` is the `/subscribe/` page.
- `section.html` is a fallback for any new section without its own template.
- `404.html` is the page for an address that does not exist.
- `home.rss.xml` is the RSS feed, with only the articles.
- `robots.txt` and `sitemap.xml` are what search engines read. The sitemap leaves out the pages that `noindex.html` leaves out.
- `_markup/` changes how Markdown renders. `render-codeblock.html` is a code block, `render-codeblock-mermaid.html` a diagram and `render-table.html` a table.
- `_shortcodes/aviso.html` is a callout and `_shortcodes/predice.html` the "predict before you read" block.

The pieces in `layouts/_partials/` are these.

- `head.html` is the head of the page, with the title, description, icons, fonts and styles, and the data for search engines and link previews.
- `noindex.html` decides which pages search engines must not list.
- `estado.html` is the status bar at the top.
- `nav.html` is the header with the logo, the menu and the theme button.
- `sprite.html` holds the logo and all the icons.
- `footer.html` is the footer.
- `suscribir.html` is the email box.
- `entradas.html` is a list of articles.
- `proyectos.html` is a project row, on the home page, on Projects and on About.
- `filtros.html` is the row of topic buttons on Writing and on each topic page.
- `temas.html` is the grid of topic cards.
- `indice.html` is the "On this page" index of an article.
- `vacio.html` is the empty state, shown when a list has nothing yet.
