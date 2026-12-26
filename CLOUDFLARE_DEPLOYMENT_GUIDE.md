# Sri Chaitanya Mahaprabhu Bhakti Sanctuary — Cloudflare Pages & APK Guide

## 1. Cloudflare Deployment Folder
The production-ready static bundle is inside:
- `cloudflare-deployment/`
- `cloudflare-deployment.zip`

### How to Deploy to Cloudflare Pages (30 Seconds)
1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create Application** -> **Pages** -> **Upload assets**.
2. Set Project Name to **`hari16108`** (so the live HTTPS URL matches `https://hari16108.pages.dev/` for WhatsApp picture previews and Microsoft Store PWA packaging!).
3. Drag and drop the **`cloudflare-deployment`** folder (or **`cloudflare-deployment.zip`**) and click **Deploy site**.

## 2. WhatsApp Picture Preview Verification
`index.html` includes:
- `og:image` & `og:image:secure_url` pointing to `https://hari16108.pages.dev/og-preview.jpg` (1200x630 JPEG, 166 KB)
- `og:image` square fallback `og-preview-square.jpg` (600x600 JPEG, 74 KB)
- `_headers` with `Access-Control-Allow-Origin: *` and `Content-Type: image/jpeg`
- `_redirects` bypassing SPA fallback for `/og-preview*.jpg`

Once deployed to `https://hari16108.pages.dev/`, paste the URL into WhatsApp and the Sri Chaitanya Mahaprabhu preview card will appear automatically.

## 3. Chrome "Install as App" (PWA)
Open the deployed HTTPS site in **Google Chrome** (Windows, macOS, Android):
- Click the **Install** button in the top navigation bar or the floating bottom prompt, or the Chrome omnibox **Install (⊕)** icon.
- Offline mode works via `sw.js` and `manifest.webmanifest`.

## 4. Android APK
`Sri_Chaitanya_Mahaprabhu.apk` is kept in the project folder (`app/`) and automatically split by `sync_dist.ps1` into `< 20 MiB` chunks under `cloudflare-deployment/apk-parts/` so every file in `cloudflare-deployment/` stays within Cloudflare Pages' 25 MiB per-file limit while the **Download APK** button reassembles the full APK in the browser.
