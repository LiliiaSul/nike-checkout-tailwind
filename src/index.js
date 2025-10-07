import './styles.css';

const favorite = document.getElementById('favorite');
const heart = document.getElementById('heart');

function addToFavorite(e) {
    e.target.parentElement.querySelectorAll('svg')[0]
        .setAttribute('fill', e.target.checked ? '#000':'none');
}

favorite.addEventListener('change', addToFavorite);
heart.addEventListener('change', addToFavorite);