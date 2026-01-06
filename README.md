# Under Construction Site

A simple React-based "Under Construction" page with Modus 2.0 branding.

## Features

- Clean, modern design
- Responsive layout for all devices
- Modus 2.0 logo and construction illustration
- Ready for Azure Static Web Apps deployment

## Local Development

### Prerequisites

- Node.js 20 or higher
- npm

### Installation

```bash
npm install
```

### Start Development Server

```bash
npm start
```

The site will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` directory.

## Deployment to Azure Static Web Apps

### Step 1: Create Azure Static Web App

1. Install Azure CLI (if not already installed):
   - Visit: https://docs.microsoft.com/en-us/cli/azure/install-azure-cli

2. Login to Azure:
   ```bash
   az login
   ```

3. Create a resource group (if you don't have one):
   ```bash
   az group create --name MyResourceGroup --location eastus
   ```

4. Create the Static Web App:
   ```bash
   az staticwebapp create \
     --name my-construction-site \
     --resource-group MyResourceGroup \
     --source https://github.com/YOUR-USERNAME/YOUR-REPO \
     --location "East US 2" \
     --branch main \
     --app-location "build" \
     --output-location ""
   ```

### Step 2: Get Deployment Token

```bash
az staticwebapp secrets list \
  --name my-construction-site \
  --resource-group MyResourceGroup
```

Copy the deployment token from the output.

### Step 3: Add GitHub Secret

1. Go to your GitHub repository
2. Navigate to: Settings → Secrets and variables → Actions
3. Click "New repository secret"
4. Name: `AZURE_STATIC_WEB_APPS_API_TOKEN`
5. Value: Paste the deployment token from Step 2
6. Click "Add secret"

### Step 4: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

The GitHub Action will automatically build and deploy your site to Azure!

### Step 5: Access Your Site

After deployment completes (usually 2-3 minutes), your site will be available at:
- `https://[random-name].azurestaticapps.net`

You can find the exact URL in:
- Azure Portal → Your Static Web App → Overview
- Or in the GitHub Actions log output

### Step 6: Add Custom Domain (Optional)

1. Go to Azure Portal → Your Static Web App
2. Click "Custom domains" in the left menu
3. Click "Add"
4. Follow the instructions to add your domain
5. Add the required DNS records at your domain registrar

## Project Structure

```
under-construction-site/
├── public/
│   ├── images/
│   │   ├── construction.svg
│   │   └── modus-2-logo.svg
│   └── index.html
├── src/
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   └── index.js
├── .github/
│   └── workflows/
│       └── azure-static-web-apps-deploy.yml
├── .gitignore
├── package.json
└── README.md
```

## Customization

### Change Colors

Edit `src/App.css` and modify the gradient in the `.app` class:

```css
.app {
  background: linear-gradient(135deg, #0e416c 0%, #1a5490 50%, #0e416c 100%);
}
```

### Change Text

Edit `src/App.js` and modify the title and subtitle:

```jsx
<h1 className="title">Site Under Construction</h1>
<p className="subtitle">We're working hard to bring you something amazing. Please check back soon!</p>
```

### Replace Images

Replace the files in `public/images/` with your own:
- `modus-2-logo.svg` - Your logo
- `construction.svg` - Construction illustration

## License

Private project for Trimble use.

