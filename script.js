let uploadedFiles = [];
let imageObjectURLs = [];

// Get DOM elements
const fileInput = document.getElementById('fileInput');
const uploadArea = document.getElementById('uploadArea');
const lastNumberInput = document.getElementById('lastNumber');
const initialsInput = document.getElementById('initials');
const processBtn = document.getElementById('processBtn');
const clearBtn = document.getElementById('clearBtn');
const formSection = document.querySelector('.form-section');
const uploadContent = document.getElementById('uploadContent');
const imageGrid = document.getElementById('imageGrid');

// Initialize
init();

function init() {
    // File input change
    fileInput.addEventListener('change', handleFileSelect);
    
    // Upload area click - only when no images or clicking on upload content
    uploadArea.addEventListener('click', (e) => {
        if (uploadedFiles.length === 0 || e.target.closest('.upload-content')) {
            e.stopPropagation();
            fileInput.click();
        }
    });
    
    // Drag and drop
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // Process button
    processBtn.addEventListener('click', processAndDownload);
    
    // Clear button
    clearBtn.addEventListener('click', clearAll);
    
    // Validate inputs
    lastNumberInput.addEventListener('input', validateInputs);
    initialsInput.addEventListener('input', function(e) {
        // Convert to uppercase and limit to 2 letters
        e.target.value = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 2);
        validateInputs();
    });
    
    // Update preview when files change
    fileInput.addEventListener('change', updatePreview);
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
        handleFiles(files);
    }
}

function handleFileSelect(e) {
    const files = Array.from(e.target.files).filter(file => file.type.startsWith('image/'));
    if (files.length > 0) {
        handleFiles(files);
    }
}

function handleFiles(files) {
    uploadedFiles = [...uploadedFiles, ...files];
    fileInput.files = createFileList(uploadedFiles);
    updatePreview();
    validateInputs();
}

function createFileList(files) {
    const dataTransfer = new DataTransfer();
    files.forEach(file => dataTransfer.items.add(file));
    return dataTransfer.files;
}

function validateInputs() {
    const lastNumber = parseInt(lastNumberInput.value);
    const initials = initialsInput.value.trim();
    
    const isValid = !isNaN(lastNumber) && lastNumber >= 0 && 
                    initials.length === 2 && 
                    uploadedFiles.length > 0;
    
    processBtn.disabled = !isValid;
    
    if (uploadedFiles.length > 0) {
        clearBtn.style.display = 'inline-flex';
    } else {
        clearBtn.style.display = 'none';
    }
}

function updatePreview() {
    // Clean up old object URLs
    imageObjectURLs.forEach(url => URL.revokeObjectURL(url));
    imageObjectURLs = [];
    
    if (uploadedFiles.length === 0) {
        // Show form and upload content, hide image grid
        formSection.style.display = 'grid';
        uploadContent.style.display = 'block';
        imageGrid.innerHTML = '';
        imageGrid.style.display = 'none';
        uploadArea.classList.remove('has-images');
        fileInput.files = createFileList([]);
        validateInputs();
        return;
    }
    
    // Hide form and upload content, show image grid
    formSection.style.display = 'none';
    uploadContent.style.display = 'none';
    imageGrid.style.display = 'grid';
    imageGrid.innerHTML = '';
    uploadArea.classList.add('has-images');
    
    const lastNumber = parseInt(lastNumberInput.value) || 0;
    const initials = initialsInput.value.trim().toUpperCase() || 'XX';
    
    uploadedFiles.forEach((file, index) => {
        const newNumber = lastNumber + index + 1;
        const newName = `IMG${newNumber}_${initials}${getFileExtension(file.name)}`;
        
        const preview = document.createElement('div');
        preview.className = 'image-preview';
        preview.addEventListener('click', (e) => e.stopPropagation());
        
        const img = document.createElement('img');
        const objectURL = URL.createObjectURL(file);
        imageObjectURLs.push(objectURL);
        img.src = objectURL;
        img.alt = newName;
        
        // Remove button (X)
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-image-btn';
        removeBtn.innerHTML = '×';
        removeBtn.setAttribute('aria-label', 'Remove image');
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeImage(index);
        });
        
        const info = document.createElement('div');
        info.className = 'image-info';
        
        const newNameDiv = document.createElement('div');
        newNameDiv.className = 'new-name';
        newNameDiv.textContent = newName;
        
        info.appendChild(newNameDiv);
        preview.appendChild(img);
        preview.appendChild(removeBtn);
        preview.appendChild(info);
        imageGrid.appendChild(preview);
    });
    
    // Update file input
    fileInput.files = createFileList(uploadedFiles);
    
    // Re-validate when preview updates
    validateInputs();
}

function removeImage(index) {
    if (index >= 0 && index < uploadedFiles.length) {
        uploadedFiles.splice(index, 1);
        updatePreview();
    }
}

function getFileExtension(filename) {
    const lastDot = filename.lastIndexOf('.');
    return lastDot !== -1 ? filename.substring(lastDot) : '';
}

async function processAndDownload() {
    const lastNumber = parseInt(lastNumberInput.value);
    const initials = initialsInput.value.trim().toUpperCase();
    
    if (!lastNumberInput.checkValidity() || !initialsInput.checkValidity()) {
        alert('Please fill in all fields correctly:\n- Last Used Number: must be a number ≥ 0\n- Initials: must be exactly 2 letters');
        return;
    }
    
    if (uploadedFiles.length === 0) {
        alert('Please upload at least one image');
        return;
    }
    
    // Show loading state
    processBtn.disabled = true;
    processBtn.querySelector('.btn-text').style.display = 'none';
    processBtn.querySelector('.btn-loader').style.display = 'inline-block';
    
    try {
        const zip = new JSZip();
        
        // Process each file
        for (let i = 0; i < uploadedFiles.length; i++) {
            const file = uploadedFiles[i];
            const newNumber = lastNumber + i + 1;
            const extension = getFileExtension(file.name);
            const newName = `IMG${newNumber}_${initials}${extension}`;
            
            // Read file as array buffer and add to zip
            const arrayBuffer = await file.arrayBuffer();
            zip.file(newName, arrayBuffer);
        }
        
        // Generate zip file
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        
        // Create download link
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `renamed_images_${new Date().getTime()}.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert(`✅ Success! ${uploadedFiles.length} image(s) have been renamed and downloaded as a zip file.`);
    } catch (error) {
        console.error('Error processing files:', error);
        alert('❌ An error occurred while processing the files. Please try again.');
    } finally {
        // Reset button state
        processBtn.disabled = false;
        processBtn.querySelector('.btn-text').style.display = 'inline';
        processBtn.querySelector('.btn-loader').style.display = 'none';
        validateInputs();
    }
}

function clearAll() {
    if (confirm('Are you sure you want to clear all uploaded images?')) {
        // Clean up object URLs
        imageObjectURLs.forEach(url => URL.revokeObjectURL(url));
        imageObjectURLs = [];
        uploadedFiles = [];
        fileInput.value = '';
        updatePreview();
    }
}

// Update preview when inputs change
lastNumberInput.addEventListener('input', updatePreview);
initialsInput.addEventListener('input', updatePreview);