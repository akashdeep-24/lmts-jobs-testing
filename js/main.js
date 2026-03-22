/** 
 * Main UI Logic for LMT Jobs Portal 
 */

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        const isLight = body.classList.contains('light-theme');
        themeToggle.innerHTML = isLight ? '🌙 Dark' : '🌓 Light';
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // Simple Intersection Observer for fadeIn animation on cards
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fadeIn');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observer to dynamic elements after they render
    const observeNewElements = () => {
        document.querySelectorAll('.job-card, .feature-card, .prep-card').forEach(el => {
            observer.observe(el);
        });
    };

    // Watch for DOM changes to observe newly rendered items
    const mutationObserver = new MutationObserver(() => {
        observeNewElements();
    });

    mutationObserver.observe(document.getElementById('app-content'), {
        childList: true,
        subtree: true
    });

    observeNewElements(); // Initial call
});
