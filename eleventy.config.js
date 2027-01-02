// Copyright (C) Opinsys Oy 2027

export default function (config) {
  config.addGlobalData('siteUrl', 'https://puu-os.landstrip.io');
  config.addPassthroughCopy('src/*.{css,svg,png,ico}');
  config.addPassthroughCopy('src/fonts');

  return { dir: { input: 'src', output: 'dist' } };
}
