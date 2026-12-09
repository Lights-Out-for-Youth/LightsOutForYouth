# Website pages

Every new HTML page should load the shared `styles.css` stylesheet and `footer.js` script in its head. For pages at the repository root, use:

```html
<link rel="stylesheet" href="styles.css">
<script src="footer.js" defer></script>
```

The script appends the shared contact footer automatically. Make site-wide footer changes in `footer.js` and `styles.css`.
