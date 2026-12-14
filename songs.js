const searchInput = document.getElementById('song-search');
const typeFilter = document.getElementById('song-type');
const releases = document.querySelectorAll('#song-list .song-release:not([data-release-edition])');
const editions = document.querySelectorAll('#song-list [data-release-edition]');
const resultCount = document.getElementById('song-count');
const emptyMessage = document.getElementById('song-empty');

function normalizeTitle(value) {
    return value.toLowerCase().replace(/[’']/g, '').trim();
}

function filterSongs() {
    const query = normalizeTitle(searchInput.value);
    const selectedType = typeFilter.value;
    const filtering = query !== '' || selectedType !== 'all';
    editions.forEach((edition) => {
        edition.hidden = filtering;
    });
    let visibleCount = 0;

    releases.forEach((release) => {
        let releaseCount = 0;

        release.querySelectorAll('.song-track').forEach((song) => {
            const matchesTitle = normalizeTitle(song.dataset.title).includes(query);
            const matchesType = selectedType === 'all' || song.dataset.type.split(' ').includes(selectedType);
            song.hidden = !(matchesTitle && matchesType);
            releaseCount += Number(!song.hidden);
        });

        release.hidden = releaseCount === 0;
        visibleCount += releaseCount;
    });

    resultCount.textContent = visibleCount + (visibleCount === 1 ? ' track found' : ' tracks found');
    emptyMessage.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', filterSongs);
typeFilter.addEventListener('change', filterSongs);
filterSongs();
