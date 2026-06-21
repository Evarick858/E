// Smooth scroll animations
document.addEventListener('DOMContentLoaded', () => {
    // Add scroll animations for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections except hero
    const sections = document.querySelectorAll('.profile-section, .mlbb-section, .social-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });

    // Smooth scroll for scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('.profile-section').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Add hover effect to social links
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });

    // Add dynamic glow effect on mouse move for hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        document.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            const glowIntensity = Math.max(0.3, 1 - Math.sqrt(x * x + y * y) / 2);
            heroTitle.style.textShadow = `
                0 0 ${10 * glowIntensity}px rgba(0, 217, 255, ${0.5 * glowIntensity}),
                0 0 ${20 * glowIntensity}px rgba(0, 217, 255, ${0.5 * glowIntensity}),
                0 0 ${40 * glowIntensity}px rgba(0, 217, 255, ${0.5 * glowIntensity}),
                0 0 ${80 * glowIntensity}px rgba(0, 217, 255, ${0.3 * glowIntensity})
            `;
        });
    }
});
