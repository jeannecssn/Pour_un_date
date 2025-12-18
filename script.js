const dino = document.getElementById("dino");
const cactus = document.getElementById("cactus");
const scoreElement = document.getElementById("score");
const startMenu = document.getElementById("start-menu");
const gameZone = document.getElementById("game");

let score = 0;
let isWin = false;
let gameStarted = false;

function startGame() {
    startMenu.style.display = "none";
    gameZone.style.display = "block";
    gameStarted = true;
    cactus.style.animationDuration = "3.5s"; // Plus lent car le chat est énorme
}

function jump() {
    // On passe le délai à 1200ms pour correspondre au CSS
    if (gameStarted && !dino.classList.contains("animate-jump")) {
        dino.classList.add("animate-jump");
        setTimeout(() => {
            dino.classList.remove("animate-jump");
        }, 1000); 
    }
}

document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "ArrowUp") jump();
});
// Garde aussi le clic souris pour le saut sur mobile/trackpad
document.addEventListener("mousedown", jump);

// BOUCLE DE JEU
let isAlive = setInterval(function() {
    if (!gameStarted || isWin) return;

    let dinoTop = parseInt(window.getComputedStyle(dino).getPropertyValue("top"));
    let cactusLeft = parseInt(window.getComputedStyle(cactus).getPropertyValue("left"));

    // COLLISION AJUSTÉE :
    // cactusLeft < 250 : Le dino est long, on détecte le contact plus tôt.
    // dinoTop > 200 : Le dino est haut, on détecte s'il est assez bas pour toucher le chat.
    if (cactusLeft < 250 && cactusLeft > 0 && dinoTop > 200) {
        showGameOver();
    } else {
        score++;
        let currentScore = Math.floor(score/10);
        scoreElement.innerHTML = "Score: " + currentScore;
        
        // Vitesse progressive plus douce
        let newSpeed = 3.0 - (currentScore / 180); 
        if (newSpeed < 2.0) newSpeed = 2.0; 
        cactus.style.animationDuration = newSpeed + "s";
        
        if (currentScore >= 400) {
            isWin = true;
            winGame();
        }
    }
}, 10);

// FONCTIONS POUR CHANGER D'ÉCRAN

function showGameOver() {
    gameStarted = false;
    document.getElementById("game").style.display = "none";
    document.getElementById("game-over-screen").style.display = "block";
}

function winGame() {
    // Explosion de confettis !
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });
    document.getElementById("game").style.display = "none";
    document.getElementById("gift-screen").style.display = "block";
}

function showStep1() {
    hideAllScreens();
    document.getElementById("step1-screen").style.display = "block";
}

function showStep2() {
    hideAllScreens();
    document.getElementById("step2-screen").style.display = "block";
}

function showStep3() {
    hideAllScreens();
    document.getElementById("step3-screen").style.display = "block";
}

function showFinal() {
    hideAllScreens();
    document.getElementById("final-screen").style.display = "block";
}

function showRefuse() {
    hideAllScreens();
    document.getElementById("refuse-screen").style.display = "block";
}

function hideAllScreens() {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => s.style.display = 'none');
}