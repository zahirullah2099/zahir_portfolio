    tailwind.config = {
        theme: {
        extend: {
        colors: {
        laravel: '#FF2D20',
    lardark: '#cc1f14',
    bg: '#0f0f0f',
    surface: '#1a1a1a',
    bdr: '#2a2a2a',
    muted: '#94a3b8',
          },
    fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
    inter: ['Inter', 'sans-serif'],
          },
        },
      },
    } 

/* ═══════════════════════════════════════
AOS — Initialize
═══════════════════════════════════════ */
window.addEventListener('load', () => {
    AOS.init({
        duration: 700,
        easing: 'ease-out-quart',
        once: true,
        offset: 80,
    });
});


    // section two code
/* ═══════════════════════════════════════
HERO — Typing Effect
═══════════════════════════════════════ */
window.addEventListener('load', () => {

    new Typed('#typed-text', {
        strings: [
            'PHP Developer',
            'Laravel Developer',
            'Frontend Developer',
            'UI/UX Enthusiast',
        ],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1800,
        startDelay: 500,
        loop: true,
        showCursor: false,
    });

});

const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

// Frosted glass on scroll
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
});

// Close mobile menu
function closeMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
}

// Active link on scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === id);
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            const isActive = link.getAttribute('href') === id;
            link.classList.toggle('bg-[rgba(255,45,32,0.12)]', isActive);
            link.classList.toggle('text-laravel', isActive);
            link.classList.toggle('text-muted', !isActive);
        });
    });
}, { threshold: 0.5 });

sections.forEach(sec => observer.observe(sec));

// Close on outside click
document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) closeMenu();
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
});


/* ═══════════════════════════════════════
   SERVICES — Scroll Reveal Animation
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    const srvEls = document.querySelectorAll('.srv-reveal');

    const srvObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('srv-visible');
                }, i * 120);
                srvObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    srvEls.forEach(el => srvObserver.observe(el));

});
// services section code end

// skills section code
window.addEventListener('load', () => {

    const skillSection = document.getElementById('skills');
    if (!skillSection) return;

    let animated = false;

    function animateBars() {
        if (animated) return;
        animated = true;

        // Animate bar fills
        document.querySelectorAll('.skill-fill').forEach((bar, i) => {
            const targetWidth = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = targetWidth + '%';
            }, i * 150);
        });

        // Animate percentage counters
        document.querySelectorAll('.skill-percent').forEach((el, i) => {
            const target = parseInt(el.getAttribute('data-percent'));
            setTimeout(() => {
                let count = 0;
                const step = Math.ceil(target / 50);
                const counter = setInterval(() => {
                    count += step;
                    if (count >= target) {
                        count = target;
                        clearInterval(counter);
                    }
                    el.textContent = count + '%';
                }, 25);
            }, i * 150);
        });
    }

    // Check if already visible on load
    const rect = skillSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        setTimeout(animateBars, 800);
    }

    // Also watch for scroll into view
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(animateBars, 800);
            }
        });
    }, { threshold: 0.1 });

    skillObserver.observe(skillSection);

});
// skills section code end

// project section start
/* ═══════════════════════════════════════
   PROJECTS — Filter Buttons
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    const filterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category');

                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });

        });
    });

});
//   project section end

// contact section start
/*   EMAILJS — Initialize
═══════════════════════════════════════ */
emailjs.init('2FAX-ay2QOBR-yB2G');
console.log('EmailJS initialized');

/* ═══════════════════════════════════════
   CONTACT — Form Validation & Submit
═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    const submitBtn = document.getElementById('contact-submit');
    const submitText = document.getElementById('submit-text');
    const submitIcon = document.getElementById('submit-icon');
    const submitSpinner = document.getElementById('submit-spinner');
    const successMsg = document.getElementById('contact-success');
    const errorMsg = document.getElementById('contact-error');

    if (!submitBtn) return;

    submitBtn.addEventListener('click', () => {

        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const subject = document.getElementById('contact-subject').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        // Hide previous messages
        successMsg.classList.add('hidden');
        successMsg.classList.remove('flex');
        errorMsg.classList.add('hidden');
        errorMsg.classList.remove('flex');

        // Validate all fields
        if (!name || !email || !subject || !message) {
            errorMsg.querySelector('p').textContent = 'Please fill in all fields before sending.';
            errorMsg.classList.remove('hidden');
            errorMsg.classList.add('flex');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorMsg.querySelector('p').textContent = 'Please enter a valid email address.';
            errorMsg.classList.remove('hidden');
            errorMsg.classList.add('flex');
            return;
        }

        // Loading state
        submitText.textContent = 'Sending...';
        submitIcon.classList.add('hidden');
        submitSpinner.classList.remove('hidden');
        submitBtn.disabled = true;

        // EmailJS send
        emailjs.send('service_697k7te', 'template_mxls6eg', {
            name: name,
            email: email,
            title: subject,
            message: message,
            time: new Date().toLocaleString(),
        })
            .then(() => {

                console.log('Email sent successfully!');
                // Success
                submitText.textContent = 'Send Message';
                submitIcon.classList.remove('hidden');
                submitSpinner.classList.add('hidden');
                submitBtn.disabled = false;

                successMsg.classList.remove('hidden');
                successMsg.classList.add('flex');

                // Clear form
                document.getElementById('contact-name').value = '';
                document.getElementById('contact-email').value = '';
                document.getElementById('contact-subject').value = '';
                document.getElementById('contact-message').value = '';

                // Hide success message after 5 seconds
                setTimeout(() => {
                    successMsg.classList.add('hidden');
                    successMsg.classList.remove('flex');
                }, 5000);

            })
            .catch((error) => {

                console.log('EmailJS error details:', error);
                // console.log('Error status:', error.status);
                // console.log('Error text:', error.text);
                // Error
                submitText.textContent = 'Send Message';
                submitIcon.classList.remove('hidden');
                submitSpinner.classList.add('hidden');
                submitBtn.disabled = false;

                errorMsg.querySelector('p').textContent = 'Something went wrong. Please try again.';
                errorMsg.classList.remove('hidden');
                errorMsg.classList.add('flex');

                console.error('EmailJS error:', error);

            });

    });

});

// contact section end

// footer section start 
document.addEventListener('DOMContentLoaded', () => {

    // Auto year in copyright
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

});

// Back to top — runs after full page load
window.addEventListener('load', () => {

    const backToTop = document.getElementById('back-to-top');

    console.log('Back to top button:', backToTop); // check this in console

    if (!backToTop) {
        console.error('back-to-top button NOT found — check your HTML id');
        return;
    }

    backToTop.addEventListener('click', () => {
        console.log('clicked!');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

});
// footer section end