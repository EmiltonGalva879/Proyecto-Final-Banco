/* ============================================
   BANCO STELLAR - JavaScript Functionality
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // 1. Sticky Navigation on Scroll
    // ============================================
    const navbar = document.getElementById('navbar');
    const heroSection = document.querySelector('.hero');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll(); // Initial check
    
    // ============================================
    // 2. Mobile Menu Toggle
    // ============================================
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    const overlay = document.getElementById('overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    
    function openMobileMenu() {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMobileMenu() {
        mobileMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    menuToggle.addEventListener('click', openMobileMenu);
    closeMenu.addEventListener('click', closeMobileMenu);
    overlay.addEventListener('click', closeMobileMenu);
    
    // Close mobile menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // ============================================
    // 3. Smooth Scroll for Navigation Links
    // ============================================
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Update active state
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // ============================================
    // 4. Scroll Animation - Fade in elements
    // ============================================
    const animateElements = document.querySelectorAll('[data-animate]');
    
    function checkAnimation() {
        const triggerBottom = window.innerHeight * 0.85;
        
        animateElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerBottom) {
                element.classList.add('animated');
            }
        });
    }
    
    // Initial check
    setTimeout(checkAnimation, 100);
    
    // Check on scroll
    window.addEventListener('scroll', checkAnimation);
    
    // ============================================
    // 5. Statistics Counter Animation
    // ============================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    
    function animateStats() {
        if (statsAnimated) return;
        
        const statsSection = document.querySelector('.statistics');
        const statsTop = statsSection.getBoundingClientRect().top;
        const triggerBottom = window.innerHeight * 0.9;
        
        if (statsTop < triggerBottom) {
            statsAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target;
                    }
                };
                
                updateCounter();
            });
        }
    }
    
    window.addEventListener('scroll', animateStats);
    
    // ============================================
    // 6. Contact Form Validation
    // ============================================
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    // Field references
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectSelect = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    
    // Error elements
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');
    
    // Validation functions
    function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
            nameError.textContent = 'Por favor ingresa tu nombre';
            nameInput.style.borderColor = '#e74c3c';
            return false;
        } else {
            nameError.textContent = '';
            nameInput.style.borderColor = '#e5e8ed';
            return true;
        }
    }
    
    function validateEmail() {
        const value = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (value === '') {
            emailError.textContent = 'Por favor ingresa tu correo electrónico';
            emailInput.style.borderColor = '#e74c3c';
            return false;
        } else if (!emailRegex.test(value)) {
            emailError.textContent = 'Por favor ingresa un correo válido';
            emailInput.style.borderColor = '#e74c3c';
            return false;
        } else {
            emailError.textContent = '';
            emailInput.style.borderColor = '#e5e8ed';
            return true;
        }
    }
    
    function validateSubject() {
        const value = subjectSelect.value;
        if (value === '') {
            subjectError.textContent = 'Por favor selecciona un asunto';
            subjectSelect.style.borderColor = '#e74c3c';
            return false;
        } else {
            subjectError.textContent = '';
            subjectSelect.style.borderColor = '#e5e8ed';
            return true;
        }
    }
    
    function validateMessage() {
        const value = messageInput.value.trim();
        if (value === '') {
            messageError.textContent = 'Por favor ingresa tu mensaje';
            messageInput.style.borderColor = '#e74c3c';
            return false;
        } else if (value.length < 10) {
            messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
            messageInput.style.borderColor = '#e74c3c';
            return false;
        } else {
            messageError.textContent = '';
            messageInput.style.borderColor = '#e5e8ed';
            return true;
        }
    }
    
    // Real-time validation on blur
    nameInput.addEventListener('blur', validateName);
    emailInput.addEventListener('blur', validateEmail);
    subjectSelect.addEventListener('blur', validateSubject);
    messageInput.addEventListener('blur', validateMessage);
    
    // Clear errors on input
    nameInput.addEventListener('input', () => {
        nameError.textContent = '';
        nameInput.style.borderColor = '#e5e8ed';
    });
    
    emailInput.addEventListener('input', () => {
        emailError.textContent = '';
        emailInput.style.borderColor = '#e5e8ed';
    });
    
    subjectSelect.addEventListener('change', () => {
        subjectError.textContent = '';
        subjectSelect.style.borderColor = '#e5e8ed';
    });
    
    messageInput.addEventListener('input', () => {
        messageError.textContent = '';
        messageInput.style.borderColor = '#e5e8ed';
    });
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate all fields
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();
        
        if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            
            // Simulate API call
            setTimeout(() => {
                formSuccess.classList.add('active');
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Enviar Mensaje</span><i class="fas fa-paper-plane"></i>';
                
                // Reset form
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.remove('active');
                }, 5000);
            }, 1500);
        }
    });
    
    // ============================================
    // 7. Active Navigation Link on Scroll
    // ============================================
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    
    // ============================================
    // 8. Initialize - Trigger animations for elements in view
    // ============================================
    setTimeout(checkAnimation, 300);
    
});