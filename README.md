# Word Radar

Firefox desktop extension that highlights and lists every occurrence of a word on the page.

## Usage
- Press `Ctrl+Shift+F` to open the search panel.
- Type a word (case-insensitive and accent-insensitive).
- Click a match or press `Enter` / `Shift+Enter` to jump between occurrences.
- Press `Esc` to close the panel and remove all highlights.

## Development
```sh
npm install
npm test
npm run build
npm run package
```

## Installing in Firefox
- **Temporary add-on (any Firefox):** Open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…**, and select `dist/manifest.json` or `web-ext-artifacts/word-radar-0.1.0.xpi`.
- **Install from `.xpi` (Firefox Developer Edition / Nightly / ESR with `xpinstall.signatures.required` set to `false`):** Open `about:addons`, click the gear icon → **Install Add-on From File…**, and select `web-ext-artifacts/word-radar-0.1.0.xpi`.
- **Site permissions (Manifest V3):** Firefox lets you control site access in `about:addons` → Word Radar → **Permissions**.
