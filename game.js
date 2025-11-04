// Welcome Screen Management
let selectedAvatar = null;

// Yellow Diamond Brand Facts
const brandFacts = [
    "🏆 Yellow Diamond was founded in 2003 in Indore, India",
    "📦 We distribute 12 million packets daily across India!",
    "🌟 Our products reach 2.20 million retail outlets nationwide",
    "🎯 Yellow Diamond offers 30-35% more quantity than competitors",
    "💪 Started with cheese balls, now offering 100+ product variants",
    "🚀 Yellow Diamond IPO in 2017 was oversubscribed 47 times!",
    "🏭 Operating 9 state-of-the-art manufacturing facilities",
    "👥 Network of 4,100+ distributors spreading happiness",
    "⭐ Bollywood superstar Salman Khan endorsed our brand!",
    "🎉 From potato chips to rings, nachos, and traditional namkeen!",
    "💎 Your favorite snack for every moment of joy!"
];

// Background Slider for Welcome Screen
function initBackgroundSlider() {
    const slides = document.querySelectorAll('.bg-slide');
    let currentSlide = 0;

    setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }, 5000); // Change background every 5 seconds
}

// Avatar Selection Handler
function setupAvatarSelection() {
    const avatarCards = document.querySelectorAll('.avatar-card');

    avatarCards.forEach(card => {
        card.addEventListener('click', function() {
            const avatar = this.getAttribute('data-avatar');
            selectedAvatar = {
                type: avatar,
                image: this.querySelector('img').src,
                name: this.querySelector('h3').textContent
            };

            // Add selected effect
            avatarCards.forEach(c => c.classList.remove('selected'));
            this.classList.add('selected');

            // Animate transition to loading screen
            setTimeout(() => {
                showLoadingScreen();
            }, 500);
        });
    });
}

// Loading Screen Handler
function showLoadingScreen() {
    const welcomeScreen = document.getElementById('welcomeScreen');
    const loadingScreen = document.getElementById('loadingScreen');
    const loadingBar = document.getElementById('loadingBar');
    const loadingPercentage = document.getElementById('loadingPercentage');
    const factText = document.getElementById('factText');

    // Fade out welcome screen
    welcomeScreen.style.transition = 'opacity 0.5s ease-out';
    welcomeScreen.style.opacity = '0';

    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        loadingScreen.style.display = 'flex';

        let progress = 0;
        let factIndex = 0;

        // Rotate facts every 2 seconds
        const factInterval = setInterval(() => {
            factIndex = (factIndex + 1) % brandFacts.length;
            factText.style.opacity = '0';
            setTimeout(() => {
                factText.textContent = brandFacts[factIndex];
                factText.style.opacity = '1';
            }, 300);
        }, 2000);

        // Animate loading bar
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                clearInterval(factInterval);

                setTimeout(() => {
                    transitionToGame();
                }, 500);
            }

            loadingBar.style.width = progress + '%';
            loadingPercentage.textContent = Math.floor(progress) + '%';
        }, 200);
    }, 500);
}

// Transition from Loading Screen to Game
function transitionToGame() {
    const loadingScreen = document.getElementById('loadingScreen');
    const gameContainer = document.getElementById('gameContainer');

    // Update selected avatar display in game screen
    if (selectedAvatar) {
        const avatarImg = document.getElementById('avatarImg');
        const avatarName = document.getElementById('avatarName');

        avatarImg.src = selectedAvatar.image;
        avatarName.textContent = selectedAvatar.name;
    }

    // Fade out loading screen
    loadingScreen.style.transition = 'opacity 0.5s ease-out';
    loadingScreen.style.opacity = '0';

    setTimeout(() => {
        loadingScreen.style.display = 'none';
        gameContainer.style.display = 'block';
        gameContainer.style.opacity = '0';

        // Fade in game container
        setTimeout(() => {
            gameContainer.style.transition = 'opacity 0.5s ease-in';
            gameContainer.style.opacity = '1';

            // Initialize the game
            if (!animationId) {
                gameLoop();
            }

            // Resume audio context (browser autoplay policy)
            if (audioContext.state === 'suspended') {
                audioContext.resume();
            }

            // Start background music when game screen appears
            setTimeout(() => {
                if (!isMusicPlaying) {
                    startBackgroundMusic();
                }
            }, 500);
        }, 50);
    }, 500);
}

// Audio Context for sound effects and music
const audioContext = new (window.AudioContext || window.webkitAudioContext)();
let bgMusicNode = null;
let isMusicPlaying = false;
let musicTempo = 2500; // Normal tempo in ms
let isIntenseMusic = false;

