document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-item');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        const icon = menuToggle.querySelector('span');
        icon.textContent = mobileMenu.classList.contains('active') ? 'close' : 'menu';
    }

    menuToggle.addEventListener('click', toggleMenu);

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // Navigation and Page Sections (SPA Behavior)
    const navItems = document.querySelectorAll('.nav-item, .mobile-item, .logo');
    const sections = document.querySelectorAll('.page-section');

    function navigateToSection(hash) {
        if (!hash || hash === '#') hash = '#home';
        
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active-section');
            // Reset animations
            const animatedElements = section.querySelectorAll('.fade-up');
            animatedElements.forEach(el => el.classList.remove('visible'));
        });

        // Show target section
        const targetSection = document.querySelector(hash);
        if (targetSection) {
            targetSection.classList.add('active-section');
            
            // Trigger animations for the new section
            setTimeout(() => {
                const animatedElements = targetSection.querySelectorAll('.fade-up');
                animatedElements.forEach(el => el.classList.add('visible'));
            }, 50);
        }

        // Update active nav links
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === hash) {
                item.classList.add('active');
            }
        });
        
        window.scrollTo(0, 0);
    }

    // Handle clicks on navigation links
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Only handle internal links
            const href = item.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                history.pushState(null, null, href);
                navigateToSection(href);
            }
        });
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', () => {
        navigateToSection(window.location.hash);
    });

    // Initialize initial route
    navigateToSection(window.location.hash || '#home');

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once animated
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial observer attachment for elements outside routing logic if needed
    // The routing logic handles the initial load animations now.

    // Modal Logic for Certificates
    const modal = document.getElementById('certModal');
    const viewCertBtns = document.querySelectorAll('.view-cert-btn');
    const closeModalBtn = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalCertTitle');

    viewCertBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const certTitle = btn.parentElement.querySelector('h3').textContent;
            modalTitle.textContent = certTitle;
            modal.classList.add('active');
        });
    });

    function closeModal() {
        modal.classList.remove('active');
    }

    closeModalBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
});
