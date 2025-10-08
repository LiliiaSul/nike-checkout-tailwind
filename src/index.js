import './styles.css';

const favorite = document.getElementById('favorite');
const heart = document.getElementById('heart');
const menuOpen = document.getElementById('menu-open');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const menuClose = document.getElementById('menu-close');

function addToFavorite(e) {
    e.target.parentElement.querySelectorAll('svg')[0]
        .setAttribute('fill', e.target.checked ? '#000':'none');
}

favorite.addEventListener('change', addToFavorite);
heart.addEventListener('change', addToFavorite);


function OpenSidebar() {
    sidebar.classList.remove('hidden');
    requestAnimationFrame(() => {
        sidebar.classList.remove('translate-x-full');
    });
    overlay.classList.remove('hidden');
}

function CloseSidebar() {
    sidebar.classList.add('translate-x-full');
    overlay.classList.add('hidden');
    setTimeout(() => {
        sidebar.classList.add('hidden');
    }, 300);
}

menuOpen.addEventListener('click', OpenSidebar);
menuClose.addEventListener('click', CloseSidebar);
overlay.addEventListener('click', CloseSidebar);