// Power-up notifications
let powerUpNotification = {
    active: false,
    message: '',
    startTime: 0,
    duration: 1000 // 1 second
};

// Create background music (upbeat game music)
function startBackgroundMusic() {
    if (isMusicPlaying) return;

    try {
        function playMusicLoop() {
            if (!isMusicPlaying) return;

            // Normal notes
            const normalNotes = [
                { freq: 523.25, time: 0.0, duration: 0.3 },    // C5
                { freq: 659.25, time: 0.3, duration: 0.3 },    // E5
                { freq: 783.99, time: 0.6, duration: 0.3 },    // G5
                { freq: 659.25, time: 0.9, duration: 0.3 },    // E5
                { freq: 523.25, time: 1.2, duration: 0.3 },    // C5
                { freq: 587.33, time: 1.5, duration: 0.3 },    // D5
                { freq: 659.25, time: 1.8, duration: 0.3 },    // E5
                { freq: 523.25, time: 2.1, duration: 0.5 }     // C5
            ];

            // Intense notes (faster, more notes, higher pitch)
            const intenseNotes = [
                { freq: 659.25, time: 0.0, duration: 0.2 },    // E5
                { freq: 783.99, time: 0.15, duration: 0.2 },   // G5
                { freq: 987.77, time: 0.3, duration: 0.2 },    // B5
                { freq: 1046.50, time: 0.45, duration: 0.2 },  // C6
                { freq: 987.77, time: 0.6, duration: 0.2 },    // B5
                { freq: 783.99, time: 0.75, duration: 0.2 },   // G5
                { freq: 659.25, time: 0.9, duration: 0.2 },    // E5
                { freq: 783.99, time: 1.05, duration: 0.2 },   // G5
                { freq: 987.77, time: 1.2, duration: 0.2 },    // B5
                { freq: 1046.50, time: 1.35, duration: 0.3 }   // C6
            ];

            const notes = isIntenseMusic ? intenseNotes : normalNotes;
            const currentTempo = isIntenseMusic ? 1500 : 2500;

            notes.forEach(note => {
                setTimeout(() => {
                    if (isMusicPlaying) {
                        playNote(note.freq, note.duration, isIntenseMusic ? 0.12 : 0.08);
                    }
                }, note.time * 1000);
            });

            setTimeout(() => {
                if (isMusicPlaying) {
                    playMusicLoop();
                }
            }, currentTempo);
        }

        isMusicPlaying = true;
        playMusicLoop();
    } catch (e) {
        console.log('Audio not supported');
    }
}

function stopBackgroundMusic() {
    isMusicPlaying = false;
}

// Show power-up notification
function showPowerUpNotification(message) {
    powerUpNotification.active = true;
    powerUpNotification.message = message;
    powerUpNotification.startTime = Date.now();

    // Auto hide after duration
    setTimeout(() => {
        powerUpNotification.active = false;
    }, powerUpNotification.duration);
}

// Enable intense music
function enableIntenseMusic() {
    isIntenseMusic = true;
}

// Disable intense music
function disableIntenseMusic() {
    isIntenseMusic = false;
}

