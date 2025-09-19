const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Set default mode
if (!body.classList.contains('dark') && !body.classList.contains('light')) {
    body.classList.add('dark'); // default dark mode
}

toggleBtn.addEventListener('click', () => {
    if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
        toggleBtn.textContent = '☀️'; // sun for light mode
    } else {
        body.classList.remove('light');
        body.classList.add('dark');
        toggleBtn.textContent = '🌙'; // moon for dark mode
    }
});
// Smooth scroll to projects and focus heading for screen-readers
document.querySelector('#cta-primary').addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector('#projects') || document.querySelector('.projects');
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // after scrolling, set focus to the projects heading
    setTimeout(() => {
        const h = target.querySelector('h2');
        if (h) h.setAttribute('tabindex', '-1'), h.focus();
    }, 500);
});
