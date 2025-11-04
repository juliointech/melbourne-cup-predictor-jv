# Netlify Deployment Guide

## What Was Fixed

The 404 error occurred because Netlify needs:
1. ✅ **netlify.toml** - Build configuration file (created)
2. ✅ **Netlify Functions** - Serverless functions instead of Express server (created)
3. ✅ **Frontend Build** - Vite build output configuration (configured)

## Files Created

- `netlify.toml` - Netlify build configuration
- `netlify/functions/horses.js` - API endpoint for horses
- `netlify/functions/predictions.js` - API endpoint for predictions with scoring model
- `package.json` - Root package.json for build scripts

## How to Deploy

### Option 1: Deploy via Netlify Dashboard

1. Go to https://app.netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub and select your repository: `melbourne-cup-predictor-jv`
4. Netlify will auto-detect settings:
   - **Build command**: `cd frontend && npm install && npm run build`
   - **Publish directory**: `frontend/dist`
5. Click "Deploy site"

### Option 2: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## Important Notes

### Read-Only Operations
- The app is configured for **read-only** operations in production
- Horse data is loaded from `backend/data/horses.json` (bundled with deployment)
- **Write operations** (adding/editing horses) will return an error in production
- For full functionality with writes, consider:
  - Using Netlify's serverless database (Fauna, MongoDB, etc.)
  - Or keeping the local version for data management

### Data Files
- The `backend/data/horses.json` file with all 24 horses is included
- Make sure it's committed to Git (check `.gitignore`)

### Build Process
1. Netlify installs dependencies
2. Builds the React frontend with `npm run build`
3. Creates serverless functions
4. Deploys to CDN

## Troubleshooting

If you still get 404 errors:

1. **Check build logs** in Netlify dashboard
2. **Verify** `netlify.toml` is in the root directory
3. **Ensure** `backend/data/horses.json` exists and is committed
4. **Check** function logs in Netlify dashboard for errors

## Testing Locally

Install Netlify CLI and test:

```bash
npm install -g netlify-cli
netlify dev
```

This will run the site locally with Netlify functions.