function playNote(frequency, duration, volume = 0.1) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(volume, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

// Brick hit sound effect
function playBrickHitSound() {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.1);
        oscillator.type = 'square';

        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Power-up sound effect
function playPowerUpSound() {
    try {
        const notes = [400, 500, 600, 700, 800];
        notes.forEach((freq, index) => {
            setTimeout(() => {
                const oscillator = audioContext.createOscillator();
                const gainNode = audioContext.createGain();

                oscillator.connect(gainNode);
                gainNode.connect(audioContext.destination);

                oscillator.frequency.value = freq;
                oscillator.type = 'sine';

                gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.15);
            }, index * 50);
        });
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Ball bounce sound effect
function playBallBounceSound() {
    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(150, audioContext.currentTime + 0.05);
        oscillator.type = 'triangle';

        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// Initialize Welcome Screen
initBackgroundSlider();
setupAvatarSelection();

// Game Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 800;
canvas.height = 600;

// Game State
let gameState = 'ready'; // ready, playing, paused, gameover, win
let score = 0;
let lives = 3;
let level = 1;
let animationId = null;

// Game Objects
const paddle = {
    x: canvas.width / 2 - 60,
    y: canvas.height - 30,
    width: 120,
    originalWidth: 120,
    height: 15,
    speed: 8,
    dx: 0,
    targetX: canvas.width / 2 - 60
};

const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 8,
    speed: 10,
    originalSpeed: 10,
    dx: 0,
    dy: 0,
    launched: false
};

// Power-up System
const powerUpTypes = {
    SPEED_BOOST: 'speedBoost',
    PADDLE_EXPAND: 'paddleExpand'
};

let activePowerUps = {
    speedBoost: { active: false, timer: null, duration: 5000 },
    paddleExpand: { active: false, timer: null, duration: 10000 }
};

// Logo image for special bricks
const logoImage = new Image();
logoImage.src = 'photos/download1.png';

// Product decoration images
const decorativeProducts = {
    kurves: new Image(),
    nachos: new Image(),
    rings: new Image()
};
decorativeProducts.kurves.src = 'photos/kurves.jpg';
decorativeProducts.nachos.src = 'photos/nachos.jpg';
decorativeProducts.rings.src = 'photos/Rings-post-1.jpg';

// Brick Configuration
const brickConfig = {
    rows: 5,
    cols: 8,
    width: 90,
    height: 25,
    padding: 5,
    offsetTop: 60,
    offsetLeft: 15
};

let bricks = [];

// Colors for different brick rows
const brickColors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#45B7D1', // Blue
    '#FFA07A', // Light Salmon
    '#98D8C8'  // Mint
];

// Initialize Bricks
function initBricks() {
    bricks = [];
    const totalBricks = brickConfig.rows * brickConfig.cols;
    const specialBricksCount = Math.floor(totalBricks * 0.15); // 15% special bricks
    const specialBrickIndices = new Set();

    // Randomly select special brick positions
    while (specialBrickIndices.size < specialBricksCount) {
        const randomIndex = Math.floor(Math.random() * totalBricks);
        specialBrickIndices.add(randomIndex);
    }

    let brickIndex = 0;
    for (let row = 0; row < brickConfig.rows; row++) {
        for (let col = 0; col < brickConfig.cols; col++) {
            const isSpecial = specialBrickIndices.has(brickIndex);
            const powerUpType = isSpecial
                ? (Math.random() < 0.5 ? powerUpTypes.SPEED_BOOST : powerUpTypes.PADDLE_EXPAND)
                : null;

            bricks.push({
                x: col * (brickConfig.width + brickConfig.padding) + brickConfig.offsetLeft,
                y: row * (brickConfig.height + brickConfig.padding) + brickConfig.offsetTop,
                width: brickConfig.width,
                height: brickConfig.height,
                visible: true,
                color: brickColors[row % brickColors.length],
                points: (5 - row) * 10,
                isSpecial: isSpecial,
                powerUpType: powerUpType
            });

            brickIndex++;
        }
    }
}

// Draw Paddle
function drawPaddle() {
    ctx.save();

    // Enhanced shadow for expanded paddle
    if (activePowerUps.paddleExpand.active) {
        ctx.shadowColor = 'rgba(102, 126, 234, 0.9)';
        ctx.shadowBlur = 20;
    } else {
        ctx.shadowColor = 'rgba(102, 126, 234, 0.5)';
        ctx.shadowBlur = 10;
    }
    ctx.shadowOffsetY = 5;

    // Paddle gradient (glowing when expanded)
    const gradient = ctx.createLinearGradient(paddle.x, paddle.y, paddle.x, paddle.y + paddle.height);
    if (activePowerUps.paddleExpand.active) {
        gradient.addColorStop(0, '#00FFFF');
        gradient.addColorStop(0.5, '#667eea');
        gradient.addColorStop(1, '#764ba2');
    } else {
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
    }

    ctx.fillStyle = gradient;
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);

    // Paddle border (glowing when expanded)
    ctx.strokeStyle = activePowerUps.paddleExpand.active ? '#00FFFF' : '#FFD700';
    ctx.lineWidth = activePowerUps.paddleExpand.active ? 3 : 2.5;
    ctx.strokeRect(paddle.x, paddle.y, paddle.width, paddle.height);

    // Add Yellow Diamond logo on paddle
    if (logoImage.complete) {
        ctx.globalAlpha = 0.7;
        const logoSize = paddle.height * 0.8;
        const logoX = paddle.x + 10;
        const logoY = paddle.y + (paddle.height - logoSize) / 2;
        ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
        ctx.globalAlpha = 1;
    }

    // Add selected avatar on paddle
    if (selectedAvatar && selectedAvatar.image) {
        ctx.globalAlpha = 0.6;
        const avatarSize = paddle.height * 0.9;
        const avatarX = paddle.x + paddle.width - avatarSize - 10;
        const avatarY = paddle.y + (paddle.height - avatarSize) / 2;

        // Create avatar image element
        const avatarImg = new Image();
        avatarImg.src = selectedAvatar.image;
        if (avatarImg.complete) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(avatarX + avatarSize/2, avatarY + avatarSize/2, avatarSize/2, 0, Math.PI * 2);
            ctx.clip();
            ctx.drawImage(avatarImg, avatarX, avatarY, avatarSize, avatarSize);
            ctx.restore();
        }
        ctx.globalAlpha = 1;
    }

    ctx.restore();
}

