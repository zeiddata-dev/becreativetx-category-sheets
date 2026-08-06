# becreativetx — category sheets

A one-page, print-accurate category sheet that lives as a web page.
Same source renders to screen and to an 8.5 × 11 in PDF via the browser
print dialog. Four color themes, switchable live.

**Live:** `https://<user>.github.io/becreativetx-category-sheets/`

---

## Files

| File | What it holds |
|---|---|
| `index.html` | Structure, renderer, theme switcher, tumbler SVG |
| `data.js` | **All content and numbers.** Edit this to repoint the sheet. |
| `styles.css` | **All color and layout.** Theme tokens are at the top. |
| `assets/` | Logo lockups and monogram, pulled from becreativetx.com |

---

## Editing

**Change the numbers or the category.** Open `data.js`. Every string and
figure on the page is in there. Nothing else needs touching.

```js
hero: {
  figure:    "1,300",
  markCount: 1300,     // keep equal to figure — this draws the dot field
  ...
}
```

**Change the colors.** Open `styles.css`. Each theme is one block of tokens:

```css
[data-theme="press"] {
  --accent: #EC008C;
  --r1: #111111;   /* bar rank 1 — largest value */
  --r2: #00A0DF;
  --r3: #EC008C;
  --r4: #FFC20E;
  ...
}
```

**Add a theme.** Copy a token block, rename the selector, then add a
matching entry to `THEMES` at the bottom of `data.js`. The button appears
automatically.

**Change the default theme.** `<html lang="en" data-theme="press">` in
`index.html`. Note: the switcher writes to `localStorage`, so clear site
data if the old theme sticks.

---

## Printing

Print / Save PDF in the toolbar, or Cmd/Ctrl-P.

- Paper: Letter
- Margins: None
- Scale: 100%, **not** "Fit to page"
- Background graphics: **on** (Chrome hides them by default)

The sheet is a fixed 8.5 × 11 in box, so the PDF comes out at exact trim
with no bleed. For commercial print, add 0.125 in bleed in the prepress
step.

---

## Deploy to GitHub Pages

Requires the `gh` CLI, authenticated (`gh auth login`).

```bash
cd /path/to/becreativetx-category-sheets
git init
git add .
git commit -m "Initial category sheet"
gh repo create becreativetx-category-sheets --public --source=. --push
gh api -X POST repos/:owner/becreativetx-category-sheets/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Without the CLI: create the repo on github.com, then

```bash
cd /path/to/becreativetx-category-sheets
git init
git add .
git commit -m "Initial category sheet"
git branch -M main
git remote add origin https://github.com/<user>/becreativetx-category-sheets.git
git push -u origin main
```

Then **Settings → Pages → Source: Deploy from a branch → main → / (root)**.
First build takes about a minute.

---

## Making a second sheet

The whole point of the split. To add another category:

```bash
mkdir apparel
cp index.html styles.css apparel/
cp data.js apparel/
ln -s ../assets apparel/assets   # or copy the folder
```

Edit `apparel/data.js`, and it publishes at `/apparel/`. Same layout, same
themes, different study. Build an index page linking them once there are
three or more.

---

## Notes

- Fonts load from Google Fonts (Archivo, Inter). To go offline or
  self-host, drop the `.ttf` files in `assets/fonts/` and swap the
  `<link>` for an `@font-face` block.
- The dot field is generated, not an image. `markCount` in `data.js` is
  the literal number of rects drawn. Keep it honest.
- Data is from the 2026 Ad Impressions Study, Advertising Specialty
  Institute. Confirm current ASI distributor membership before publishing
  this anywhere client-facing — that membership is what licenses the use.
- Layout, charts, and the tumbler illustration are original.
