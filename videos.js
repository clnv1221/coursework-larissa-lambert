const videoPlayer = document.getElementById('video-player');
const videoTitle = document.getElementById('video-title');
const videoLink = document.getElementById('video-link');
const videoChoices = document.querySelectorAll('.video-choice');

videoChoices.forEach((choice) => {
    choice.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
            return;
        }
        event.preventDefault();
        const videoId = choice.dataset.video;
        if (videoPlayer.dataset.video === videoId) {
            return;
        }

        videoPlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
        videoPlayer.dataset.video = videoId;
        videoPlayer.title = `${choice.dataset.title} by Larissa Lambert`;
        videoTitle.textContent = choice.dataset.title;
        videoLink.href = choice.href;

        videoChoices.forEach((item) => item.removeAttribute('aria-current'));
        choice.setAttribute('aria-current', 'true');
    });
});
