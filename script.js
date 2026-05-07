const overlay = document.getElementById('click-overlay');
const parts = document.querySelectorAll('.letter-part');
let currentStep = 0;

const emojis = ['🎈', '🎂', '💖', '🔥', '✨', '🎁', '👑', '🥳'];

function createEmoji(x, y) {
    const el = document.createElement('div');
    el.className = 'emoji';
    el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    document.body.appendChild(el);

    const destX = x + (Math.random() - 0.5) * 400;
    const destY = y - Math.random() * 600;

    el.animate([
        { transform: 'translate(0, 0) scale(1)', opacity: 1 },
        { transform: `translate(${destX - x}px, ${destY - y}px) scale(2) rotate(360deg)`, opacity: 0 }
    ], {
        duration: 2000,
        easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
    }).onfinish = () => el.remove();
}

document.addEventListener('click', (e) => {
    // Remove overlay on first click
    if(overlay.style.opacity !== '0') {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 500);
    }

    // Explosion animation
    for(let i=0; i<10; i++) createEmoji(e.clientX, e.clientY);

    // Show letter parts step by step
    if(currentStep < parts.length) {
        parts[currentStep].classList.add('active');
        parts[currentStep].scrollIntoView({ behavior: 'smooth', block: 'center' });
        currentStep++;
    }
});