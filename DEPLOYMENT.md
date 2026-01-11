# Deployment Guide

This guide will help you deploy your Image Renamer application to the web.

## Option 1: GitHub Pages (Recommended - Free & Easy)

### Prerequisites
- A GitHub account (create one at https://github.com if you don't have one)
- Git installed on your computer

### Steps

1. **Initialize Git repository** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create a GitHub repository**:
   - Go to https://github.com/new
   - Create a new repository (e.g., "image-renamer")
   - **Don't** initialize with README, .gitignore, or license

3. **Push your code to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/image-renamer.git
   git branch -M main
   git push -u origin main
   ```
   (Replace `YOUR_USERNAME` with your GitHub username)

4. **Enable GitHub Pages**:
   - Go to your repository on GitHub
   - Click on **Settings** tab
   - Scroll down to **Pages** section
   - Under **Source**, select **main branch** and **/ (root)** folder
   - Click **Save**
   - Your site will be available at: `https://YOUR_USERNAME.github.io/image-renamer/`

## Option 2: Netlify (Very Easy - Free)

### Steps

1. **Go to https://www.netlify.com** and sign up/login

2. **Drag and Drop Method**:
   - Simply drag your project folder onto the Netlify dashboard
   - Your site will be live instantly!

3. **Git Integration Method** (for automatic updates):
   - Connect your GitHub repository to Netlify
   - Netlify will automatically deploy when you push changes

## Option 3: Vercel (Very Easy - Free)

### Steps

1. **Go to https://vercel.com** and sign up/login

2. **Import your project**:
   - Click "Add New Project"
   - Import from GitHub (or drag and drop)
   - Vercel will automatically detect it's a static site
   - Click "Deploy"

## Option 4: Cloudflare Pages (Free)

### Steps

1. **Go to https://pages.cloudflare.com** and sign up/login

2. **Create a new project**:
   - Connect your GitHub repository
   - Or upload your files directly
   - Deploy!

## Quick Deploy Commands

If you want to use GitHub Pages, here are the commands:

```bash
# Initialize git (if not done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Push to GitHub
git push -u origin main
```

Then enable GitHub Pages in repository settings.

## Notes

- All these services are **free** for static sites
- Your site will have a custom URL (you can add a custom domain later)
- All processing happens in the browser, so no backend is needed
- The JSZip library is loaded from CDN, so an internet connection is required
