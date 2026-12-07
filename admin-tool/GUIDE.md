# Admin tool — how to use

Open `https://YOUR-SITE/admin-tool/` (not linked anywhere on the site, hidden from search engines).

## Connect (once per browser)
1. Repository: `your-username/your-repo`, branch `main`.
2. Token: GitHub > Settings > Developer settings > Fine-grained tokens > this repository only > **Contents: Read and write**.
3. Press **Connect and load the site**. Tick "Remember" only on your own device.

## Tabs
- **Upload designs**: pick the category first (Flyers, Campaign Flyers, Posters & Banners, Brand & Packaging), then choose images. Each can still be renamed or recategorized before publishing.
- **Recategorize designs**: filter by category, tick designs (or "Select all shown"), choose the new category, press **Move selected**. Titles and design type can also be edited per design.
- **Homepage slides**: every slide has a picture, a big word (Conceptualize, Design, Create, Deliver...) and a line under it (e.g. "Every idea starts as a spark"). Type over the word or line to change it. **+ Add a slide** (choose a picture, then type its word and line), **Remove slide**, or **Move up / Move down** to reorder. The progress bars and the "01 / 04" counter on the homepage follow the number of slides automatically: add a slide and a bar appears, remove one and a bar goes. At least one slide must stay, and every slide needs a big word.
- **Left panel pictures**: the soft, blurred pictures that rotate behind the words on the left side of the homepage (same system as the news site). **Add pictures** (any JPG/PNG/WebP, converted to a small WebP automatically), **Move up / Move down**, **Remove**, and set the **seconds between pictures**. They are stored in `assets/hero/` and listed in `hero.js`.
- **Our Work pictures**: the picture on each of the four panels.

Nothing goes live until you press **Publish to GitHub** (one commit, one deployment).

## Images are always WebP
Every picture uploaded through the tool is converted in the browser to WebP (quality 80-92%, longest side max 2000 px for designs, 2200 px homepage, 1600 px panels) before it is sent to GitHub. The picture chooser only lists `.webp` files. Pictures you remove before publishing are never uploaded.
