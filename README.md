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

[site]: https://puu-os.landstrip.io/