// Draw Ball
function drawBall() {
    ctx.save();

    // Enhanced effects for speed boost
    if (activePowerUps.speedBoost.active) {
        // Trail effect
        ctx.globalAlpha = 0.3;
        for (let i = 1; i <= 3; i++) {
            const trailX = ball.x - (ball.dx * i * 0.5);
            const trailY = ball.y - (ball.dy * i * 0.5);
            ctx.beginPath();
            ctx.arc(trailX, trailY, ball.radius * (1 - i * 0.2), 0, Math.PI * 2);
            ctx.fillStyle = '#FF6B00';
            ctx.fill();
            ctx.closePath();
        }
        ctx.globalAlpha = 1;

        // Enhanced glow
        ctx.shadowColor = 'rgba(255, 107, 0, 0.9)';
        ctx.shadowBlur = 25;
    } else {
        ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
        ctx.shadowBlur = 15;
    }

    // Ball gradient
    const gradient = ctx.createRadialGradient(
        ball.x - ball.radius / 3,
        ball.y - ball.radius / 3,
        ball.radius / 4,
        ball.x,
        ball.y,
        ball.radius
    );

    if (activePowerUps.speedBoost.active) {
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(0.3, '#FFD700');
        gradient.addColorStop(0.7, '#FF6B00');
        gradient.addColorStop(1, '#FF0000');
    } else {
        gradient.addColorStop(0, '#fff');
        gradient.addColorStop(0.5, '#FFD700');
        gradient.addColorStop(1, '#FFA500');
    }

    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = activePowerUps.speedBoost.active ? '#FF6B00' : '#fff';
    ctx.lineWidth = activePowerUps.speedBoost.active ? 3 : 2;
    ctx.stroke();
    ctx.closePath();

    ctx.restore();
}

