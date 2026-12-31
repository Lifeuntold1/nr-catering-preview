# N&R Catering & Events Homepage Preview (v1)

Private, `noindex, nofollow` homepage preview built from `N&R builder pack ZIP/`.

## Run locally

Open `index.html` directly in a browser, or serve locally:

```powershell
python -m http.server 8082 --directory "c:\Users\DELL\Music\PITCH\nr-catering-preview"
```

Then visit `http://localhost:8082`.

## Config flags (`js/form.js`)

```js
const CONFIG = {
  email: "nreventskenya@gmail.com",
  whatsappNumber: "",
  previewMode: true
};
```

- Leave `whatsappNumber` empty until the client confirms their number in writing.
- Keep `robots` meta set to `noindex, nofollow` until launch approval.

## Open placeholders (client to confirm after preview)

- High-resolution logo file and approved client event photos (current images are labelled `Sample`)
- Final package tiers and quotes
- Phone or WhatsApp number
- Menus, exact Nairobi address, opening hours, and countrywide delivery wording
- Real client reviews with permission

## Asset notes

- `assets/img/nr-logo-150.jpg`: public Instagram avatar (150x150). Private preview only.
- `assets/img/buffet-chafing-dishes-1.webp`, `buffet-chafing-dishes-2.webp`, `decor-table-balloon-arch.webp`: public Instagram post first slides (1440x1440). Private preview only. Confirm permission before any public launch.
