# Image Renamer & Zip Creator

A simple web application that allows you to upload multiple images, rename them sequentially, and download them as a zip file.

## Features

- 📤 Upload multiple images via click or drag-and-drop
- 🔢 Sequential renaming: `IMG{number}_{initials}.extension`
- 📋 Preview of original and new filenames before processing
- 📦 Download renamed images as a zip file
- ✨ Beautiful, modern UI with responsive design

## How to Use

1. Open `index.html` in a web browser
2. Enter the **Last Used Number** (e.g., if your last image was `IMG5_AB.jpg`, enter `5`)
3. Enter your **Initials** (exactly 2 letters)
4. Upload your images by clicking the upload area or dragging and dropping
5. Review the preview showing original and new filenames
6. Click **Process & Download Zip** to get your renamed images

## Naming Convention

Images are renamed following this pattern:
```
IMG{next_number}_{initials}.{extension}
```

Example:
- Last used number: `5`
- Initials: `AB`
- Upload 3 images: `image1.jpg`, `image2.png`, `photo3.gif`
- Result: `IMG6_AB.jpg`, `IMG7_AB.png`, `IMG8_AB.gif`

## Requirements

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for loading JSZip library from CDN)

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and layout
- `script.js` - Application logic and functionality
- `README.md` - This file

## Notes

- All processing happens in your browser - no server required
- Images are processed client-side, so your files never leave your computer
- The application uses JSZip library (loaded from CDN) to create the zip file

## Browser Compatibility

Works in all modern browsers that support:
- File API
- Drag and Drop API
- ES6+ JavaScript features