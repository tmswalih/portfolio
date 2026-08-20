document.addEventListener('DOMContentLoaded', () => {
    // 1. THEME TOGGLE FUNCTIONALITY
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyElement = document.body;

    // Check system preference or localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light') {
        bodyElement.classList.remove('dark-theme');
        bodyElement.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        bodyElement.classList.remove('light-theme');
        bodyElement.classList.add('dark-theme');
    } else {
        // Default to dark theme or system preference
        if (!systemPrefersDark) {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyElement.classList.contains('dark-theme')) {
            bodyElement.classList.remove('dark-theme');
            bodyElement.classList.add('light-theme');
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            bodyElement.classList.remove('light-theme');
            bodyElement.classList.add('dark-theme');
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // 2. MOBILE NAVIGATION DRAWER
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars-staggered');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
        }
    });

    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars-staggered');
        });
    });

    // 3. NAVIGATION LINK HIGHLIGHT ON SCROLL (INTERSECTION OBSERVER)
    const sections = document.querySelectorAll('section');
    const navOptions = {
        threshold: 0.3,
        rootMargin: "-75px 0px 0px 0px" // offset for sticky navbar height
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // 4. ANIMATE SKILLS PERCENTAGE BARS ON SCROLL
    const skillList = document.querySelector('.skills-list');
    const progressFills = document.querySelectorAll('.progress-fill');
    
    // Set width to 0% initially for animation
    progressFills.forEach(fill => {
        const targetWidth = fill.style.width;
        fill.setAttribute('data-target-width', targetWidth);
        fill.style.width = '0%';
    });

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressFills.forEach(fill => {
                    fill.style.width = fill.getAttribute('data-target-width');
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (skillList) {
        skillsObserver.observe(skillList);
    }

    // 5. CONTACT FORM MOCK SUBMISSION
    const contactForm = document.getElementById('portfolio-contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;

            // Mock network latency API request
            setTimeout(() => {
                const nameValue = document.getElementById('name').value;
                
                // Show feedback matching template inputs
                formFeedback.className = 'form-feedback-message success';
                formFeedback.textContent = `Thank you, ${nameValue}! Your message has been sent successfully.`;
                
                // Reset form fields
                contactForm.reset();
                
                // Reset button text
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 5000);
            }, 1200);
        });
    }
});
