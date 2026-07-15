document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GLASS NAV ENGINE ---
    const navPills = document.querySelectorAll('.nav-pill');
    const pageViews = document.querySelectorAll('.page-view');

    navPills.forEach(pill => {
        pill.addEventListener('click', () => {
            navPills.forEach(p => p.classList.remove('active'));
            pageViews.forEach(v => v.classList.remove('active'));

            pill.classList.add('active');
            const targetId = pill.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Clean view snap back to top area
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // --- 2. THEME ADAPTATION MANAGEMENT ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateToggleIndicator(currentTheme);

    themeToggle.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme');
        const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
        updateToggleIndicator(nextTheme);
    });

    function updateToggleIndicator(theme) {
        themeToggle.querySelector('.icon-swap').textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    // --- 3. FLUID SCROLLSPY DETECTOR ---
    window.addEventListener('scroll', () => {
        const activeView = document.querySelector('.page-view.active');
        if (!activeView) return;

        const dynamicSections = activeView.querySelectorAll('.content-card');
        const trackingLinks = activeView.querySelectorAll('.spy-link');
        let highlightedId = '';

        dynamicSections.forEach(section => {
            const sectionPosition = section.offsetTop;
            if (window.scrollY >= (sectionPosition - 180)) {
                highlightedId = section.getAttribute('id');
            }
        });

        trackingLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${highlightedId}`) {
                link.classList.add('active');
            }
        });
    });
});