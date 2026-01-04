document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Testimonials Slider ---
    // (Basic Implementation - can be expanded)
    const slides = document.querySelectorAll('.testimonial-slide');
    let currentSlide = 0;
    const nextBtn = document.getElementById('next-review');
    const prevBtn = document.getElementById('prev-review');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }

    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        });

        prevBtn.addEventListener('click', () => {
            currentSlide = (currentSlide - 1 + slides.length) % slides.length;
            showSlide(currentSlide);
        });
    }

    // --- Booking Form Logic ---
    const form = document.getElementById('booking-form');
    const steps = document.querySelectorAll('.form-step');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    
    let currentStep = 1;

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Validate current step
            if (!validateStep(currentStep)) return;
            
            // Move to next
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
            currentStep++;
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
            currentStep--;
            document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.add('active');
        });
    });

    function validateStep(step) {
        const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = stepEl.querySelectorAll('input, select');
        let valid = true;
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value) {
                valid = false;
                input.style.borderColor = 'red';
                setTimeout(() => input.style.borderColor = '#ddd', 2000);
            }
        });
        
        return valid;
    }

    // Handle Form Submit
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerText;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';
        
        // Mock API Call
        try {
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate delay
            
            // Success
            alert('Appointment Request Sent Successfully! We will contact you shortly to confirm.');
            form.reset();
            currentStep = 1;
            steps.forEach(s => s.classList.remove('active'));
            steps[0].classList.add('active');
            
        } catch (error) {
            alert('Something went wrong. Please try again or call us directly.');
            console.error(error);
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = originalText;
        }
    });

    // --- WhatsApp Widget ---
    const waToggle = document.getElementById('wa-toggle-btn');
    const waChatBox = document.getElementById('wa-chat-box');
    const closeWa = document.getElementById('close-wa-chat');
    const sendWa = document.getElementById('send-wa');
    const waMessageInput = document.getElementById('wa-message');

    waToggle.addEventListener('click', () => {
        waChatBox.classList.toggle('hidden');
    });

    closeWa.addEventListener('click', () => {
        waChatBox.classList.add('hidden');
    });

    sendWa.addEventListener('click', () => {
        const message = waMessageInput.value;
        const encodedMessage = encodeURIComponent(message);
        const phoneNumber = '91857183292'; // +91 857183292
        
        // Open WhatsApp
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
    });

    // Intersection Observer for Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    // Select elements to animate
    document.querySelectorAll('.service-card, .blog-card, .section-title').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

});
