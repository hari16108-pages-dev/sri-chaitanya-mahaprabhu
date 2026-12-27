# Google Drive → GitHub → Cloudflare Pages Cloud Sync Setup

This workflow ([`.github/workflows/sync-from-gdrive.yml`](.github/workflows/sync-from-gdrive.yml)) lets GitHub pull updated files **directly from your Google Drive `My Drive` cloud folder** (`cloudflare-deployment`) without needing your PC or `V:\` drive, then automatically pushes any changes to `main` — which triggers Cloudflare Pages (`https://hari16108.pages.dev/`) to redeploy in ~18 seconds.

## One-time setup (3 steps)

### 1. Create a free Google Cloud Service Account key
1. Go to [Google Cloud Console](https://console.cloud.google.com/) and create/select a project.
2. Enable **Google Drive API** (`APIs & Services → Library → Google Drive API → Enable`).
3. Go to **IAM & Admin → Service Accounts → Create Service Account** (e.g., `gdrive-github-sync`).
4. Open the service account → **Keys → Add Key → Create new key → JSON**. Download the JSON file.
5. Copy the service account's email address (looks like `gdrive-github-sync@...iam.gserviceaccount.com`).

### 2. Share your Google Drive `cloudflare-deployment` folder (read-only)
1. Open [Google Drive](https://drive.google.com/) → navigate to **`My Drive / VIRA / Apps / creations / SRI CHAITANYA MAHAPRABHU / cloudflare-deployment`**.
2. Click **Share** and add the service account email from Step 1 as **Viewer**.
3. Copy the **Folder ID** from the browser URL bar:
   `https://drive.google.com/drive/folders/<THIS_IS_THE_FOLDER_ID>`

### 3. Add 2 secrets in GitHub
Go to `https://github.com/hari16108-pages-dev/sri-chaitanya-mahaprabhu/settings/secrets/actions` and add:

| Secret Name | Value |
| :--- | :--- |
| `GDRIVE_SERVICE_ACCOUNT_JSON` | Paste the full contents of the downloaded JSON key file |
| `GDRIVE_FOLDER_ID` | Paste the `cloudflare-deployment` Folder ID from Step 2 |

## How to run it
- **Automatic:** Runs every 6 hours (`cron: '0 */6 * * *'`).
- **Manual (instant):** Go to **Actions → Sync from Google Drive to GitHub → Run workflow**.
- When changes are detected, GitHub commits and pushes them to `main`, and Cloudflare Pages automatically deploys `https://hari16108.pages.dev/`.

> **Note:** Keep your existing `cloudflare-deployment/` folder as the source of truth in Google Drive. You never need to store the JSON key file in this repository or on GitHub code — only inside **GitHub Secrets**.
