# Home Glass

A calm, minimal **new tab page** for Chromium browsers (Chrome, Edge, Brave…):

- Grouped shortcuts you can add, edit, delete and reorder by dragging (shortcuts and groups).
- Instant filter: move with the arrow keys, press `Enter` to open. On the page, typing anywhere or `Ctrl/⌘ + F` focuses it.
- A glass clock and today's date.
- Dark and light themes (the tab icon follows the theme).
- Backgrounds: solid colors, gradients, an image URL or your own photo.
- Built-in icons or each website's favicon (the best quality one available).
- Export and import your shortcuts and settings as a JSON file.
- Available in English, Spanish, Portuguese, French, German and Italian (follows the browser, or pick one in Settings).

Everything is stored locally in the browser: no servers, accounts or analytics. See the [privacy policy](https://francojoaquintb.github.io/home-glass/privacy/) ([source](docs/privacy.md)).

## Try it locally

1. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
2. Turn on **Developer mode**.
3. **Load unpacked** → select this folder.
4. Open a new tab.

After changing the code, press ↻ on the extension card.

> Data is stored per extension: loading it from another folder gives a different extension that starts empty. Use **Settings → Export** before and **Import** after.

## Project layout

| File | Purpose |
|---|---|
| `manifest.json` | MV3 manifest: overrides the new tab page. |
| `_locales/` | Extension name and description per language (shown by the browser and the store). |
| `index.html` | Markup and styles (themes are CSS variables under `[data-theme]`). |
| `i18n.js` | Interface texts for every language. |
| `app.js` | Shortcuts, filter, drag and drop, dialogs, themes, backgrounds, favicons, clock. |
| `theme.js` | Applies the saved theme before the first paint. |
| `icons/` | Extension icons (16, 32, 48 and 128 px). |
| `store/` | Store screenshots and promo images (not packaged). |
| `docs/` | Website and privacy policy, published with GitHub Pages (not packaged). |

### Adding a language

1. Copy the `en` block in `i18n.js`, change its key (e.g. `nl`) and translate the values. `{name}`-style placeholders must stay; `{ one, other }` entries are plurals.
2. Add `_locales/<code>/messages.json` with `appName` and `appDesc` (description ≤ 132 characters).

The language appears in **Settings → Language** automatically.

## Packaging

```sh
./scripts/package.sh   # creates dist/home-glass-vX.Y.Z.zip
```

Store listing texts and the publishing checklist are in [CHROMEWEBSTORE.md](CHROMEWEBSTORE.md).
