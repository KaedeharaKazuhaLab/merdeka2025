// Audio control
const backgroundMusic = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const musicText = document.getElementById('musicText');
let isPlaying = false;

function toggleMusic() {
    if (isPlaying) {
        backgroundMusic.pause();
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Play Music';
        isPlaying = false;
    } else {
        backgroundMusic.play().catch(e => {
            console.log('Audio playback failed:', e);
            // Fallback for browsers that require user interaction first
            alert('Please click the music button again to play audio.');
        });
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🎶';
        musicText.textContent = 'Pause Music';
        isPlaying = true;
    }
}

// Create twinkling stars background
function createStars() {
    const starsContainer = document.getElementById('stars');
    const numberOfStars = 100;
    
    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 1 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 2 + 's';
        starsContainer.appendChild(star);
    }
}

// Enhanced brighter firework colors
const fireworkColors = [
    '#FF0040', // Bright red
    '#FFFFFF', // Pure white  
    '#0080FF', // Bright blue
    '#FFD700', // Bright gold
    '#FF6B00', // Bright orange
    '#00FF40', // Bright green
    '#FF1493', // Bright pink
    '#00FFFF', // Bright cyan
    '#FF40FF', // Bright magenta
    '#FFFF00', // Bright yellow
    '#FF8000', // Bright orange-red
    '#8000FF'  // Bright purple
];

// Malaysian states data
const malaysianStates = [
    { name: 'Johor', image: 'state1.jpg' },
    { name: 'Kedah', image: 'state2.jpg' },
    { name: 'Kelantan', image: 'state3.jpg' },
    { name: 'Malacca', image: 'state4.jpg' },
    { name: 'Negeri Sembilan', image: 'state5.jpg' },
    { name: 'Pahang', image: 'state6.jpg' },
    { name: 'Penang', image: 'state7.jpg' },
    { name: 'Perak', image: 'state8.jpg' },
    { name: 'Perlis', image: 'state9.jpg' },
    { name: 'Selangor', image: 'state10.jpg' },
    { name: 'Terengganu', image: 'state11.jpg' },
    { name: 'Sabah', image: 'state12.jpg' },
    { name: 'Sarawak', image: 'state13.jpg' },
    { name: 'Wilayah Persekutuan', image: 'state14.jpg' }
];

let currentStateIndex = 0;

function launchFirework() {
    const firework = document.createElement('div');
    firework.className = 'firework';
    
    // Random position
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.7) + window.innerHeight * 0.15;
    
    firework.style.left = x + 'px';
    firework.style.top = y + 'px';
    
    document.body.appendChild(firework);
    
    // Show state flag
    showStateFlag(x, y);
    
    // Create more sparks for brighter effect
    const numberOfSparks = 30 + Math.random() * 20;
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    
    // Add bright flash effect
    const flash = document.createElement('div');
    flash.style.position = 'absolute';
    flash.style.left = '0px';
    flash.style.top = '0px';
    flash.style.width = '20px';
    flash.style.height = '20px';
    flash.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
    flash.style.borderRadius = '50%';
    flash.style.filter = 'brightness(3) blur(2px)';
    flash.style.animation = 'flashBurst 0.3s ease-out';
    firework.appendChild(flash);
    
    for (let i = 0; i < numberOfSparks; i++) {
        const spark = document.createElement('div');
        spark.className = 'spark';
        spark.style.backgroundColor = color;
        
        // Enhanced glow effect
        spark.style.boxShadow = `
            0 0 8px ${color}, 
            0 0 16px ${color}, 
            0 0 24px ${color}, 
            0 0 32px ${color}
        `;
        spark.style.filter = 'brightness(2) saturate(2)';
        
        const angle = (Math.PI * 2 * i) / numberOfSparks;
        const velocity = 3 + Math.random() * 5;
        const distance = 80 + Math.random() * 120;
        
        spark.style.left = '0px';
        spark.style.top = '0px';
        
        firework.appendChild(spark);
        
        // Animate spark with brighter trail
        let currentDistance = 0;
        const gravity = 0.08;
        let velocityY = -velocity * Math.sin(angle);
        let velocityX = velocity * Math.cos(angle);
        
        const animateSpark = () => {
            currentDistance += velocity;
            velocityY += gravity;
            
            const sparkX = velocityX * (currentDistance / velocity);
            const sparkY = velocityY * (currentDistance / velocity);
            
            spark.style.transform = `translate(${sparkX}px, ${sparkY}px)`;
            
            // Enhanced brightness fade
            const opacity = Math.max(0, 1 - currentDistance / distance);
            spark.style.opacity = opacity;
            spark.style.filter = `brightness(${2 + opacity}) saturate(2)`;
            
            if (currentDistance < distance && parseFloat(spark.style.opacity) > 0) {
                requestAnimationFrame(animateSpark);
            }
        };
        
        requestAnimationFrame(animateSpark);
    }
    
    // Remove firework after animation
    setTimeout(() => {
        if (firework.parentNode) {
            firework.parentNode.removeChild(firework);
        }
    }, 4000);
    
    // Enhanced button feedback
    const btn = document.querySelector('.launch-btn');
    btn.style.transform = 'scale(0.9)';
    btn.style.boxShadow = '0 5px 30px rgba(255,215,0,0.8)';
    setTimeout(() => {
        btn.style.transform = '';
        btn.style.boxShadow = '0 5px 15px rgba(255,215,0,0.4)';
    }, 150);

    // Advance to next state
    currentStateIndex = (currentStateIndex + 1) % malaysianStates.length;
}

