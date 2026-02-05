const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const mainContainer = document.getElementById('mainContainer');
const deco1 = document.getElementById('deco1');
const deco2 = document.getElementById('deco2');
const heartsContainer = document.getElementById('heartsContainer');
const bgm = document.getElementById('bgm');

// Attempt to play music on first interaction (browser policy)
document.body.addEventListener('click', () => {
    if (bgm.paused) {
        bgm.play();
        bgm.volume = 0.5; // Set volume to 50%
    }
}, { once: true }); // Only trigger once

let noClickCount = 0;
const MAX_CLICKS = 5;

// Initial font size/pending scale
let currentYesScale = 1;
let currentNoScale = 1;

noBtn.addEventListener('click', () => {
    if (noClickCount < MAX_CLICKS) {
        noClickCount++;

        // Shrink 'No' button
        currentNoScale -= 0.15;
        noBtn.style.transform = `scale(${currentNoScale})`;

        // Grow 'Yes' button
        currentYesScale += 0.4;
        yesBtn.style.transform = `scale(${currentYesScale})`;

        // Check if max reached
        if (noClickCount === MAX_CLICKS) {
            // Max size reached logic
            noBtn.style.display = 'none';
            yesBtn.classList.add('max-grow');
            yesBtn.innerHTML = "Di que sí o te lo estallo <br><img src='./assets/threat.jpeg' class='threat-img'>";
            question.classList.add('on-top');
            // Check if we need to ensure visibility of question (it is already visible by default)
        }
    }
});

yesBtn.addEventListener('click', () => {
    question.classList.remove('on-top'); // Reset if needed, or just let startCelebration handle it
    startCelebration();
});

function startCelebration() {
    // Reset any fullscreen styles if they were applied
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';
    question.innerText = "¡Sabía que dirías que sí! ❤️ Te amo";

    // Animation for deco images
    if (deco1) deco1.classList.add('loving');
    if (deco2) deco2.classList.add('loving');

    // Hearts explosion
    createHearts();
}

function createHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = ['❤️', '💖', '💝', '💕', '💗'][Math.floor(Math.random() * 5)];

        // Random position
        heart.style.left = Math.random() * 100 + 'vw';

        // Random size
        const size = Math.random() * 2 + 1; // 1rem to 3rem
        heart.style.fontSize = size + 'rem';

        // Random animation duration
        const duration = Math.random() * 2 + 3; // 3s to 5s
        heart.style.animationDuration = duration + 's';

        heartsContainer.appendChild(heart);

        // Cleanup after animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);

    }, 200);
}
