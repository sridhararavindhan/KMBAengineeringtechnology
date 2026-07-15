// --- INITIALIZE APPLICATION LIFE-CYCLE EVENTS ---
document.addEventListener("DOMContentLoaded", function() {
    // Show alert notification popup 2 seconds after initialization
    setTimeout(function() {
        const popup = document.getElementById("viewSuggestionPopup");
        if (popup) {
            popup.classList.add("show-popup");
        }
    }, 2000);

    // Initialize Training Matrix Accordion Mechanics
    const accordionTriggers = document.querySelectorAll(".accordion-trigger");
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener("click", function() {
            const parentNode = this.parentElement;
            const isOpen = parentNode.classList.contains("open");
            
            // Close all active adjacent nodes
            document.querySelectorAll(".accordion-node").forEach(node => {
                node.classList.remove("open");
            });

            // Toggle state if original target was closed
            if (!isOpen) {
                parentNode.classList.add("open");
            }
        });
    });

    // Form Submissions Event Interceptor
    const contactForm = document.getElementById("terminalForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();
            alert("Thank you. Your request has been transmitted securely to our enterprise database.");
            contactForm.reset();
        });
    }
});

// --- CORE ROUTING ENGINE ---
function navigateTo(sectionId) {
    // Hide all web content components
    const sections = document.querySelectorAll(".web-section");
    sections.forEach(section => {
        section.classList.remove("active-section");
    });

    // Display targeted node structure
    const targetSection = document.getElementById(`${sectionId}-sec`);
    if (targetSection) {
        targetSection.classList.add("active-section");
    }

    // Balance active states across top layout nav links
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
        }
    });

    // Automatically adjust scroll orientation to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- CONTEXTUAL CROSS-ROUTING ENGINE (FOR DROPDOWN SUBHEADINGS) ---
function navigateToContextualTarget(sectionId, subLabel) {
    // 1. Direct standard page navigation sequence to section container
    navigateTo(sectionId);
    
    // Convert text labels into expected hyphenated element ID targets
    // Example: "Engineering R&D" -> "Engineering-R-D"
    const safeIdToken = subLabel.replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-').replace(/-$/, '').replace(/^-/, '');
    const elementLookupId = `context-${safeIdToken}`;
    
    // Clear existing highlight state patterns
    document.querySelectorAll('.context-highlight').forEach(el => {
        el.classList.remove('context-highlight');
    });

    // 2. Perform element focal micro-delay to let rendering stabilize
    setTimeout(() => {
        const targetElement = document.getElementById(elementLookupId);
        if (targetElement) {
            // Smoothly scroll the highlighted card asset directly into view
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Apply attention glow accent border effect
            targetElement.classList.add('context-highlight');
            
            // Auto open accordion node context if target resides inside an accordion
            if(targetElement.classList.contains('accordion-node')) {
                document.querySelectorAll(".accordion-node").forEach(node => node.classList.remove("open"));
                targetElement.classList.add('open');
            }
        }
    }, 350);
}

// --- OVERLAY PREVIEW NAV MENU TOGGLE ---
function toggleMobileMenu() {
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu) {
        mobileMenu.classList.toggle("open-menu");
    }
}

// --- BANNER ALERT POPUP CONTROLS ---
function closePopup() {
    const popup = document.getElementById("viewSuggestionPopup");
    if (popup) {
        popup.classList.remove("show-popup");
    }
}

function triggerAutoViewSwitch() {
    const container = document.getElementById("viewModeContainer");
    if (container) {
        if (container.style.maxWidth === "480px") {
            container.style.maxWidth = "100%";
            container.style.boxShadow = "none";
            document.getElementById("popupText").innerHTML = "Desktop visualization optimized. <span class='popup-link' onclick='triggerAutoViewSwitch()'>Switch to Mobile Layout?</span>";
        } else {
            container.style.maxWidth = "480px";
            container.style.margin = "0 auto";
            container.style.boxShadow = "0 0 50px rgba(0,0,0,0.15)";
            document.getElementById("popupText").innerHTML = "Mobile adaptive preview active. <span class='popup-link' onclick='triggerAutoViewSwitch()'>Reset to Desktop view?</span>";
        }
    }
}

// --- GEOGRAPHIC HEADQUARTERS SITE SELECTOR ---
function switchLcation(locationId) {
    // Reset selection tags
    const targetTabs = document.querySelectorAll(".loc-tab-btn");
    targetTabs.forEach(tab => tab.classList.remove("active"));
    
    const panels = document.querySelectorAll(".location-panel");
    panels.forEach(panel => panel.classList.remove("active-loc"));

    // Activate targeted contextual panel element
    const targetedPanel = document.getElementById(`loc-${locationId}`);
    if (targetedPanel) {
        targetedPanel.classList.add("active-loc");
    }

    // Retain active typography highlight on button trigger
    if (event && event.currentTarget) {
        event.currentTarget.classList.add("active");
    }
}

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
    .form-group {
    display: flex;
}

/* Adds space to the right of the first input only */
.form-group input:first-child {
    margin-right: 15px;
}