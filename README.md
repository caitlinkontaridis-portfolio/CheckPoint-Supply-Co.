# Checkpoint Supply Co. — website template

A static website template for Checkpoint Supply Co., a vintage clothing store. Plain HTML, CSS and a small JavaScript file, with no build step, so it runs on GitHub Pages as-is.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `shop-all.html` | Shop All (View all / Men / Women) |
| `designer.html` | Designer |
| `vintage.html` | Vintage |
| `2000s.html` | 2000s |
| `polo-ralph-lauren.html` | Polo Ralph Lauren |
| `product.html` | Product page |
| `about.html` | About (fill in the [bracketed] text) |
| `search.html` | Search |
| `bag.html` | Bag |

## Putting it on GitHub

1. Create a new repository on github.com (for example `checkpoint-supply-co`).
2. On the empty repository's page, click **uploading an existing file**. If the repository already has files, use **Add file → Upload files**.
3. Unzip the download, open the unzipped folder, and drag **everything inside it** into the upload box (the `assets` folder too, not the outer folder itself).
4. Click **Commit changes**.

## Making it a live website (free, GitHub Pages)

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**, then pick **main** and **/(root)** and click **Save**.
3. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Editing

- **Text**: open a page's `.html` file and change the words inside the `<template id="page-template">` section. Anything in [square brackets] is a placeholder to replace.
- **Photos**: grey boxes are photo spots. Put the image in `assets/img/` and replace the box with an image tag, for example
  `<img src="assets/img/my-jacket.png" alt="Olive field jacket" style="width:100%;aspect-ratio:4 / 5;object-fit:contain">`.
  Product photos are meant to be clothing with the background removed (transparent PNG).
- **Hover photos**: product photos have a second spot (class `alt`) that appears when the mouse is over the product. Replace it with the second image the same way.
- **Behaviour** (tabs, search, bag) lives in the `class Component` script at the bottom of each page; `assets/js/page.js` draws the page.

## Good to know

- This is a front-end template. The bag and checkout are demos; real payments need a store platform (for example Wix Stores or Shopify).
- Fonts load from Google Fonts.
- Check that you have the rights to every photo before going live. `assets/img/checkpoint-charlie.jpg` and `assets/img/polo-player.jpg` are archive photos whose source should be confirmed.
- "Polo Ralph Lauren" is used only as a category name for resold items; the site says it is an independent reseller not affiliated with Ralph Lauren.
