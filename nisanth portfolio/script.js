// DOM Elements
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.getElementById('theme-toggle');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeTheme();
    initializeNavigation();
    initializeScrollEffects();
    initializeProjectFilters();
    initializeContactForm();
    initializeAnimations();
});

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
}

// Navigation
function initializeNavigation() {
    navToggle.addEventListener('click', toggleMobileMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

// Scroll Effects
function initializeScrollEffects() {
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        handleBackToTopButton();
        updateActiveNavLink();
    });
}

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.style.background = document.documentElement.getAttribute('data-theme') === 'dark' 
            ? 'rgba(17, 24, 39, 0.98)' 
            : 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = document.documentElement.getAttribute('data-theme') === 'dark'
            ? 'rgba(17, 24, 39, 0.95)'
            : 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

function handleBackToTopButton() {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// Back to Top
backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Project Filters
function initializeProjectFilters() {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category').includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Contact Form
function initializeContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const formObject = {};
            formData.forEach((value, key) => {
                formObject[key] = value;
            });
            
            // Here you would normally send the data to a server
            console.log('Form submitted:', formObject);
            
            // Show success message
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Download Resume
document.getElementById('download-resume').addEventListener('click', function(e) {
    e.preventDefault();
    // Create a sample resume download
    showNotification('Resume download started!', 'success');
    
    // You would normally link to an actual resume file
    setTimeout(() => {
        const resumeContent = `
NISHANTH R
UI/UX Designer | Full Stack Web Developer | B.Tech CSE Student

CONTACT:
Phone: 9342073334
Email: nishanthnishanth49592@gmail.com
Location: Viralimalai, Tamil Nadu
LinkedIn: linkedin.com/in/nishanth-r-752813248
GitHub: github.com/Nishanth49592

EDUCATION:
SRM Institute of Science and Technology (SRM Trichy)
B.Tech – Computer Science and Engineering | 2023 – 2027 | CGPA: 8.15

CREA Matriculation Higher Secondary School
Higher Secondary (12th – State Board) | 2023 | Percentage: 71%

SKILLS:
UI/UX Design: Figma, Canva, Adobe XD, Wireframing, Prototyping, UX Research
Development: HTML, CSS, JavaScript, React.js, Node.js, MongoDB
Core: Data Structures, Mathematics, Statistics, Probability, Linear Algebra

PROJECTS:
• ScholarFlow – Academic Publication Management System (UI/UX + Full Stack)
• TSRM Coming Soon Page – Landing UI (UI/UX + Frontend Development)
• Automatic Real-Time Dam Monitoring using IoT and GSM Module (IoT Developer)

ACHIEVEMENTS:
• Finalist – Agam 8.0 OLA International Management Fest (2025)
• Paper Published in IEEE
• Academic Excellence: 8.15 CGPA
• Active Member of ACM Club at SRM Trichy

CAREER OBJECTIVE:
Seeking internships in UI/UX Design, Full Stack Development, and Web Development.
        `;
        
        const blob = new Blob([resumeContent], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Nishanth_R_Resume.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }, 1000);
});

// Animations on Scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll(
        '.skill-category, .service-card, .project-card, .achievement-card, .cert-card, .timeline-item'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Typing Effect for Hero Title
function typeWriter() {
    const text = "Nishanth R";
    const heroTitle = document.querySelector('.hero-title');
    let index = 0;
    
    function type() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    // Clear title and start typing
    if (heroTitle) {
        heroTitle.textContent = '';
        type();
    }
}

// Initialize typing effect when page loads
window.addEventListener('load', typeWriter);

// Certificate View Handlers
document.querySelectorAll('.cert-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const certTitle = this.closest('.cert-card').querySelector('h4').textContent;
        const certCard = this.closest('.cert-card');
        
        // Define certificate file mappings
        const certFiles = {
            'Intro to Software Development Workshop - NIT Trichy': 'certificates/workshop_cenrtdicate.jpeg',
            'Sparks IEEE Conference': 'certificates/Certificates - SPARK-92 (1).pdf',
            'AWS Academy Cloud Foundations': 'certificates/AWS_Academy_Graduate___AWS_Academy_Cloud_Foundations_Badge20250127-28-769w4j.pdf'
        };
        
        // Check if certificate file exists and open it
        if (certFiles[certTitle]) {
            // Open certificate in new tab
            const link = document.createElement('a');
            link.href = certFiles[certTitle];
            link.target = '_blank';
            link.click();
            showNotification(`Opening certificate: ${certTitle}`, 'success');
        } else {
            // For other certificates, show placeholder message
            showNotification(`Certificate not yet uploaded: ${certTitle}`, 'info');
        }
    });
});

// Smooth reveal for stats
function animateStats() {
    const stats = document.querySelectorAll('.stat-card');
    
    stats.forEach((stat, index) => {
        setTimeout(() => {
            stat.style.opacity = '1';
            stat.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Initialize stats animation when hero section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    statsObserver.observe(heroSection);
}

// Add hover effect to project cards
projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Parallax effect for hero section
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Console welcome message
console.log('%c Welcome to Nishanth R Portfolio! ', 'background: #2563eb; color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
console.log('%c Built with HTML, CSS, and JavaScript ', 'background: #10b981; color: white; font-size: 14px; padding: 8px; border-radius: 5px;');
