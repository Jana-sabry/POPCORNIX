// 
const currentPage = window.location.pathname.split('/').pop();
const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// side drawer
const menuBtn = document.getElementById('menuBtn');
const closeBtn = document.getElementById('closeBtn');
const sideDrawer = document.getElementById('sideDrawer');
const overlay = document.getElementById('overlay');

function openDrawer() {
    sideDrawer.classList.remove('-translate-x-full');
    overlay.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true');
}

function closeDrawer() {
    sideDrawer.classList.add('-translate-x-full');
    overlay.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', openDrawer);
closeBtn.addEventListener('click', closeDrawer);
overlay.addEventListener('click', closeDrawer);