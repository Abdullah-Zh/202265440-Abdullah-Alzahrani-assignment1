const themeToggle = document.getElementById('theme-toggle');
const themeLabel = document.getElementById('theme-label');
const contactForm = document.getElementById('contact-form');
const storageKey = 'portfolio-theme';

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeLabel.textContent = 'Light';
    } else {
        document.body.removeAttribute('data-theme');
        themeLabel.textContent = 'Dark';
    }
}

function getInitialTheme() {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'dark' || saved === 'light') {
        return saved;
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
}

function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem(storageKey, next);
}

setTheme(getInitialTheme());
themeToggle.addEventListener('click', toggleTheme);

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thanks for reaching out! Your message has been received (simulation).');
    contactForm.reset();
});
