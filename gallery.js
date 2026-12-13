const photoDialog = document.getElementById('photo-dialog');
const closePhoto = document.getElementById('photo-close');
const fullPhoto = document.getElementById('photo-full');
const photoCaption = document.getElementById('photo-caption');
const galleryPhotos = document.querySelectorAll('.gallery-photo');
let lastPhotoLink;

galleryPhotos.forEach((photoLink) => {
    photoLink.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
            return;
        }
        event.preventDefault();
        fullPhoto.src = photoLink.href;
        fullPhoto.alt = photoLink.querySelector('img').alt;
        photoCaption.textContent = photoLink.dataset.caption;
        lastPhotoLink = photoLink;
        photoDialog.showModal();
    });
});

closePhoto.addEventListener('click', () => photoDialog.close());
photoDialog.addEventListener('click', (event) => {
    if (event.target === photoDialog) {
        photoDialog.close();
    }
});
photoDialog.addEventListener('close', () => {
    if (lastPhotoLink) {
        lastPhotoLink.focus();
    }
});