// Draw Bricks (Crystal Style)
function drawBricks() {
    bricks.forEach(brick => {
        if (brick.visible) {
            ctx.save();

            // Enhanced shadow for crystal effect
            if (brick.isSpecial) {
                ctx.shadowColor = 'rgba(255, 215, 0, 0.9)';
                ctx.shadowBlur = 20;
            } else {
                ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
                ctx.shadowBlur = 8;
            }
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 4;

            // Main crystal body with gradient
            const gradient = ctx.createLinearGradient(brick.x, brick.y, brick.x + brick.width, brick.y + brick.height);
            if (brick.isSpecial) {
                // Golden crystal for special bricks
                gradient.addColorStop(0, '#FFE873');
                gradient.addColorStop(0.3, '#FFD700');
                gradient.addColorStop(0.7, '#FFA500');
                gradient.addColorStop(1, '#FF8C00');
            } else {
                gradient.addColorStop(0, lightenColor(brick.color, 30));
                gradient.addColorStop(0.5, brick.color);
                gradient.addColorStop(1, shadeColor(brick.color, -30));
            }

            ctx.fillStyle = gradient;
            ctx.fillRect(brick.x, brick.y, brick.width, brick.height);

            // Crystal facets (diagonal cuts)
            ctx.save();
            ctx.globalAlpha = 0.4;

            // Top facet (bright)
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.moveTo(brick.x, brick.y);
            ctx.lineTo(brick.x + brick.width, brick.y);
            ctx.lineTo(brick.x + brick.width - 10, brick.y + brick.height * 0.35);
            ctx.lineTo(brick.x + 10, brick.y + brick.height * 0.35);
            ctx.closePath();
            ctx.fill();

            // Left facet (medium)
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.moveTo(brick.x, brick.y);
            ctx.lineTo(brick.x + 10, brick.y + brick.height * 0.35);
            ctx.lineTo(brick.x + 10, brick.y + brick.height * 0.65);
            ctx.lineTo(brick.x, brick.y + brick.height);
            ctx.closePath();
            ctx.fill();

            // Right facet (dark)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
            ctx.beginPath();
            ctx.moveTo(brick.x + brick.width, brick.y);
            ctx.lineTo(brick.x + brick.width - 10, brick.y + brick.height * 0.35);
            ctx.lineTo(brick.x + brick.width - 10, brick.y + brick.height * 0.65);
            ctx.lineTo(brick.x + brick.width, brick.y + brick.height);
            ctx.closePath();
            ctx.fill();

            ctx.restore();

            // Crystal edges (borders)
            ctx.strokeStyle = brick.isSpecial ? 'rgba(255, 215, 0, 0.8)' : 'rgba(255, 255, 255, 0.6)';
            ctx.lineWidth = brick.isSpecial ? 2.5 : 1.5;
            ctx.strokeRect(brick.x, brick.y, brick.width, brick.height);

            // Inner diagonal lines for crystal structure
            ctx.strokeStyle = brick.isSpecial ? 'rgba(255, 215, 0, 0.5)' : 'rgba(255, 255, 255, 0.3)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(brick.x + 10, brick.y + brick.height * 0.35);
            ctx.lineTo(brick.x + brick.width - 10, brick.y + brick.height * 0.35);
            ctx.moveTo(brick.x + 10, brick.y + brick.height * 0.65);
            ctx.lineTo(brick.x + brick.width - 10, brick.y + brick.height * 0.65);
            ctx.stroke();

            // Sparkle effect for special bricks
            if (brick.isSpecial) {
                const time = Date.now() * 0.003;
                ctx.fillStyle = 'rgba(255, 255, 255, ' + (0.5 + Math.sin(time) * 0.3) + ')';
                ctx.beginPath();
                ctx.arc(brick.x + brick.width * 0.7, brick.y + brick.height * 0.3, 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.beginPath();
                ctx.arc(brick.x + brick.width * 0.3, brick.y + brick.height * 0.6, 1.5, 0, Math.PI * 2);
                ctx.fill();
            }

            // Draw logo on special bricks
            if (brick.isSpecial && logoImage.complete) {
                ctx.globalAlpha = 0.9;
                const logoSize = brick.height * 0.5;
                const logoX = brick.x + (brick.width - logoSize) / 2;
                const logoY = brick.y + (brick.height - logoSize) / 2;
                ctx.drawImage(logoImage, logoX, logoY, logoSize, logoSize);
            }

            ctx.restore();
        }
    });
}

// Utility function to lighten colors
function lightenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min((num >> 16) + amt, 255);
    const G = Math.min((num >> 8 & 0x00FF) + amt, 255);
    const B = Math.min((num & 0x0000FF) + amt, 255);
    return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}

// Utility function to darken colors
function shadeColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
}

// Update Paddle Position
function updatePaddle() {
    // Smooth movement towards target
    const diff = paddle.targetX - paddle.x;
    paddle.x += diff * 0.2; // Smooth interpolation

    // Keep paddle within canvas bounds
    if (paddle.x < 0) {
        paddle.x = 0;
        paddle.targetX = 0;
    }
    if (paddle.x + paddle.width > canvas.width) {
        paddle.x = canvas.width - paddle.width;
        paddle.targetX = canvas.width - paddle.width;
    }
}