function showStateFlag(x, y) {
    const stateData = malaysianStates[currentStateIndex];
    const flag = document.createElement('div');
    flag.className = 'state-flag';
    
    // Position flag near the firework but ensure it's visible
    const flagX = Math.max(75, Math.min(window.innerWidth - 225, x - 75));
    const flagY = Math.max(60, Math.min(window.innerHeight - 160, y - 50));
    
    flag.style.left = flagX + 'px';
    flag.style.top = flagY + 'px';
    flag.style.backgroundImage = `url('${stateData.image}')`;
    
    // Add state name label
    const label = document.createElement('div');
    label.className = 'flag-label';
    label.textContent = stateData.name;
    flag.appendChild(label);
    
    document.body.appendChild(flag);
    
    // Animate flag appearance
    setTimeout(() => {
        flag.classList.add('show');
    }, 200);
    
    // Remove flag after display time
    setTimeout(() => {
        flag.classList.remove('show');
        setTimeout(() => {
            if (flag.parentNode) {
                flag.parentNode.removeChild(flag);
            }
        }, 600);
    }, 3000);
}

function createGlitter() {
    const jalurGemilang = document.getElementById('jalurGemilang');
    
    // Create glitter effect on the flag
    setInterval(() => {
        const glitter = document.createElement('div');
        glitter.className = 'glitter';
        glitter.style.left = Math.random() * 100 + '%';
        glitter.style.top = Math.random() * 100 + '%';
        glitter.style.animationDelay = Math.random() * 2 + 's';
        
        // Random glitter colors (gold, silver, white)
        const colors = ['#ffd700', '#c0c0c0', '#ffffff', '#ffed4e'];
        glitter.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        jalurGemilang.appendChild(glitter);
        
        // Remove glitter after animation
        setTimeout(() => {
            if (glitter.parentNode) {
                glitter.parentNode.removeChild(glitter);
            }
        }, 3000);
    }, 300);
}

// Allow clicking anywhere on screen to launch fireworks
document.addEventListener('click', (e) => {
    if (!e.target.classList.contains('launch-btn') && !e.target.classList.contains('music-btn') && !e.target.closest('.music-btn')) {
        // Create brighter firework at click position
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.left = e.clientX + 'px';
        firework.style.top = e.clientY + 'px';
        document.body.appendChild(firework);
        
        const numberOfSparks = 25 + Math.random() * 15;
        const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
        
        // Add bright flash effect for click fireworks too
        const flash = document.createElement('div');
        flash.style.position = 'absolute';
        flash.style.left = '0px';
        flash.style.top = '0px';
        flash.style.width = '15px';
        flash.style.height = '15px';
        flash.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
        flash.style.borderRadius = '50%';
        flash.style.filter = 'brightness(2.5) blur(1px)';
        flash.style.animation = 'flashBurst 0.2s ease-out';
        firework.appendChild(flash);
        
        for (let i = 0; i < numberOfSparks; i++) {
            const spark = document.createElement('div');
            spark.className = 'spark';
            spark.style.backgroundColor = color;
            spark.style.boxShadow = `
                0 0 6px ${color}, 
                0 0 12px ${color}, 
                0 0 18px ${color}
            `;
            spark.style.filter = 'brightness(2) saturate(1.8)';
            
            const angle = (Math.PI * 2 * i) / numberOfSparks;
            const distance = 40 + Math.random() * 60;
            
            spark.style.left = '0px';
            spark.style.top = '0px';
            firework.appendChild(spark);
            
            // Animate spark
            let currentDistance = 0;
            const animateSpark = () => {
                currentDistance += 4;
                const x = Math.cos(angle) * currentDistance;
                const y = Math.sin(angle) * currentDistance;
                
                spark.style.transform = `translate(${x}px, ${y}px)`;
                const opacity = Math.max(0, 1 - currentDistance / distance);
                spark.style.opacity = opacity;
                spark.style.filter = `brightness(${1.5 + opacity}) saturate(1.8)`;
                
                if (currentDistance < distance) {
                    requestAnimationFrame(animateSpark);
                }
            };
            
            requestAnimationFrame(animateSpark);
        }
        
        setTimeout(() => {
            if (firework.parentNode) {
                firework.parentNode.removeChild(firework);
            }
        }, 3000);
    }
});

// Initialize
createStars();
createGlitter();

// Auto-launch fireworks every few seconds for ambiance
setInterval(() => {
    if (Math.random() < 0.3) { // 30% chance every 3 seconds
        launchFirework();
    }
}, 3000);