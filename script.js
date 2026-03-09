const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%&*()';
const charArr = chars.split('');
const fontSize = 16;
const columns = canvas.width / fontSize;

const drops = [];
for (let i = 0; i < columns; i++) {
    drops[i] = 1;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = charArr[Math.floor(Math.random() * charArr.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 33);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Countdown Timer Logic
let timeLeft = 10;
const countdownEl = document.getElementById('countdown');
const timerContainer = document.getElementById('timer-container');
const hackedMessage = document.getElementById('hacked-message');
const container = document.querySelector('.container');

const timer = setInterval(() => {
    timeLeft--;

    if (timeLeft < 0) {
        clearInterval(timer);
        showHackedScreen();
        return;
    }

    // Format as 10:00, 09:00, etc. (since user wanted 10:00 notation)
    const displayValue = timeLeft < 10 ? `0${timeLeft}:00` : `${timeLeft}:00`;
    countdownEl.innerText = displayValue;

    // Make timer shake as it gets lower
    if (timeLeft <= 3) {
        countdownEl.style.animation = 'glitch 100ms infinite';
        document.body.style.backgroundColor = '#200';
    }
}, 1000);

function showHackedScreen() {
    console.log("Hacking complete! Showing alert screen.");
    container.classList.add('hidden');
    hackedMessage.classList.remove('hidden');

    // Play a scary sound effect (optional but adds to vibe)
    // For now, we just intensify the visual
    document.body.style.backgroundColor = '#000';

    // Create extra code rain intensity in the hacked screen
    setInterval(() => {
        const div = document.createElement('div');
        div.style.position = 'fixed';
        div.style.left = Math.random() * 100 + 'vw';
        div.style.top = '-20px';
        div.style.color = '#f00';
        div.style.fontFamily = 'monospace';
        div.style.fontSize = Math.random() * 25 + 15 + 'px';
        div.style.zIndex = '200';
        div.style.textShadow = '0 0 5px #f00';
        div.innerText = charArr[Math.floor(Math.random() * charArr.length)];
        document.body.appendChild(div);

        const anime = div.animate([
            { transform: 'translateY(0)' },
            { transform: 'translateY(110vh)' }
        ], {
            duration: Math.random() * 1000 + 500, // Faster fall
            easing: 'linear'
        });

        anime.onfinish = () => div.remove();
    }, 20); // More frequent
}