// Update Ball Position
function updateBall() {
    if (!ball.launched) {
        // Ball follows paddle before launch
        ball.x = paddle.x + paddle.width / 2;
        ball.y = paddle.y - ball.radius - 2;
        return;
    }

    ball.x += ball.dx;
    ball.y += ball.dy;

    // Wall collision (left and right)
    if (ball.x + ball.radius > canvas.width || ball.x - ball.radius < 0) {
        ball.dx *= -1;
        playBounceSound();
    }

    // Top wall collision
    if (ball.y - ball.radius < 0) {
        ball.dy *= -1;
        playBounceSound();
    }

    // Bottom - lose life
    if (ball.y + ball.radius > canvas.height) {
        lives--;
        updateLivesDisplay();

        if (lives <= 0) {
            gameOver();
        } else {
            resetBall();
        }
    }

    // Paddle collision
    if (
        ball.y + ball.radius > paddle.y &&
        ball.y - ball.radius < paddle.y + paddle.height &&
        ball.x > paddle.x &&
        ball.x < paddle.x + paddle.width
    ) {
        // Calculate hit position on paddle (-1 to 1)
        const hitPos = (ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2);

        // Adjust angle based on hit position
        const angle = hitPos * (Math.PI / 3); // Max 60 degrees
        const speed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);

        ball.dx = speed * Math.sin(angle);
        ball.dy = -speed * Math.cos(angle);

        // Ensure minimum vertical speed
        if (Math.abs(ball.dy) < 2) {
            ball.dy = ball.dy > 0 ? 2 : -2;
        }

        ball.y = paddle.y - ball.radius;
        playBounceSound();
    }

    // Brick collision
    bricks.forEach(brick => {
        if (brick.visible) {
            if (
                ball.x + ball.radius > brick.x &&
                ball.x - ball.radius < brick.x + brick.width &&
                ball.y + ball.radius > brick.y &&
                ball.y - ball.radius < brick.y + brick.height
            ) {
                // Determine collision side
                const ballCenterX = ball.x;
                const ballCenterY = ball.y;
                const brickCenterX = brick.x + brick.width / 2;
                const brickCenterY = brick.y + brick.height / 2;

                const dx = ballCenterX - brickCenterX;
                const dy = ballCenterY - brickCenterY;

                const width = (brick.width + ball.radius * 2) / 2;
                const height = (brick.height + ball.radius * 2) / 2;

                const crossWidth = width * dy;
                const crossHeight = height * dx;

                // Determine collision direction and bounce
                if (Math.abs(dx) <= width && Math.abs(dy) <= height) {
                    if (crossWidth > crossHeight) {
                        ball.dy *= (crossWidth > -crossHeight) ? -1 : 1;
                    } else {
                        ball.dx *= (crossWidth > -crossHeight) ? 1 : -1;
                    }

                    brick.visible = false;
                    score += brick.points;
                    updateScoreDisplay();
                    playBreakSound();

                    // Activate power-up if special brick
                    if (brick.isSpecial && brick.powerUpType) {
                        activatePowerUp(brick.powerUpType);
                    }

                    // Check win condition
                    checkWin();
                }
            }
        }
    });
}

// Power-up Activation
function activatePowerUp(powerUpType) {
    if (powerUpType === powerUpTypes.SPEED_BOOST) {
        // Clear existing timer if any
        if (activePowerUps.speedBoost.timer) {
            clearTimeout(activePowerUps.speedBoost.timer);
        }

        // Activate speed boost
        activePowerUps.speedBoost.active = true;
        const currentSpeed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);
        const boostedSpeed = currentSpeed * 1.5; // 50% speed increase

        // Maintain direction, increase magnitude
        const ratio = boostedSpeed / currentSpeed;
        ball.dx *= ratio;
        ball.dy *= ratio;

        // Set timer to deactivate
        activePowerUps.speedBoost.timer = setTimeout(() => {
            deactivatePowerUp(powerUpTypes.SPEED_BOOST);
        }, activePowerUps.speedBoost.duration);

        playPowerUpSound();
        showPowerUpNotification('⚡ SPEED BOOST ACTIVATED! ⚡');
        enableIntenseMusic();
        console.log('Speed Boost Activated!');
    } else if (powerUpType === powerUpTypes.PADDLE_EXPAND) {
        // Clear existing timer if any
        if (activePowerUps.paddleExpand.timer) {
            clearTimeout(activePowerUps.paddleExpand.timer);
        }

        // Activate paddle expansion
        if (!activePowerUps.paddleExpand.active) {
            activePowerUps.paddleExpand.active = true;
            paddle.width = paddle.originalWidth * 2;
            // Adjust paddle position to keep it centered
            paddle.x -= paddle.originalWidth / 2;
            paddle.targetX -= paddle.originalWidth / 2;
        }

        // Set timer to deactivate
        activePowerUps.paddleExpand.timer = setTimeout(() => {
            deactivatePowerUp(powerUpTypes.PADDLE_EXPAND);
        }, activePowerUps.paddleExpand.duration);

        playPowerUpSound();
        showPowerUpNotification('↔ PADDLE EXPAND ACTIVATED! ↔');
        enableIntenseMusic();
        console.log('Paddle Expand Activated!');
    }
}

