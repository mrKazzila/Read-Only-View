# Image contribution rules

Keep published assets under their existing names and paths:

- `documentation/`: screenshots shared by README and the documentation site.
- `community-images/`: six publication assets for the Obsidian Community listing.
- `sources/`: original screenshots, banners and legacy GIFs. Existing source URLs
  may have external consumers, so retain these files publicly.

Use Markdown image links in README and explicit Vue imports in site Markdown.
Embed only `documentation/` assets and supply descriptive alt text. Keep the
community publication set independent from documentation screenshots.

Preserve existing public URLs, image dimensions, metadata and original files.
For new screenshots, crop to the relevant application area, keep text legible,
and exclude personal notes and machine-specific information. Check all consumers
before replacing assets. Never remove originals without accounting for external
links. Run `npm run docs:build` after intentional image changes and check README
image paths separately.
