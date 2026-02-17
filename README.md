# Age Category Checker — UI (HTML & CSS)

Minimal, accessible UI scaffold for an Age Category Checker app. No JavaScript included — you will wire up the logic yourself.

Files

- [index.html](index.html) — UI markup (form, inputs, result container)
- [styles.css](styles.css) — responsive, minimal styling

Quick notes for wiring JS

- Form id: `ageForm` — listen for `submit` and prevent default
- Input id: `age` — numeric input
- Select id: `unit` — `years` or `months`
- Result container id: `result` — update its `.textContent` (it has `aria-live="polite"`)

Small example (not included in repo):

```js
const form = document.getElementById("ageForm");
const ageEl = document.getElementById("age");
const unitEl = document.getElementById("unit");
const result = document.getElementById("result");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const age = Number(ageEl.value);
  const unit = unitEl.value;
  // compute category and update:
  // result.textContent = '...' ;
});
```

Accessibility

- Inputs include labels and the result container uses `aria-live`.

Want changes? Tell me if you prefer a different color palette, denser layout, or a compact mobile-first variant.