// Power-up Deactivation
function deactivatePowerUp(powerUpType) {
    if (powerUpType === powerUpTypes.SPEED_BOOST) {
        activePowerUps.speedBoost.active = false;
        activePowerUps.speedBoost.timer = null;

        // Return to normal speed
        const currentSpeed = Math.sqrt(ball.dx * ball.dx + ball.dy * ball.dy);
        const normalSpeed = currentSpeed / 1.5; // Remove 50% increase

        const ratio = normalSpeed / currentSpeed;
        ball.dx *= ratio;
        ball.dy *= ratio;

        console.log('Speed Boost Deactivated');
    } else if (powerUpType === powerUpTypes.PADDLE_EXPAND) {
        activePowerUps.paddleExpand.active = false;
        activePowerUps.paddleExpand.timer = null;

        // Return to normal size
        paddle.x += paddle.originalWidth / 2;
        paddle.targetX += paddle.originalWidth / 2;
        paddle.width = paddle.originalWidth;

        console.log('Paddle Expand Deactivated');
    }

    // Disable intense music if no power-ups are active
    if (!activePowerUps.speedBoost.active && !activePowerUps.paddleExpand.active) {
        disableIntenseMusic();
    }
}

// Clear All Power-ups
function clearAllPowerUps() {
    // Clear speed boost
    if (activePowerUps.speedBoost.timer) {
        clearTimeout(activePowerUps.speedBoost.timer);
    }
    activePowerUps.speedBoost.active = false;
    activePowerUps.speedBoost.timer = null;

    // Clear paddle expand
    if (activePowerUps.paddleExpand.timer) {
        clearTimeout(activePowerUps.paddleExpand.timer);
    }
    if (activePowerUps.paddleExpand.active) {
        paddle.width = paddle.originalWidth;
    }
    activePowerUps.paddleExpand.active = false;
    activePowerUps.paddleExpand.timer = null;

    // Reset ball speed
    ball.speed = ball.originalSpeed;

    // Disable intense music
    disableIntenseMusic();
}

// Reset Ball
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = 0;
    ball.dy = 0;
    ball.launched = false;
    gameState = 'ready';
}

// Launch Ball
function launchBall() {
    if (!ball.launched && gameState === 'ready') {
        const angle = (Math.random() - 0.5) * (Math.PI / 4); // Random angle
        ball.dx = ball.speed * Math.sin(angle);
        ball.dy = -ball.speed * Math.cos(angle);
        ball.launched = true;
        gameState = 'playing';

        // Resume audio context if suspended (browser autoplay policy)
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        // Start background music when game starts
        startBackgroundMusic();
    }
}

// Check Win Condition
function checkWin() {
    const allBricksDestroyed = bricks.every(brick => !brick.visible);
    if (allBricksDestroyed) {
        gameState = 'win';
        stopBackgroundMusic();
        showOverlay('Level Complete!', `Score: ${score}`, 'Next Level');
        // Could implement level progression here
    }
}

// Game Over
function gameOver() {
    gameState = 'gameover';
    stopBackgroundMusic();
    showOverlay('Game Over', `Final Score: ${score}`, 'Play Again');
}

// Show Overlay
function showOverlay(title, message, buttonText) {
    document.getElementById('overlayTitle').textContent = title;
    document.getElementById('overlayMessage').innerHTML = message;
    document.getElementById('overlayBtn').textContent = buttonText;
    document.getElementById('gameOverlay').classList.remove('hidden');
}

// Hide Overlay
function hideOverlay() {
    document.getElementById('gameOverlay').classList.add('hidden');
}

// Update Displays
function updateScoreDisplay() {
    document.getElementById('score').textContent = score;
}

function updateLivesDisplay() {
    document.getElementById('lives').textContent = lives;
}

function updateLevelDisplay() {
    document.getElementById('level').textContent = level;
}

// Sound Effects (now using Web Audio API)
function playBounceSound() {
    playBallBounceSound();
}

function playBreakSound() {
    playBrickHitSound();
}

// Draw Decorative Brand Elements (removed product images, kept tagline)
function drawBrandDecorations() {
    // Brand tagline at bottom
    ctx.save();
    ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.font = 'italic 12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Taste the Joy! 💎', canvas.width / 2, canvas.height - 10);
    ctx.restore();
}

// Draw Power-up Status
function drawPowerUpStatus() {
    let yOffset = 10;
    const xPos = 10;

    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = 'bold 14px Arial';

    // Speed Boost indicator
    if (activePowerUps.speedBoost.active) {
        ctx.fillStyle = 'rgba(255, 215, 0, 0.9)';
        ctx.fillRect(xPos, yOffset, 150, 30);
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 2;
        ctx.strokeRect(xPos, yOffset, 150, 30);

        ctx.fillStyle = '#000';
        ctx.fillText('⚡ SPEED BOOST', xPos + 10, yOffset + 20);

        yOffset += 35;
    }

    // Paddle Expand indicator
    if (activePowerUps.paddleExpand.active) {
        ctx.fillStyle = 'rgba(102, 126, 234, 0.9)';
        ctx.fillRect(xPos, yOffset, 150, 30);
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.strokeRect(xPos, yOffset, 150, 30);

        ctx.fillStyle = '#FFF';
        ctx.fillText('↔ PADDLE EXPAND', xPos + 10, yOffset + 20);
    }

    ctx.restore();
}

