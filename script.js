// BIRTHDAY + FLOWERS COMBINED
document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const screenFlower = document.getElementById('screenFlower');
    const screenMessage = document.getElementById('screenMessage');
    const flowerNextBtn = document.getElementById('flowerNextBtn');
    const replayBtn = document.getElementById('replayBtn');
    const confettiBox = document.getElementById('confettiBox');
    const starsContainer = document.getElementById('stars');
    const floatingHearts = document.getElementById('floatingHearts');
    const flowerTitleEl = document.getElementById('flowerTitle');

    // Messages - dari flower langsung ke pesan HBD
    const MESSAGES = [
        "Maaf banget telat ngucapinnya, jadi H+1 😭 harusnya tanggal 29.",
        "Semoga kamu sehat, bahagia, dan selalu dikelilingi orang-orang baik yaaa.",
        "Wish you all the best yaaa ✨💫"
    ];

    // State
    let messageTyped = false;

    // Start flower animation after 1 second
    setTimeout(() => {
        document.body.classList.remove("not-loaded");
        // Type flower title - Happy Birthday on scene 1
        const titleText = 'Happy Birthday! 🎂';
        let i = 0;
        function typeTitle() {
            if (i < titleText.length) {
                flowerTitleEl.innerHTML += titleText.charAt(i);
                i++;
                setTimeout(typeTitle, 150);
            }
        }
        typeTitle();
    }, 1000);

    // Create Stars for birthday screens (only if container exists)
    function createStars() {
        const starsContainer = document.getElementById('stars');
        if (!starsContainer) return;
        for (let i = 0; i < 60; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.width = (1 + Math.random() * 2) + 'px';
            star.style.height = star.style.width;
            star.style.animationDelay = Math.random() * 3 + 's';
            starsContainer.appendChild(star);
        }
    }
    createStars();

    // Create Shooting Stars for premium message screen
    function createShootingStar() {
        const shootingStars = document.getElementById('shootingStars');
        if (!shootingStars) return;

        const star = document.createElement('div');
        star.className = 'shooting-star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 50 + '%';
        star.style.cssText += `
            position: absolute;
            width: 100px;
            height: 2px;
            background: linear-gradient(90deg, rgba(255,255,255,0), #fff, rgba(255,255,255,0));
            border-radius: 50%;
            transform: rotate(-45deg);
            animation: shootingStar 1.5s linear forwards;
        `;
        shootingStars.appendChild(star);
        setTimeout(() => star.remove(), 1500);
    }
    // Create shooting stars periodically
    setInterval(createShootingStar, 4000);

    // Create Magical Particles for flower screen
    const magicalParticles = document.getElementById('magicalParticles');
    function createMagicParticle() {
        const colors = [
            'radial-gradient(circle, #fff 0%, #ff69b4 50%, #ff1493 100%)',
            'radial-gradient(circle, #fff 0%, #dda0dd 50%, #da70d6 100%)',
            'radial-gradient(circle, #fff 0%, #87ceeb 50%, #00bfff 100%)',
            'radial-gradient(circle, #fff 0%, #ffd700 50%, #ffa500 100%)',
            'radial-gradient(circle, #fff 0%, #98fb98 50%, #00fa9a 100%)'
        ];
        const particle = document.createElement('div');
        particle.className = 'magic-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (3 + Math.random() * 5) + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = (8 + Math.random() * 6) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.boxShadow = `0 0 ${5 + Math.random() * 10}px currentColor`;
        magicalParticles.appendChild(particle);
        setTimeout(() => particle.remove(), 15000);
    }

    // Create initial particles
    for (let i = 0; i < 15; i++) {
        setTimeout(createMagicParticle, i * 200);
    }
    // Keep creating particles
    setInterval(createMagicParticle, 800);

    // Create Fireflies
    function createFirefly() {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';
        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';
        firefly.style.animationDuration = (1.5 + Math.random() * 2) + 's';
        firefly.style.animationDelay = Math.random() + 's';

        // Random floating movement
        const moveX = (Math.random() - 0.5) * 200;
        const moveY = (Math.random() - 0.5) * 200;
        firefly.animate([
            { transform: 'translate(0, 0)' },
            { transform: `translate(${moveX}px, ${moveY}px)` }
        ], {
            duration: 4000 + Math.random() * 3000,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });

        magicalParticles.appendChild(firefly);
        setTimeout(() => firefly.remove(), 20000);
    }

    // Create initial fireflies
    for (let i = 0; i < 10; i++) {
        setTimeout(createFirefly, i * 500);
    }
    // Keep creating fireflies
    setInterval(createFirefly, 2000);

    // Floating Hearts
    function createFloatingHeart() {
        const hearts = ['💕', '💖', '💗', '❤️', '💓', '💞'];
        const heart = document.createElement('div');
        heart.className = 'float-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (1 + Math.random()) + 'rem';
        heart.style.animationDuration = (10 + Math.random() * 5) + 's';
        floatingHearts.appendChild(heart);
        setTimeout(() => heart.remove(), 15000);
    }
    setInterval(createFloatingHeart, 3000);

    // Confetti
    function launchConfetti(count = 80) {
        const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6', '#ff9ff3', '#00d2d3', '#fff'];
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                const c = document.createElement('div');
                c.className = 'confetti';
                c.style.left = Math.random() * 100 + '%';
                c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                c.style.width = (6 + Math.random() * 8) + 'px';
                c.style.height = c.style.width;
                c.style.animationDuration = (2.5 + Math.random() * 2) + 's';
                c.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
                confettiBox.appendChild(c);
                setTimeout(() => c.remove(), 4000);
            }, i * 15);
        }
    }
    // Sparkle
    function createSparkle(x, y, count = 6) {
        const emojis = ['✨', '⭐', '💖', '💫', '🌟'];
        for (let i = 0; i < count; i++) {
            const s = document.createElement('div');
            s.className = 'sparkle';
            s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            s.style.left = (x + (Math.random() - 0.5) * 60) + 'px';
            s.style.top = (y + (Math.random() - 0.5) * 60) + 'px';
            s.style.fontSize = (1 + Math.random() * 0.5) + 'rem';
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 700);
        }
    }

    // Typewriter
    function typeWriter(el, text, speed = 45, cb) {
        let i = 0; el.textContent = '';
        function type() {
            if (i < text.length) {
                el.textContent += text.charAt(i);
                i++; setTimeout(type, speed);
            } else if (cb) cb();
        }
        type();
    }

    function typeMessages() {
        if (messageTyped) return;
        messageTyped = true;
        const m1 = document.getElementById('cardMsg1');
        const m2 = document.getElementById('cardMsg2');
        const m3 = document.getElementById('cardMsg3');
        typeWriter(m1, MESSAGES[0], 35, () => {
            setTimeout(() => typeWriter(m2, MESSAGES[1], 35, () => {
                setTimeout(() => typeWriter(m3, MESSAGES[2], 45), 200);
            }), 200);
        });
    }

    // Screen transitions with smooth effect
    function showScreen(screen) {
        const currentScreen = document.querySelector('.screen.active');
        if (currentScreen) {
            currentScreen.classList.add('fade-out');
            setTimeout(() => {
                currentScreen.classList.remove('active', 'fade-out');
                screen.classList.add('active', 'fade-in');
                setTimeout(() => screen.classList.remove('fade-in'), 700);
            }, 600); // Match sceneExit duration
        } else {
            screen.classList.add('active');
        }
    }

    // Flower Next Button -> Go directly to Message Screen
    flowerNextBtn.addEventListener('click', () => {
        showScreen(screenMessage);
        launchConfetti(100);

        // Type the title "HBD yh saaa" on scene 2
        const scene2Title = document.querySelector('.title-text');
        if (scene2Title) {
            scene2Title.textContent = '';
            const titleText = 'HBD yh saaa 🥳';
            let i = 0;
            function typeScene2Title() {
                if (i < titleText.length) {
                    scene2Title.textContent += titleText.charAt(i);
                    i++;
                    setTimeout(typeScene2Title, 100);
                }
            }
            setTimeout(typeScene2Title, 600);
        }

        // Start typing messages after transition
        setTimeout(() => {
            typeMessages();
        }, 1200);
    });

    // Emoji burst animation
    function showEmojis() {
        const emojis = ['🎉', '🎊', '🥳', '✨', '💖', '🎂', '🌟', '💫'];
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const e = document.createElement('div');
                e.className = 'sparkle';
                e.textContent = emojis[Math.floor(Math.random() * emojis.length)];
                e.style.left = Math.random() * window.innerWidth + 'px';
                e.style.top = Math.random() * window.innerHeight + 'px';
                e.style.fontSize = (1.5 + Math.random()) + 'rem';
                document.body.appendChild(e);
                setTimeout(() => e.remove(), 700);
            }, i * 60);
        }
    }

    // Replay - go back to flower screen
    replayBtn.addEventListener('click', () => {
        messageTyped = false;
        document.getElementById('cardMsg1').textContent = '';
        document.getElementById('cardMsg2').textContent = '';
        document.getElementById('cardMsg3').textContent = '';
        flowerTitleEl.innerHTML = '';

        // Reset scene 2 title
        const scene2Title = document.querySelector('.title-text');
        if (scene2Title) scene2Title.textContent = 'Happy Birthday!';

        // Reset to flower screen
        showScreen(screenFlower);

        // Retype flower title - Happy Birthday
        setTimeout(() => {
            const titleText = 'Happy Birthday! 🎂';
            let i = 0;
            function typeTitle() {
                if (i < titleText.length) {
                    flowerTitleEl.innerHTML += titleText.charAt(i);
                    i++;
                    setTimeout(typeTitle, 150);
                }
            }
            typeTitle();
        }, 600);
    });

    console.log('🌸 Birthday + Flowers Website Ready! 🎉');
});
