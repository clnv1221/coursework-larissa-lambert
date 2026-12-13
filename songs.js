const searchInput = document.getElementById('song-search');
const typeFilter = document.getElementById('song-type');
const songItems = document.querySelectorAll('#song-list li');
const resultCount = document.getElementById('song-count');
const emptyMessage = document.getElementById('song-empty');

function filterSongs() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedType = typeFilter.value;
    let visibleCount = 0;

    songItems.forEach((song) => {
        const matchesTitle = song.dataset.title.toLowerCase().includes(query);
        const matchesType = selectedType === 'all' || song.dataset.type === selectedType;
        const matches = matchesTitle && matchesType;
        song.hidden = !matches;
        if (matches) {
            visibleCount += 1;
        }
    });

    resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'song' : 'songs'} found`;
    emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', filterSongs);
typeFilter.addEventListener('change', filterSongs);
filterSongs();
