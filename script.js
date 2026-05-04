document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('file-input');
    const uploadArea = document.getElementById('upload-area');
    const collageContainer = document.getElementById('collage-container');
    const clearButton = document.getElementById('clear-collage');

    // Handle file input change
    fileInput.addEventListener('change', handleFiles);

    // Handle drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#d1ecf1';
    });

    uploadArea.addEventListener('dragleave', () => {
        uploadArea.style.backgroundColor = '#e9ecef';
    });

    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.style.backgroundColor = '#e9ecef';
        const files = e.dataTransfer.files;
        handleFiles({ target: { files: files } });
    });

    // Clear collage
    clearButton.addEventListener('click', () => {
        collageContainer.innerHTML = '';
    });

    function handleFiles(event) {
        const files = event.target.files;
        for (let i = 0; i < files.length; i++) {
            if (files[i].type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.createElement('img');
                    img.src = e.target.result;
                    img.className = 'collage-image';
                    img.draggable = true;
                    addDragListeners(img);
                    collageContainer.appendChild(img);
                };
                reader.readAsDataURL(files[i]);
            }
        }
    }

    function addDragListeners(img) {
        img.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', img.src);
            img.style.opacity = '0.5';
        });

        img.addEventListener('dragend', () => {
            img.style.opacity = '1';
        });

        img.addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        img.addEventListener('drop', (e) => {
            e.preventDefault();
            const draggedSrc = e.dataTransfer.getData('text/plain');
            if (draggedSrc !== img.src) {
                const draggedImg = Array.from(collageContainer.children).find(child => child.src === draggedSrc);
                if (draggedImg) {
                    const tempSrc = img.src;
                    img.src = draggedSrc;
                    draggedImg.src = tempSrc;
                }
            }
        });
    }
});