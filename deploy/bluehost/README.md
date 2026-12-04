# Deploying to Bluehost at avgcstudios.com/faithservices

Bluehost shared hosting runs Apache (no Node.js server), so this build prerenders every
page to plain static HTML that lives in the `/faithservices/` sub-folder.
The normal Lovable / Vercel build (`npm run build`) is not affected.

## 1. Build

```bash
npm install
npm run build:bluehost
```

This creates:

- `dist-bluehost/faithservices/` — the site, including `.htaccess`
- `dist-bluehost/faithservices.zip` — the same files zipped

## 2. Upload (cPanel File Manager)

1. Bluehost → **Websites** → avgcstudios.com → **cPanel** → **File Manager**.
2. Open `public_html/` (the folder for avgcstudios.com) and create a folder named `faithservices`.
3. Open `faithservices/`, click **Upload**, choose `faithservices.zip`.
4. Right-click the zip → **Extract** into `public_html/faithservices/`, then delete the zip.
5. Turn on **Settings → Show Hidden Files** and confirm `.htaccess` is there.

Visit https://avgcstudios.com/faithservices/

(Alternatively, upload the contents of `dist-bluehost/faithservices/` with an FTP client such as
FileZilla into `public_html/faithservices/`.)

## Updating the site

Re-run `npm run build:bluehost` and upload again, replacing the old files
(deleting the old `assets/` folder first keeps things tidy).

## Notes

- The contact form posts to FormSubmit (`info@avgcstudios.com`), so it works on static hosting.
  The first submission from the new address triggers a FormSubmit activation email — confirm it.
- If you change the folder name, update `BLUEHOST_BASE` in `vite.config.ts` and `RewriteBase`
  / the redirect path in `deploy/bluehost/.htaccess`.
