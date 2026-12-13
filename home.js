const watchLink = document.getElementById('watch-mv');
const videoDialog = document.getElementById('home-mv-dialog');
const player = document.getElementById('home-mv-player');

if (typeof videoDialog.showModal === 'function') {
    watchLink.setAttribute('aria-haspopup', 'dialog');
    watchLink.setAttribute('aria-controls', videoDialog.id);

    watchLink.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
            return;
        }

        event.preventDefault();
        const videoId = new URL(watchLink.href).searchParams.get('v');
        videoDialog.showModal();
        player.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?autoplay=1&rel=0&hl=en';
    });

    videoDialog.addEventListener('close', () => {
        player.removeAttribute('src');
        watchLink.focus();
    });
}
