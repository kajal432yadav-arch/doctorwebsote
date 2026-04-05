// Healix Hospital - Global Interactivity Script

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Glassmorphism Effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 15px -3px rgb(0 0 0 / 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });

    // 2. Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if(targetElement) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Simple Form Handling (if needed globally)
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('input', (e) => {
            // Real-time validation can be added here
        });
    });

    // 4. Back to Top Logic
    const backToTopBtn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn?.classList.add('visible');
        } else {
            backToTopBtn?.classList.remove('visible');
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 5. Check for Appointment History (Persistency)
    const toast = document.getElementById('appointmentToast');
    const toastContent = document.getElementById('toastContent');
    const savedBooking = localStorage.getItem('latestAppointment');

    if (toast && savedBooking) {
        const data = JSON.parse(savedBooking);
        toastContent.innerHTML = `<strong>${data.name}</strong>, your appointment for <strong>${data.date}</strong> at <strong>${data.time}</strong> is scheduled.`;
        setTimeout(() => {
            toast.style.display = 'block';
            lucide.createIcons();
        }, 1000);
    }
});

// Helper Function for Appointment Page - More Realistic
function handleAppointment(event) {
    event.preventDefault();
    const submitBtn = event.target.querySelector('button[type="submit"]');
    const form = document.querySelector('#appointmentForm');
    const successMsg = document.querySelector('#successMessage');

    // Show loading state
    submitBtn.innerHTML = '<i data-lucide="loader-2" class="animate-spin"></i> Processing...';
    submitBtn.disabled = true;
    lucide.createIcons();

    // Capture Data for Persistency
    const formData = new FormData(form);
    const appointmentData = Object.fromEntries(formData.entries());

    // Simulate "Real" API call
    setTimeout(() => {
        if(form && successMsg) {
            form.style.display = 'none';
            successMsg.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // Save to local storage to make it feel persistent
            localStorage.setItem('latestAppointment', JSON.stringify(appointmentData));
        }
    }, 1500);
}

// --- New Features Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Dark Mode Toggle
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check local storage for preference
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        body.classList.add('dark-theme');
        if(themeToggle) themeToggle.innerHTML = '<i data-lucide="sun"></i>';
    }

    if(themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            let theme = 'light';
            if (body.classList.contains('dark-theme')) {
                theme = 'dark';
                themeToggle.innerHTML = '<i data-lucide="sun"></i>';
            } else {
                themeToggle.innerHTML = '<i data-lucide="moon"></i>';
            }
            localStorage.setItem('theme', theme);
            lucide.createIcons(); // Re-initialize new icon
        });
    }

    // 1.5 Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.card, .doctor-card, .section-title, .hero-content, .hero-image');
    revealElements.forEach(el => el.classList.add('reveal'));
    
    setTimeout(() => { // slight delay so initial load elements don't pop strangely
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        revealElements.forEach(el => revealObserver.observe(el));
    }, 100);

    // 2. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // 3. Stats Counter Animation
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.querySelector('.stats-section');
    
    if (counters.length > 0 && statsSection) {
        let hasAnimated = false;
        
        const animateCounters = () => {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                updateCounter();
            });
        };

        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasAnimated) {
                animateCounters();
                hasAnimated = true;
            }
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // 4. Chatbot Widget
    const chatToggle = document.getElementById('chatToggle');
    const chatContainer = document.getElementById('chatContainer');
    const closeChat = document.getElementById('closeChat');
    const sendChat = document.getElementById('sendChat');
    const chatInput = document.getElementById('chatInput');
    const chatBody = document.getElementById('chatBody');

    if(chatToggle && chatContainer) {
        chatToggle.addEventListener('click', () => {
            chatContainer.classList.toggle('active');
        });

        closeChat.addEventListener('click', () => {
            chatContainer.classList.remove('active');
        });

        const handleSend = () => {
            const msg = chatInput.value.trim();
            if (msg) {
                // Append User Message
                const msgEl = document.createElement('div');
                msgEl.className = 'chat-msg sent';
                msgEl.innerText = msg;
                chatBody.appendChild(msgEl);
                chatInput.value = '';
                chatBody.scrollTop = chatBody.scrollHeight;

                // Simulate Bot Response
                setTimeout(() => {
                    const replyEl = document.createElement('div');
                    replyEl.className = 'chat-msg received';
                    replyEl.innerText = 'Thank you for reaching out. A representative will be with you shortly.';
                    chatBody.appendChild(replyEl);
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1000);
            }
        };

        sendChat.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
});
