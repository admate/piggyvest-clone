const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.nav-menu');
hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');
    hamburger.classList.toggle('active');
});
// if (menu.classList.contains('open')) {
//     hamburger.src = './images/hamburger-close.svg';
// }
// else {
//     hamburger.src = './images/hamburger-menu.svg';
// }

