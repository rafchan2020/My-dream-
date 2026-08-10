const animationLayer = document.getElementById('animation-layer');
const audio = document.getElementById('romantic-song');
const playBtn = document.getElementById('play-btn');

// Music Playback Controls
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playBtn.innerText = '⏸️ Pause Music';
        playBtn.style.background = 'linear-gradient(45deg, #11998e, #38ef7d)';
    } else {
        audio.pause();
        playBtn.innerText = '🎵 Play Music';
        playBtn.style.background = 'linear-gradient(45deg, #ff416c, #ff4b2b)';
    }
});

// Generate Rising Background Hearts
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    // Mix different romantic emojis
    const hearts = ['❤️', '💖', '💝', '💕'];
    heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * window.innerWidth + 'px';
    const duration = Math.random() * 3 + 4; // 4s to 7s speeds
    heart.style.animationDuration = duration + 's';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';

    animationLayer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Generate background shapes continually
setInterval(createFloatingHeart, 350);