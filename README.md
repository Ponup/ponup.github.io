# ponup.com

The Ponup website: a shelf of cartridges, one per project. Built with [Astro](https://astro.build).

```sh
npm install
npm run dev
```

## Add a cartridge

Create `src/content/cartridges/<repo-name>.md`. The file name must match the repository name on
[github.com/Ponup](https://github.com/Ponup), because the source link, stars and licence come from it.
Put label art in `src/assets/labels/`, or use `doodle` for a text label. All the fields are in `src/content.config.ts`.

Stars and dates are fetched from GitHub at build time; `src/data/github.json` is the fallback.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml`. In the repository settings, the Pages source must be **GitHub Actions**.
