# ponup.com

The Ponup Games website. The home page features [HURRY HARD! Curling Simulator](https://www.curlingsimulator.com/);
everything else is listed on `/projects/`. Built with [Astro](https://astro.build).

```sh
npm install
npm run dev
```

## Add a project

Create `src/content/projects/<repo-name>.md`. The file name must match the repository name on
[github.com/Ponup](https://github.com/Ponup), because the source link, stars and licence come from it.
Put its picture in `src/assets/projects/`, or use `doodle` for a few lines of text. Set `pick` to show it on the home
page too. All the fields are in `src/content.config.ts`.

Stars and dates are fetched from GitHub at build time; `src/data/github.json` is the fallback.

## HURRY HARD! media

`public/hurry-hard/` and `src/assets/hurry-hard/` are copies from the game's own website. The trailer is played from
curlingsimulator.com, because it is large.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`. In the repository settings, the Pages source must be **GitHub Actions**.
