# Wedding Seating Chart Site

## What's in here

- `index.html` — the guest-facing page (this is what the QR code should point to). Live search box, and when it's empty it shows everyone grouped alphabetically by first name with big bold letter dividers.
- `admin.html` — the hidden admin page. Not linked from anywhere on the site — only reachable if someone knows the URL (`yoursite.netlify.app/admin.html`). Log in, then upload an `.xlsx` file to completely replace the guest list.
- `style.css` — shared styling for both pages.
- `netlify/functions/login.js` — checks the admin username/password.
- `netlify/functions/upload.js` — checks credentials again, sorts the uploaded list by first name, and saves it.
- `netlify/functions/guests.js` — public read-only endpoint the guest page calls to fetch the current list.
- `netlify.toml` — tells Netlify where the functions live and maps `/api/...` to them.
- `package.json` — the one dependency the functions need (Netlify's built-in storage, called Blobs).

## How the data is stored

There's no external database to set up. The functions use **Netlify Blobs**, which is built into Netlify and works automatically once deployed — no extra configuration, no keys to copy anywhere. Every time an admin uploads a new spreadsheet, it fully replaces whatever was there before, exactly as you asked.

## Deploying

Same as before — drag the whole `wedding-seating` folder onto Netlify (or connect it via GitHub) and deploy. Because there's a `package.json` now, Netlify will run `npm install` automatically during the build to grab the Blobs package — you don't need to do anything extra.

## The spreadsheet format

The `.xlsx` you upload through the admin page should have a header row with these four columns (any order is fine):

| First Name | Last Name | City/State | Table Number |
|---|---|---|---|

The column-matching is a little flexible (it looks for "first", "last", "city"/"state", and "table" inside your header names), but sticking to those exact labels is safest.

## Admin login

- URL: `yoursite.netlify.app/admin.html`
- Username: `yatharthradha`
- Password: `yatharthradha`

To change these later, edit the `ADMIN_USERNAME` / `ADMIN_PASSWORD` constants at the top of both `netlify/functions/login.js` and `netlify/functions/upload.js` (they need to match each other), then redeploy.

**Worth knowing:** this is a simple password gate, good enough for a wedding site that only family/friends will ever see the QR code for. It's not bank-grade security — the admin page just isn't linked anywhere, and the password is checked on the server rather than in a database. That's the trade-off for keeping this simple, and it's a completely reasonable one for this use case.

## Personalizing the guest page

Open `index.html` and look for the block near the top marked:

```html
<!-- EDIT ME: swap in the couple's names / date / venue here. -->
```

Swap in your sister's and her partner's names, wedding date, or venue if you'd like — right now it just says "Find Your Seat."
