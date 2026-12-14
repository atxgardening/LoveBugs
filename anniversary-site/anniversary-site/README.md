# Our Anniversary Scrapbook 💌

A handmade-card-turns-scrapbook website. No frameworks, no build step, no paid
services: just HTML, CSS and JavaScript, ready for GitHub Pages.

## What's in the folder

```
anniversary-site/
├── index.html        the page skeleton (you can leave this alone)
├── css/
│   ├── style.css     all the paper, tape, polaroid and animation styling
│   └── textures.css  paper textures (tiny built-in SVG filters, no files to load)
├── js/
│   ├── config.js     ✏️ EDIT THIS: names, date, photos, letter, notes, secrets
│   └── script.js     the card opening, page turning, envelopes, music (no edits needed)
├── images/           placeholder photos: replace with your own
└── audio/            (create this folder if you want music)
```

## 1. Make it yours (10 minutes)

Open **`js/config.js`** in any text editor (Notepad, TextEdit, VS Code). Every
section has a comment telling you what to change:

| Want to change…                | Look for…                          |
|--------------------------------|------------------------------------|
| Your names                     | `yourName`, `partnerName`          |
| Anniversary date + day counter | `anniversaryDate` ("YYYY-MM-DD")   |
| Words on the opening card      | `card: { ... }`                    |
| Welcome text, intro            | `home: { ... }`                    |
| Photos + captions + stories    | `memories: { photos: [ ... ] }`    |
| The letter                     | `letter: { ... }`                  |
| Little notes                   | `loves: { notes: [ ... ] }`        |
| Envelopes and secret messages  | `surprises: { envelopes: [ ... ] }`|
| Hidden flower surprise         | `hidden: { ... }`                  |
| Final page message             | `final: { lines: [ ... ] }`        |
| Background music               | `music: { file: "audio/..." }`     |

Golden rules: keep the `"quotes"` and the commas. If your text contains a
double quote, write it as `\"`.

**Preview on your computer:** just double-click `index.html`. While editing, add
`?skip` to the address (`index.html?skip`) to jump past the opening card.

## 2. Add your own photos

1. Put your pictures in the `images/` folder.
2. **Make them small first**, so the site loads fast on phones: about
   **1000 pixels wide** and under **~250 KB** each is plenty. Free tools:
   [squoosh.app](https://squoosh.app) (choose JPEG, quality ~70) or
   [tinypng.com](https://tinypng.com).
3. In `config.js`, change each `src` to your file name, e.g. `"images/paris.jpg"`.
   Avoid spaces in file names (`our-trip.jpg`, not `our trip.jpg`).
4. Add more photos by copying a whole `{ ... },` block. Remove ones you don't need.

Square-ish photos look best (they're cropped to fit the Polaroid frame). If a
file name is wrong, a placeholder shows instead so nothing breaks.

## 3. Add music (optional)

1. Create a folder named `audio` and drop an `.mp3` in it (keep it under a few MB).
2. In `config.js`: `file: "audio/our-song.mp3"`.

A little spinning record appears in the top-left corner to play/pause. Phones
only allow sound after a tap, so it starts when the card is opened.
Only use music you're allowed to share publicly. Remember that a public GitHub
Pages site can be found by anyone who has the link.

## 4. Publish with GitHub Pages (free)

1. Sign in at [github.com](https://github.com) and click **New repository**.
   Name it something like `our-anniversary`. Choose **Public** (free GitHub
   Pages needs public on a free account) and click **Create repository**.
2. Click **uploading an existing file**, then drag in **everything inside** the
   `anniversary-site` folder (so `index.html` sits at the top level of the repo,
   with the `css`, `js` and `images` folders beside it). Click **Commit changes**.
3. Go to **Settings → Pages**. Under **Build and deployment**, set **Source** to
   **Deploy from a branch**, pick **main** and **/ (root)**, then **Save**.
4. Wait about a minute and refresh the page. Your link appears at the top:
   `https://YOUR-USERNAME.github.io/our-anniversary/`

To update later: edit a file on GitHub (pencil icon) or upload the new version
and commit. The site refreshes in a minute or two.

**Privacy tip:** the repository is public and so is the site. Anyone with the
link can see it, so avoid putting full addresses, phone numbers or anything
you wouldn't want shared. You can give the repository a non-obvious name.

## Troubleshooting

- **Blank page / "config.js is missing or has a typo"**: you probably deleted a
  quote or comma in `config.js`. Undo the last change you made there.
- **Photos missing after publishing**: file names are case-sensitive online
  (`Photo.JPG` ≠ `photo.jpg`). Make sure the name in `config.js` matches exactly.
- **Handwriting fonts look plain**: they load from Google Fonts, so you need to be online.
- **Changes not showing**: hard-refresh (Ctrl/Cmd + Shift + R) or wait a minute for GitHub Pages.

## How to use it (for the person receiving it)

Tap the card to open it. Turn pages with the side tabs, the "turn the page"
link, or the ← → arrow keys. Tap photos to read their stories, tap envelopes to
open them, tap anywhere on the pages for little hearts, and look closely for the
hidden flower. 💕
