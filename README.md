# gratisgis.org

The website for [GratisGIS](https://github.com/palavido-dev/gratis-gis), a self-hosted, open source GIS portal. The live demo runs at [demo.gratisgis.org](https://demo.gratisgis.org).

This is a static [Astro](https://astro.build) site. It loads no third-party scripts, fonts or analytics.

## Develop

Requires Node 24 and pnpm 9.

```sh
pnpm install
pnpm dev      # local server with reload
pnpm check    # type check
pnpm build    # static output in dist/
pnpm sync:releases  # refresh src/data/releases.json from GitHub
pnpm sync:help      # refresh help/ from the main repository
pnpm sync:videos    # refresh video thumbnails from YouTube
```

## Release facts

The current version and the 1.0 date on the home page come from the [GitHub releases](https://github.com/palavido-dev/gratis-gis/releases) of the main repository, read at build time (`src/lib/releases.ts`). `GITHUB_TOKEN` is used when set. If the API cannot be reached, the build logs a warning and uses the committed snapshot in `src/data/releases.json`. Run `pnpm sync:releases` and commit the result to refresh it.

## Help pages

`/help/` is built from the help docs in the main repository (`apps/portal-web/content/help`), the same files every portal shows under Help. Edit the help there, not here. `pnpm sync:help` copies the docs into `help/content`, the screenshots into `public/help` and the Markdown renderer into `src/lib/help/markdown.ts`, and records the source commit in `help/source.json`. Set `HELP_SOURCE=../gratis-gis` to copy from a local checkout, or `HELP_REF` for a tag or branch.

Pushes to `main` and the scheduled build refresh the copy before building, so help changes in the main repository reach the site within 6 hours. Pull requests build the committed copy. Commit a fresh copy now and then so the fallback stays close.

Portals name these pages as the canonical copy of their help, and the demo keeps its own copy out of search.

## Videos

The home page shows the newest three videos from `src/data/videos.json`, newest first. To add an episode, add one entry to the top of the JSON file (`id` is the part after `youtu.be/`) and run `pnpm sync:videos`, which saves YouTube's current thumbnail for every listed video into `src/assets/videos/<id>.jpg`. Run it again after swapping a thumbnail on YouTube, then commit the result. Nothing from YouTube loads for a visitor until they click play, and the player is the privacy-enhanced youtube-nocookie one. Repeat the same steps in the gratisgis.com source.

## Deploy

`.github/workflows/site.yml` builds every pull request. A push to `main`, a manual run and a scheduled run every 6 hours build and deploy to GitHub Pages once the repository variable `SITE_DEPLOY` is `true`. The first-time setup and the move of the demo to `demo.gratisgis.org` are in [docs/cutover.md](docs/cutover.md).

## Screenshots

`src/assets/shots/` holds screenshots of public views on the demo, taken without signing in. Retake them when the UI changes.

## License

AGPL-3.0-or-later, the same as GratisGIS.
