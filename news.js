const newsFilter = document.getElementById('news-category');
const newsItems = document.querySelectorAll('.news-item');
const newsCount = document.getElementById('news-count');
const newsEmpty = document.getElementById('news-empty');

function filterNews() {
    const category = newsFilter.value;
    let visibleCount = 0;

    newsItems.forEach((article) => {
        const matches = category === 'all' || article.dataset.category === category;
        article.hidden = !matches;
        if (matches) {
            visibleCount += 1;
        }
    });

    newsCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'article' : 'articles'} found`;
    newsEmpty.hidden = visibleCount !== 0;
}

newsFilter.addEventListener('change', filterNews);
filterNews();
