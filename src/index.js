import App from "./modules/app.js";
import './styles.css'

// const buttons = document.querySelectorAll("[data-page]");

// // buttons.forEach((btn) => {
// //     btn.addEventListener('click', () => {
// //         App.navigate(btn.dataset.page);
// //     });
// // });

function setActiveNav(activePage) {
    document.querySelectorAll('#nav-buttons [data-page]').forEach(btn => {
        btn.classList.remove('text-primary', 'font-bold', 'border-b-4', 'border-primary');
        btn.classList.add('text-on-surface-variant');
        if (btn.dataset.page === activePage) {
            btn.classList.remove('text-on-surface-variant');
            btn.classList.add('text-primary', 'font-bold', 'border-b-4', 'border-primary');
        }
    });

};

document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-page]');
    if (btn) {
        e.preventDefault();
        App.navigate(btn.dataset.page);
        setActiveNav(btn.dataset.page);
    }
})



App.navigate('home');
setActiveNav('home');