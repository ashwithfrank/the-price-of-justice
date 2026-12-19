# The Price of Justice — reading site

**Publish a chapter:** add `NN-title-slug.md` to `/chapters` (e.g. `06-the-man-in-the-photograph.md`), commit, push. The workflow rebuilds `chapters.json` and deploys.
- First heading in the file is the chapter title. Use `---` on its own line for scene breaks.
- Start a filename with `draft-` to keep it unpublished.
- Edit `site.json` for title, tagline, part labels (`"parts": {"6": "Part Two · ..."}`).

**One-time setup:** GitHub repo → Settings → Pages → Source: **GitHub Actions**.
**Local preview:** `node scripts/build-manifest.mjs && npx serve .`
