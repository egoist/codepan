You can embed the URL using an iframe in your website.

Optionally append `?readonly` to make the editor read-only.

## Setting panel widths

Use the `widths` query parameter to control how much horizontal space each
panel gets. It is a comma-separated list of `panel:weight` pairs, where the
weight is relative (e.g. `js:2,output:1` gives JS twice the width of output):

```html
<iframe src="https://codepan.net/?readonly&show=js,output&widths=js:1,output:3"></iframe>
```

Valid panel names are `html`, `css`, `js`, `console` and `output`. Panels
without a weight keep the default width, so you only need to list the panels
you want to change. Invalid entries are ignored and, if no valid entry is
found, the default equal-width layout is used.