// Draw Everything
function draw() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw brand decorations first (background layer)
    drawBrandDecorations();

    // Draw game objects
    drawBricks();
    drawPaddle();
    drawBall();

    // Draw power-up status
    drawPowerUpStatus();

    // Draw power-up notification
    if (powerUpNotification.active) {
        const elapsed = Date.now() - powerUpNotification.startTime;
        const opacity = Math.max(0, 1 - (elapsed / powerUpNotification.duration));

        ctx.save();
        ctx.globalAlpha = opacity;

        // Semi-transparent background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        const textWidth = ctx.measureText(powerUpNotification.message).width + 80;
        const boxX = (canvas.width - textWidth) / 2;
        const boxY = canvas.height / 2 - 50;
        ctx.fillRect(boxX, boxY, textWidth, 80);

        // Golden border
        ctx.strokeStyle = '#FFD700';
        ctx.lineWidth = 4;
        ctx.strokeRect(boxX, boxY, textWidth, 80);

        // Notification text
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 32px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(powerUpNotification.message, canvas.width / 2, canvas.height / 2 - 10);

        ctx.restore();
    }

    // Draw ready state message
    if (gameState === 'ready') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Click to Launch!', canvas.width / 2, canvas.height / 2 - 50);
        ctx.restore();
    }

    // Draw pause state
    if (gameState === 'paused') {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSED', canvas.width / 2, canvas.height / 2);
        ctx.restore();
    }
}

// Game Loop
function gameLoop() {
    if (gameState === 'playing') {
        updatePaddle();
        updateBall();
    } else if (gameState === 'ready') {
        updatePaddle();
        updateBall(); // Ball follows paddle
    }

    draw();

    if (gameState !== 'gameover' && gameState !== 'win') {
        animationId = requestAnimationFrame(gameLoop);
    }
}

// Event Listeners
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    paddle.targetX = (e.clientX - rect.left) * scaleX - paddle.width / 2;
});

canvas.addEventListener('click', () => {
    if (gameState === 'ready') {
        launchBall();
    }
});

// Keyboard Controls
let keys = {};
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;

    if (e.key === ' ' && gameState === 'ready') {
        launchBall();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Keyboard paddle movement
setInterval(() => {
    if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        paddle.targetX -= paddle.speed * 2;
    }
    if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        paddle.targetX += paddle.speed * 2;
    }
}, 16);

// Button Controls
document.getElementById('startBtn').addEventListener('click', () => {
    if (gameState === 'ready' || gameState === 'paused') {
        // Resume audio context on user interaction
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        // Start music when game starts
        if (!isMusicPlaying) {
            startBackgroundMusic();
        }

        if (gameState === 'paused') {
            gameState = 'playing';
        }
        if (!animationId) {
            gameLoop();
        }
    }
});

document.getElementById('pauseBtn').addEventListener('click', () => {
    if (gameState === 'playing') {
        gameState = 'paused';
    } else if (gameState === 'paused') {
        gameState = 'playing';
    }
});

document.getElementById('restartBtn').addEventListener('click', () => {
    resetGame();
});

document.getElementById('overlayBtn').addEventListener('click', () => {
    hideOverlay();
    if (gameState === 'win') {
        nextLevel();
    } else {
        resetGame();
    }
});

// Reset Game
function resetGame() {
    score = 0;
    lives = 3;
    level = 1;
    gameState = 'ready';

    // Clear all active power-ups
    clearAllPowerUps();

    updateScoreDisplay();
    updateLivesDisplay();
    updateLevelDisplay();

    initBricks();
    resetBall();

    if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    gameLoop();
}

// Next Level
function nextLevel() {
    level++;
    lives = Math.min(lives + 1, 5); // Bonus life, max 5
    ball.speed = Math.min(ball.speed + 0.5, 10); // Increase difficulty

    updateLevelDisplay();
    updateLivesDisplay();

    initBricks();
    resetBall();
    gameState = 'ready';

    gameLoop();
}

// Initialize Game (but don't start loop until avatar is selected)
initBricks();
updateScoreDisplay();
updateLivesDisplay();
updateLevelDisplay();
// gameLoop(); // Commented out - will start after avatar selection
