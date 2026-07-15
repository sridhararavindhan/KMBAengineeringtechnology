document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Dynamic Lucide Vector Icons
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }

    // 2. Mobile Navigation Toggle Dropdown System
    const menuToggle = document.getElementById('menuToggle');
    const navLinksContainer = document.getElementById('navLinks');

    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            navLinksContainer.classList.toggle('mobile-open');
        });

        // Auto-close drawer overlay window when a smooth nav link link is clicked
        const links = navLinksContainer.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinksContainer.classList.remove('mobile-open');
            });
        });

        // Close dropdown menu if user clicks outside header box bounds
        document.addEventListener('click', (event) => {
            if (!navLinksContainer.contains(event.target) && !menuToggle.contains(event.target)) {
                navLinksContainer.classList.remove('mobile-open');
            }
        });
    }

    // 3. Tab Switcher System Matrix Module
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const targetTabId = event.currentTarget.getAttribute('data-tab');

            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            event.currentTarget.classList.add('active');
            const targetedPane = document.getElementById(targetTabId);
            if (targetedPane) {
                targetedPane.classList.add('active');
            }
        });
    });

    // 4. Form Action Transmit Handler
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Your proposal request has been successfully transmitted to KMBA Corporate Operations. Our Regional Node leads will contact you shortly.');
            contactForm.reset();
        });
    }

    // 5. Intelligent Active Link Tracking Engine on Scroll Metrics
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Calculations offset threshold window to detect entry points perfectly
            if (scrollPosition >= sectionTop - 220) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSectionId)) {
                link.classList.add('active');
            }
        });
    });
});

// 6. Optional Dynamic Entrance Animation Controller for ER&D Showcase Layer
const erdCards = document.querySelectorAll('.erd-card');
if(erdCards.length > 0) {
    const entranceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Introduce slight staggered transitions sequentially
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 60);
                entranceObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    erdCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        entranceObserver.observe(card);
    });
}