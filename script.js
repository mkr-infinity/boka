const toggle = document.querySelector('.theme-toggle');
toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    toggle.textContent = isDark ? '💡' : '🌙';
    console.log(isDark ? 'Andhera kaayam rahe!' : 'Ujala hi ujala!');
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('.premium-header');
    if (window.scrollY > 30) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
});