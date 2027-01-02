# Puu OS website

[Eleventy](https://www.11ty.dev/) builds [puu-os.landstrip.io][site] from
`src/`. Edit the Nunjucks pages there and the shared layout in
`src/_includes/page.njk`. See [ARTWORK.md](ARTWORK.md) for asset licenses.

## Preview

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm start
```

Open <http://localhost:8080/>. To build without starting the server, run
`npm run build`. The output goes to `dist/` and is not committed.

## Publish

In **Settings → Pages**, select **GitHub Actions** as the source. Point the
DNS CNAME for `puu-os.landstrip.io` to `puu-os.github.io` and set
`puu-os.landstrip.io` as the custom domain in Pages.

The [Pages workflow](.github/workflows/publish-site.yml) builds and deploys
`dist/` on pushes to `main`. To redeploy manually, run **Publish Puu OS site**
from `main` in the Actions tab.

[site]: https://puu-os.landstrip.io/
