# Quick Deployment Steps

## Step 1: Create GitHub Repository

1. Go to **https://github.com/new**
2. Repository name: `image-renamer` (or any name you like)
3. Description: "Image Renamer & Zip Creator - Web App"
4. Choose **Public** (required for free GitHub Pages)
5. **DO NOT** check "Initialize with README"
6. Click **"Create repository"**

## Step 2: Connect Your Local Repository

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/image-renamer.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**:
   - Branch: Select **main**
   - Folder: Select **/ (root)**
5. Click **Save**

## Step 4: Access Your Live Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/image-renamer/
```

(It may take 1-2 minutes to go live after enabling Pages)

---

## Alternative: Use the Helper Script

1. Double-click `deploy-to-github.bat`
2. Follow the prompts
3. When it asks for the remote, use:
   ```
   git remote add origin https://github.com/YOUR_USERNAME/image-renamer.git
   ```

---

## Need Help?

If you encounter any issues:
- Make sure you're logged into GitHub
- Check that the repository name matches
- Ensure the repository is **Public** (not Private) for free GitHub Pages
