# Portfolio of Guillermo Angarita

https://lguillermoangaritag.github.io/portfolio/ in English, `/es/` in Spanish.

SvelteKit builds plain HTML. The browser gets no framework. A few small things run there: `static/js/page.js`
(pulling, the wait, dark or light), one small file in `static/js/toys/` for each sheet that can be used, loaded when
its sheet is on top, and the answers in `static/answers/`, which load when somebody gets close to them.

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # the finished site, in build/
npm run check:build  # after a build: every link, picture and address
npm test -- --run    # texts in both languages, switches, numbers
npm run check && npm run lint
```

A push to `main` publishes the site with GitHub Actions.

## Change something

| What                                             | Where                                                 |
| ------------------------------------------------ | ----------------------------------------------------- |
| **Say that a new version is online**             | `src/content/data/online.yaml`: `next` or `online`    |
| Story, numbers and limits of an app              | `src/content/data/apps.yaml`, English and Spanish     |
| Career, skills, certificates, contact            | `src/content/data/portfolio-data.yaml` (`_es` fields) |
| Links, licenses, platforms, releases             | `src/content/data/canonical-projects.json`, see below |
| Texts of the page itself                         | `src/lib/text.ts`                                     |
| Colors, sizes, fonts                             | `src/site.css`                                        |
| A sheet that can be used                         | `src/lib/Toy.svelte`, `src/toys.css`, `static/js/toys/` |
| Which apps are in the pile and in before and now | `src/lib/Home.svelte`, at the top                     |

The CV page (`/cv/`), the answers and the search data are made from the same files, so nothing is written twice.
`static/CV.pdf` is a separate file with its old address.

`canonical-projects.json`, `generated-stories.json`, `src/content/projects/`, `src/content/games/` and
`static/projects/` are written by `scripts/sync-presence.mjs` of the company site. Do not edit them by hand.
A project that is new there gets a simple page at once, and a full one when it has an entry in `apps.yaml`.

## Pictures

`static/apps/<app>-<kind>.webp`. All are optional.

| Kind           | What                                                                   |
| -------------- | ---------------------------------------------------------------------- |
| `pic`, `pic-s` | The main picture, and the same at 640 px                               |
| `piece`        | A detail that lies on top of the main picture                          |
| `old`, `new`   | Before and now, on a computer                                          |
| `oldp`, `newp` | Before and now, on a phone (`newp` is also the main picture on phones) |

After a change of a sentence or a main picture, make the share pictures again with `scripts/share.mjs`.
`scripts/edges.mjs` draws the torn edges.

`static/toys/` has smaller copies of the art of Day Conductor and JETBREAK.

## Blog

A Markdown file in `src/content/blogs/` gets a page and a place in the feed when it says `publication: published`.
None does today.

## Licenses

The fonts are Bricolage Grotesque, SIL Open Font License (`static/fonts/OFL.txt`).
