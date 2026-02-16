// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize music
    initMusic();
    
    // Create floating hearts
    createFloatingHearts();
    
    // Add scroll animations
    initScrollAnimations();
    
    // Add image interactions
    initImageInteractions();
    
    // Add message animations
    initMessageAnimations();
});

// Music functionality
function initMusic() {
    const audio = document.getElementById('backgroundMusic');
    const musicToggle = document.getElementById('musicToggle');
    let isPlaying = false;
    
    // Set volume
    audio.volume = 0.3;
    
    // Music toggle functionality
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            musicToggle.textContent = '🎵 تشغيل الموسيقى';
            musicToggle.classList.remove('playing');
        } else {
            audio.play();
            musicToggle.textContent = '⏸️ إيقاف الموسيقى';
            musicToggle.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });
    
    // Update button when audio ends
    audio.addEventListener('ended', function() {
        isPlaying = false;
        musicToggle.textContent = '🎵 تشغيل الموسيقى';
        musicToggle.classList.remove('playing');
    });
}

// Create floating hearts background
function createFloatingHearts() {
    const heartsContainer = document.createElement('div');
    heartsContainer.className = 'hearts';
    document.body.appendChild(heartsContainer);
    
    const heartSymbols = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.animationDelay = Math.random() * 6 + 's';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            
            heartsContainer.appendChild(heart);
        }, i * 200);
    }
}

// Scroll animations
function initScrollAnimations() {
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
    
    // Observe all messages and sections
    document.querySelectorAll('.message, .gallery, .final-message').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Image interactions
function initImageInteractions() {
    const imageItems = document.querySelectorAll('.image-item');
    
    imageItems.forEach(item => {
        // Add click event to enlarge image
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const overlay = document.createElement('div');
            overlay.className = 'image-modal';
            overlay.innerHTML = `
                <div class="modal-content">
                    <img src="${img.src}" alt="${img.alt}">
                    <button class="close-btn">&times;</button>
                </div>
            `;
            
            // Add modal styles
            overlay.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 1000;
                cursor: pointer;
            `;
            
            const modalContent = overlay.querySelector('.modal-content');
            modalContent.style.cssText = `
                position: relative;
                max-width: 90%;
                max-height: 90%;
            `;
            
            const modalImg = modalContent.querySelector('img');
            modalImg.style.cssText = `
                width: 100%;
                height: auto;
                border-radius: 10px;
            `;
            
            const closeBtn = overlay.querySelector('.close-btn');
            closeBtn.style.cssText = `
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 2rem;
                cursor: pointer;
            `;
            
            document.body.appendChild(overlay);
            
            // Close modal on click
            overlay.addEventListener('click', function() {
                document.body.removeChild(overlay);
            });
            
            closeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                document.body.removeChild(overlay);
            });
        });
    });
}

// Message animations
function initMessageAnimations() {
    const messages = document.querySelectorAll('.message');
    
    messages.forEach((message, index) => {
        // Add hover effect
        message.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.boxShadow = '0 12px 40px rgba(233, 30, 99, 0.3)';
        });
        
        message.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 8px 32px rgba(233, 30, 99, 0.2)';
        });
        
        // Add click to replay animation
        message.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = `fadeInUp 0.8s ease-out forwards`;
            }, 10);
        });
    });
}

// Add parallax effect to final message
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const finalMessage = document.querySelector('.final-message');
    const heartAnimation = document.querySelector('.heart-animation');
    
    if (finalMessage) {
        const rect = finalMessage.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const speed = 0.5;
            heartAnimation.style.transform = `translateY(${scrolled * speed}px)`;
        }
    }
});

// Add typing effect to title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect for title
const title = document.querySelector('.title');
if (title) {
    const originalText = title.textContent;
    typeWriter(title, originalText, 150);
}

// Add confetti effect for final message
function createConfetti() {
    const colors = ['#e91e63', '#c2185b', '#f8bbd0', '#fce4ec'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}%;
            top: -10px;
            opacity: ${Math.random() * 0.8 + 0.2};
            transform: rotate(${Math.random() * 360}deg);
            transition: all 2s ease-out;
            pointer-events: none;
            z-index: 999;
        `;
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.top = '100%';
            confetti.style.transform = `rotate(${Math.random() * 720}deg)`;
            confetti.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            document.body.removeChild(confetti);
        }, 2100);
    }
}

// Trigger confetti when final message is visible
const finalMessageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.confettiTriggered) {
            entry.target.dataset.confettiTriggered = 'true';
            createConfetti();
        }
    });
}, { threshold: 0.5 });

const finalMessage = document.querySelector('.final-message');
if (finalMessage) {
    finalMessageObserver.observe(finalMessage);
}
