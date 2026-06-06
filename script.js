// Birthday Animation Controller
class BirthdayController {
    constructor() {
        this.isLoaded = false;
        this.candlesBlown = false;
        this.celebrationActive = false;
        this.particles = [];
        this.confettiPieces = [];
        this.fireworks = [];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.createParticles();
        this.startAnimationLoop();
        this.handleLoading();
    }

    handleLoading() {
        const loadingScreen = document.getElementById('loadingScreen');
        
        // Simulate loading time
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            this.isLoaded = true;
            this.startBackgroundAnimations();
        }, 3000);
    }

    setupEventListeners() {
        const blowButton = document.getElementById('blowButton');
        const celebrateButton = document.getElementById('celebrateButton');

        blowButton.addEventListener('click', () => this.blowCandles());
        celebrateButton.addEventListener('click', () => this.startCelebration());

        // Keyboard interactions
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.blowCandles();
            } else if (e.code === 'Enter') {
                e.preventDefault();
                this.startCelebration();
            }
        });

        // Mouse interactions for cake
        const cake = document.querySelector('.cake');
        cake.addEventListener('mouseenter', () => this.hoverCake());
        cake.addEventListener('mouseleave', () => this.unhoverCake());

        // Touch support for mobile
        blowButton.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.blowCandles();
        });

        celebrateButton.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.startCelebration();
        });
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
            
            // Random colors for particles
            const colors = ['#fff', '#ffeb3b', '#ff6b6b', '#4ecdc4', '#45b7d1', '#f093fb'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = `radial-gradient(circle, ${color}, transparent)`;
            
            particlesContainer.appendChild(particle);
            this.particles.push(particle);
        }
    }

    startBackgroundAnimations() {
        // Add subtle background effects
        this.animateParticles();
        this.createFloatingElements();
    }

    animateParticles() {
        this.particles.forEach((particle, index) => {
            setTimeout(() => {
                particle.style.animation = `particleFloat ${Math.random() * 4 + 4}s linear infinite`;
            }, index * 100);
        });
    }

    createFloatingElements() {
        const floatingElements = ['✨', '🎈', '🎊', '⭐', '🌟', '💫'];
        
        setInterval(() => {
            if (this.isLoaded && !this.celebrationActive) {
                const element = document.createElement('div');
                element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
                element.style.position = 'fixed';
                element.style.left = Math.random() * 100 + '%';
                element.style.top = '100%';
                element.style.fontSize = '2rem';
                element.style.zIndex = '5';
                element.style.pointerEvents = 'none';
                element.style.animation = 'particleFloat 6s linear forwards';
                
                document.body.appendChild(element);
                
                setTimeout(() => {
                    if (element.parentNode) {
                        element.parentNode.removeChild(element);
                    }
                }, 6000);
            }
        }, 3000);
    }

    hoverCake() {
        const cake = document.querySelector('.cake');
        cake.style.transform = 'scale(1.05) rotateY(5deg)';
        cake.style.transition = 'transform 0.3s ease';
        
        // Add glow effect
        const layers = document.querySelectorAll('.cake-layer');
        layers.forEach(layer => {
            layer.style.boxShadow = '0 10px 40px rgba(0,0,0,0.3), 0 0 30px rgba(255,255,255,0.5)';
        });
    }

    unhoverCake() {
        const cake = document.querySelector('.cake');
        cake.style.transform = 'scale(1) rotateY(0deg)';
        
        const layers = document.querySelectorAll('.cake-layer');
        layers.forEach(layer => {
            layer.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
        });
    }

    blowCandles() {
        if (this.candlesBlown) return;
        
        this.candlesBlown = true;
        const flames = document.querySelectorAll('.flame');
        const blowButton = document.getElementById('blowButton');
        
        // Play blow sound effect (if audio file exists)
        this.playSound('blowSound');
        
        // Animate candles being blown out
        flames.forEach((flame, index) => {
            setTimeout(() => {
                flame.classList.add('blown-out');
                this.createSmokeEffect(flame);
            }, index * 200);
        });
        
        // Update button
        blowButton.textContent = '🕯️ Candles Blown!';
        blowButton.style.background = 'linear-gradient(45deg, #95a5a6, #7f8c8d)';
        blowButton.disabled = true;
        
        // Create wish effect
        setTimeout(() => {
            this.createWishEffect();
        }, 1000);
    }

    createSmokeEffect(flame) {
        const smoke = document.createElement('div');
        smoke.style.position = 'absolute';
        smoke.style.top = flame.offsetTop + 'px';
        smoke.style.left = flame.offsetLeft + 'px';
        smoke.style.width = '2px';
        smoke.style.height = '20px';
        smoke.style.background = 'linear-gradient(to top, rgba(128,128,128,0.8), transparent)';
        smoke.style.borderRadius = '1px';
        smoke.style.animation = 'smokeRise 2s ease-out forwards';
        smoke.style.zIndex = '20';
        
        const candleContainer = flame.closest('.candle');
        candleContainer.appendChild(smoke);
        
        setTimeout(() => {
            if (smoke.parentNode) {
                smoke.parentNode.removeChild(smoke);
            }
        }, 2000);
        
        // Add smoke rise animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes smokeRise {
                0% {
                    opacity: 0.8;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-30px) scale(2);
                }
            }
        `;
        document.head.appendChild(style);
    }

    createWishEffect() {
        const wishText = document.createElement('div');
        wishText.textContent = '✨ Make a wish! ✨';
        wishText.style.position = 'fixed';
        wishText.style.top = '50%';
        wishText.style.left = '50%';
        wishText.style.transform = 'translate(-50%, -50%)';
        wishText.style.fontSize = '2.5rem';
        wishText.style.color = '#fff';
        wishText.style.fontFamily = "'Dancing Script', cursive";
        wishText.style.textShadow = '0 0 20px rgba(255,255,255,0.8)';
        wishText.style.zIndex = '1000';
        wishText.style.animation = 'wishAppear 3s ease-out forwards';
        
        document.body.appendChild(wishText);
        
        const wishStyle = document.createElement('style');
        wishStyle.textContent = `
            @keyframes wishAppear {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                50% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.2);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(1);
                }
            }
        `;
        document.head.appendChild(wishStyle);
        
        setTimeout(() => {
            if (wishText.parentNode) {
                wishText.parentNode.removeChild(wishText);
            }
        }, 3000);
    }

    startCelebration() {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        const celebrateButton = document.getElementById('celebrateButton');
        const body = document.body;
        
        // Play celebration sound
        this.playSound('celebrateSound');
        
        // Add celebration mode class
        body.classList.add('celebration-mode');
        
        // Update button
        celebrateButton.textContent = '🎉 Celebrating!';
        celebrateButton.style.background = 'linear-gradient(45deg, #f093fb, #f5576c)';
        
        // Start confetti
        this.createConfetti();
        
        // Start fireworks
        this.createFireworks();
        
        // Create celebration message
        this.showCelebrationMessage();
        
        // Auto-stop celebration after 10 seconds
        setTimeout(() => {
            this.stopCelebration();
        }, 10000);
    }

    createConfetti() {
        const confettiContainer = document.getElementById('confetti');
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f093fb', '#feca57', '#ff9ff3'];
        const shapes = ['square', 'circle', 'triangle'];
        
        const confettiInterval = setInterval(() => {
            if (!this.celebrationActive) {
                clearInterval(confettiInterval);
                return;
            }
            
            for (let i = 0; i < 10; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti-piece';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
                
                // Random shapes
                const shape = shapes[Math.floor(Math.random() * shapes.length)];
                if (shape === 'circle') {
                    confetti.style.borderRadius = '50%';
                } else if (shape === 'triangle') {
                    confetti.style.width = '0';
                    confetti.style.height = '0';
                    confetti.style.borderLeft = '5px solid transparent';
                    confetti.style.borderRight = '5px solid transparent';
                    confetti.style.borderBottom = `10px solid ${colors[Math.floor(Math.random() * colors.length)]}`;
                    confetti.style.backgroundColor = 'transparent';
                }
                
                confettiContainer.appendChild(confetti);
                this.confettiPieces.push(confetti);
                
                // Remove after animation
                setTimeout(() => {
                    if (confetti.parentNode) {
                        confetti.parentNode.removeChild(confetti);
                    }
                }, 3000);
            }
        }, 200);
    }

    createFireworks() {
        const fireworksContainer = document.getElementById('fireworks');
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f093fb', '#feca57', '#ff9ff3'];
        
        const fireworksInterval = setInterval(() => {
            if (!this.celebrationActive) {
                clearInterval(fireworksInterval);
                return;
            }
            
            // Create firework explosion
            const centerX = Math.random() * window.innerWidth;
            const centerY = Math.random() * (window.innerHeight * 0.6) + 50;
            
            for (let i = 0; i < 20; i++) {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.left = centerX + 'px';
                firework.style.top = centerY + 'px';
                firework.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                
                const angle = (Math.PI * 2 * i) / 20;
                const distance = Math.random() * 100 + 50;
                const endX = centerX + Math.cos(angle) * distance;
                const endY = centerY + Math.sin(angle) * distance;
                
                firework.style.animation = `fireworkExplode 1.5s ease-out forwards`;
                firework.style.setProperty('--end-x', endX + 'px');
                firework.style.setProperty('--end-y', endY + 'px');
                
                fireworksContainer.appendChild(firework);
                
                setTimeout(() => {
                    if (firework.parentNode) {
                        firework.parentNode.removeChild(firework);
                    }
                }, 1500);
            }
        }, 1000);
    }

    showCelebrationMessage() {
        const messages = [
            "🎉 Happy Birthday! 🎉",
            "🎂 Hope your day is amazing! 🎂",
            "✨ Wishing you joy and happiness! ✨",
            "🎈 Celebrate in style! 🎈",
            "🌟 You're absolutely wonderful! 🌟"
        ];
        
        const message = messages[Math.floor(Math.random() * messages.length)];
        const messageEl = document.createElement('div');
        messageEl.textContent = message;
        messageEl.style.position = 'fixed';
        messageEl.style.top = '20%';
        messageEl.style.left = '50%';
        messageEl.style.transform = 'translateX(-50%)';
        messageEl.style.fontSize = '3rem';
        messageEl.style.color = '#fff';
        messageEl.style.fontFamily = "'Dancing Script', cursive";
        messageEl.style.textShadow = '0 0 30px rgba(255,255,255,0.8)';
        messageEl.style.zIndex = '1002';
        messageEl.style.animation = 'celebrationMessageBounce 2s ease-in-out infinite';
        
        const messageStyle = document.createElement('style');
        messageStyle.textContent = `
            @keyframes celebrationMessageBounce {
                0%, 100% {
                    transform: translateX(-50%) scale(1) rotate(0deg);
                }
                25% {
                    transform: translateX(-50%) scale(1.1) rotate(2deg);
                }
                75% {
                    transform: translateX(-50%) scale(1.1) rotate(-2deg);
                }
            }
        `;
        document.head.appendChild(messageStyle);
        
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 8000);
    }

    stopCelebration() {
        this.celebrationActive = false;
        const body = document.body;
        const celebrateButton = document.getElementById('celebrateButton');
        
        body.classList.remove('celebration-mode');
        celebrateButton.textContent = '🎉 Celebrate Again!';
        celebrateButton.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
        
        // Clean up confetti and fireworks
        const confettiContainer = document.getElementById('confetti');
        const fireworksContainer = document.getElementById('fireworks');
        
        while (confettiContainer.firstChild) {
            confettiContainer.removeChild(confettiContainer.firstChild);
        }
        
        while (fireworksContainer.firstChild) {
            fireworksContainer.removeChild(fireworksContainer.firstChild);
        }
    }

    playSound(soundId) {
        const audio = document.getElementById(soundId);
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => {
                // Handle autoplay restrictions
                console.log('Audio play failed:', e);
            });
        }
    }

    startAnimationLoop() {
        const animate = () => {
            if (this.isLoaded) {
                this.updateAnimations();
            }
            requestAnimationFrame(animate);
        };
        animate();
    }

    updateAnimations() {
        // Update any frame-based animations here
        // This method runs every frame for smooth animations
        
        // Example: Update particle positions, flame flicker variations, etc.
        const flames = document.querySelectorAll('.flame:not(.blown-out)');
        flames.forEach(flame => {
            const randomScale = 0.9 + Math.random() * 0.2;
            const randomRotate = -2 + Math.random() * 4;
            flame.style.transform = `translateX(-50%) scale(${randomScale}) rotate(${randomRotate}deg)`;
        });
    }

    // Utility method to create custom animations
    createCustomAnimation(element, keyframes, duration = 1000, easing = 'ease') {
        return element.animate(keyframes, {
            duration: duration,
            easing: easing,
            fill: 'forwards'
        });
    }

    // Method to add screen shake effect
    screenShake(duration = 500) {
        const body = document.body;
        const originalTransform = body.style.transform;
        
        const shakeAnimation = [
            { transform: 'translate(0)' },
            { transform: 'translate(-2px, 2px)' },
            { transform: 'translate(2px, -2px)' },
            { transform: 'translate(-2px, -2px)' },
            { transform: 'translate(2px, 2px)' },
            { transform: 'translate(0)' }
        ];
        
        const animation = body.animate(shakeAnimation, {
            duration: duration,
            iterations: 3
        });
        
        animation.onfinish = () => {
            body.style.transform = originalTransform;
        };
    }
}

// Initialize the birthday controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const birthdayController = new BirthdayController();
    
    // Make it globally accessible for debugging
    window.birthdayController = birthdayController;
    
    // Add some fun easter eggs
    let konami = [];
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // Up Up Down Down Left Right Left Right B A
    
    document.addEventListener('keydown', (e) => {
        konami.push(e.keyCode);
        konami = konami.slice(-10);
        
        if (konami.join('') === konamiCode.join('')) {
            // Easter egg: Super celebration mode
            birthdayController.screenShake(1000);
            setTimeout(() => {
                birthdayController.startCelebration();
            }, 500);
        }
    });
    
    // Add double-click easter egg on cake
    const cake = document.querySelector('.cake');
    let clickCount = 0;
    
    cake.addEventListener('click', () => {
        clickCount++;
        setTimeout(() => {
            if (clickCount === 2) {
                // Double click detected
                birthdayController.createWishEffect();
            }
            clickCount = 0;
        }, 300);
    });
});

// Additional utility functions for enhanced interactions
function createRainbowText(element) {
    const text = element.textContent;
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    
    element.innerHTML = text.split('').map((char, index) => {
        const color = colors[index % colors.length];
        return `<span style="color: ${color}; animation: rainbow-pulse 2s ease-in-out infinite; animation-delay: ${index * 0.1}s">${char}</span>`;
    }).join('');
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rainbow-pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
    `;
    document.head.appendChild(style);
}

// Performance optimization: Throttle function for scroll/resize events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}