# doc-hazzard.com

A plain website with no build step. Edit a file, commit it, and GitHub Pages updates the site.

- `index.html`: all the words on the page
- `styles.css`: colors, type, and layout (colors are at the top)
- `script.js`: the contact form
- `images/`: photos

## Going live

GitHub Pages: Settings > Pages > Deploy from a branch > `main`, `/ (root)`.
Add the custom domain there last. GitHub creates the `CNAME` file itself.

Before switching the domain:

1. Send yourself a test message from the GitHub address.
2. Replace `images/doc-hazzard.jpg` with the original photo, using the same file name.
