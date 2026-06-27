// Mobile hamburger toggle */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.textContent = open ? '✕' : '☰';
    });
}

// Theme Toggle 
const html = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
if(savedTheme){
    html.setAttribute("data-theme",savedTheme);
}else{
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    html.setAttribute("data-theme",prefersDark ? "dark" : "light");

}
themeBtn.addEventListener("click",()=>{
    const current = html.getAttribute("data-theme");
    const next = current==="dark" ? "light" : "dark";
    html.setAttribute("data-theme",next);
    localStorage.setItem("theme",next);
});

// Sync toggle-slider position on load */
(function syncSlider() {
    const theme = document.documentElement.getAttribute('data-theme');
    const slider = document.querySelector('.toggle-slider');
    if (slider) {
        slider.style.transform = theme === 'dark' ? 'translateX(30px)' : 'translateX(0)';
    }
})();

// Keep slider in sync after each click */
document.getElementById('themeToggle')?.addEventListener('click', function () {
    const theme = document.documentElement.getAttribute('data-theme');
    const slider = this.querySelector('.toggle-slider');
    if (slider) {
        slider.style.transform = theme === 'dark' ? 'translateX(30px)' : 'translateX(0)';
    }
});

// Navbar scroll state
const navbar = document.getElementById('navbar');
const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });

// Subtle mouse parallax on dashboard
const wrap = document.getElementById('dashboardWrap');
if (wrap && window.matchMedia('(pointer: fine)').matches) {
    const hero = document.querySelector('.hero-right');
    const onMove = (e) => {
        const rect = hero.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width;
        const dy = (e.clientY - cy) / rect.height;
        const rx = dy * -4;
        const ry = dx * 5;
        wrap.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    };
    const onLeave = () => {
        wrap.style.transform = '';
    };
    hero.addEventListener('mousemove', onMove);
    hero.addEventListener('mouseleave', onLeave);
}

// Counter animation on trust numbers
const counters = document.querySelectorAll('.trust-label');
const countUp = (el, target, suffix) => {
    let start = 0;
    const step = () => {
        start += Math.ceil((target - start) / 12);
        el.textContent = start.toLocaleString('en-IN') + suffix;
        if (start < target) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            countUp(e.target, 2000, '+');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.5 });
const firstCounter = counters[0];
if (firstCounter) observer.observe(firstCounter);