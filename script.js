/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Responsive Mobile Navbar
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // 2. Sticky Navbar on Scroll
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
            header.style.background = 'rgba(255, 255, 255, 0.85)';
        }
    });

    // 3. Search Bar Functionality
    const searchForm = document.getElementById('nav-search-form');
    const searchInput = document.getElementById('search-input');

    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                alert(`Search functionality triggered for: "${query}"\n(Backend search simulation)`);
                searchInput.value = '';
                if (navLinks.classList.contains('active')) {
                    mobileBtn.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            }
        });
    }

    // 4. Smooth Scrolling & Active Navigation Link
    const navItems = document.querySelectorAll('.nav-link');
    const currentPath = window.location.pathname;

    navItems.forEach(link => {
        // Active Link
        if (link.getAttribute('href') === currentPath.split('/').pop() || (currentPath === '/' && link.getAttribute('href') === 'index.html')) {
            navItems.forEach(n => n.classList.remove('active'));
            link.classList.add('active');
        }

        // Smooth Scroll for hash links
        link.addEventListener('click', function (e) {
            const target = this.getAttribute('href');
            if (target.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(target);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    if (navLinks.classList.contains('active')) {
                        mobileBtn.classList.remove('active');
                        navLinks.classList.remove('active');
                    }
                }
            }
        });
    });

    // 5. Counter Animation
    const counters = document.querySelectorAll('.stat-number');
    const animateCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const duration = 2000;
                const stepTime = Math.abs(Math.floor(duration / target));
                
                let current = 0;
                const increment = target / (duration / 16); 

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                };
                updateCounter();
                observer.unobserve(counter);
            }
        });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // 6. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.service-card, .stat-card, .about-preview-wrapper, .announcement-card');
    
    // Initial style for reveal elements
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    const revealOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealOnScroll, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 7. Back to Top Button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '&uarr;';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    Object.assign(backToTopBtn.style, {
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        width: '45px',
        height: '45px',
        backgroundColor: '#16a34a',
        color: '#ffffff',
        border: 'none',
        borderRadius: '50%',
        fontSize: '1.2rem',
        cursor: 'pointer',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        display: 'none',
        zIndex: '999',
        transition: 'all 0.3s ease'
    });
    
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    backToTopBtn.addEventListener('mouseover', () => { backToTopBtn.style.backgroundColor = '#14532d'; });
    backToTopBtn.addEventListener('mouseout', () => { backToTopBtn.style.backgroundColor = '#16a34a'; });

    // 8. Newsletter Popup (Local Storage)
    if (!localStorage.getItem('newsletterShown')) {
        setTimeout(() => {
            const popup = document.createElement('div');
            Object.assign(popup.style, {
                position: 'fixed',
                bottom: '20px',
                left: '20px',
                maxWidth: '350px',
                backgroundColor: '#ffffff',
                padding: '20px',
                borderRadius: '8px',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                zIndex: '1000',
                borderLeft: '4px solid #16a34a',
                transform: 'translateX(-120%)',
                transition: 'transform 0.5s ease-out'
            });

            popup.innerHTML = `
                <h4 style="margin: 0 0 10px; color: #14532d;">Stay Green, Jaipur! 🌱</h4>
                <p style="margin: 0 0 15px; font-size: 0.9rem; color: #4b5563;">Subscribe to our newsletter for the latest smart city waste management updates.</p>
                <div style="display: flex; gap: 10px;">
                    <a href="#newsletter" id="popup-subscribe" style="background: #16a34a; color: white; padding: 8px 12px; text-decoration: none; border-radius: 4px; font-size: 0.9rem;">Subscribe</a>
                    <button id="popup-close" style="background: none; border: 1px solid #e5e7eb; padding: 8px 12px; border-radius: 4px; cursor: pointer; font-size: 0.9rem;">Dismiss</button>
                </div>
            `;

            document.body.appendChild(popup);
            
            // Trigger animation
            requestAnimationFrame(() => {
                popup.style.transform = 'translateX(0)';
            });

            document.getElementById('popup-close').addEventListener('click', () => {
                popup.style.transform = 'translateX(-120%)';
                setTimeout(() => popup.remove(), 500);
                localStorage.setItem('newsletterShown', 'true');
            });

            document.getElementById('popup-subscribe').addEventListener('click', () => {
                popup.style.transform = 'translateX(-120%)';
                setTimeout(() => popup.remove(), 500);
                localStorage.setItem('newsletterShown', 'true');
            });

        }, 5000);
    }
});