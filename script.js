// Variáveis globais
let score = 0;
let highScore = localStorage.getItem('highScore') || 0; // Adicionado: Carrega o recorde do localStorage
let player;
let gameContainer;
let gameInterval;
let starInterval; // Adicionado: Para controlar o intervalo de criação de estrelas
let stars = [];
const playerSpeed = 70; // pixels por movimento
let missedYellow = 0; // Adicionado: Contador de estrelas amarelas perdidas
let redTouches = 0; // Adicionado: Contador de toques em estrelas vermelhas
let shieldActive = false; // Adicionado: Flag para escudo ativo
let shieldTimeout; // Adicionado: Para o timeout do escudo
const baseFallDuration = 3; // Adicionado: Duração base da animação de queda em segundos

// Inicializa o jogo
window.onload = function() {
    player = document.getElementById('player');
    gameContainer = document.getElementById('game-container');
    
    // Configura controles
    setupControls();

    // Atualiza exibição do recorde
    document.getElementById('high-score-display').innerText = `Recorde: ${highScore}`; // Adicionado: Exibe o recorde inicial

    // Inicia o loop do jogo
    gameInterval = setInterval(gameLoop, 50); // 20 FPS

    // Cria estrelas a cada 1.5 segundos
    starInterval = setInterval(createStar, 1500); // Adicionado: Salva o ID do intervalo para parar no game over
};

function setupControls() {
    document.addEventListener('keydown', function(e) {
        const playerRect = player.getBoundingClientRect();
        const containerWidth = gameContainer.clientWidth;

        switch(e.key) {
            case 'ArrowLeft':
                if (playerRect.left > 0) {
                    player.style.left = (playerRect.left - playerSpeed) + 'px';
                }
                break;
            case 'ArrowRight':
                if (playerRect.right < containerWidth) {
                    player.style.left = (playerRect.left + playerSpeed) + 'px';
                }
                break;
        }
    });
}

function createStar() {
    const star = document.createElement('div');
    star.classList.add('star');
    
    // Determina o tipo de estrela: amarela (normal), vermelha (inimigo) ou azul (power-up)
    const randomType = Math.random();
    if (randomType < 0.1) { // 10% chance de power-up (azul)
        star.classList.add('power');
    } else if (randomType < 0.3) { // 20% chance de inimigo (vermelho), após power-up check
        star.classList.add('red');
    } // O resto é amarela

    // Posição horizontal aleatória
    const randomX = Math.random() * (window.innerWidth - 30);
    star.style.left = randomX + 'px';
    
    // Ajusta a velocidade com base na pontuação atual (aumenta dificuldade a cada 7 pontos)
    const level = Math.floor(score / 7);
    const fallDuration = Math.max(baseFallDuration - level * 0.3, 1); // Reduz duração (aumenta velocidade), mínimo 1s
    star.style.animation = `fall ${fallDuration}s linear forwards`; // Adicionado: Aplica animação com duração dinâmica

    gameContainer.appendChild(star);
    stars.push(star);
}

function gameLoop() {
    // Verifica colisões
    const playerRect = player.getBoundingClientRect();

    document.getElementById('missed-yellow').innerText = `Estrelas perdidas: ${missedYellow}`;

    for (let i = stars.length - 1; i >= 0; i--) {
        const star = stars[i];
        const starRect = star.getBoundingClientRect();

        // Verifica se a estrela saiu da tela (remove e verifica perda)
        if (starRect.top >= window.innerHeight) { // Corrigido: >= para garantir detecção
            if (!star.classList.contains('red') && !star.classList.contains('power')) { // Apenas para amarelas
                missedYellow++;
                console.log(`Estrelas amarelas perdidas: ${missedYellow}`); // Adicionado: Debug para verificar contagem
                if (missedYellow >= 15) {
                    console.log('Game Over: 15 estrelas amarelas perdidas'); // Adicionado: Debug para confirmar Game Over
                    gameOver('Você perdeu 15 estrelas amarelas!'); // Corrigido: Passa motivo do Game Over
                }
            }
            star.remove();
            stars.splice(i, 1);
            continue;
        }

        // Verifica colisão com o jogador
        if (
            playerRect.left < starRect.right &&
            playerRect.right > starRect.left &&
            playerRect.top < starRect.bottom &&
            playerRect.bottom > starRect.top
        ) {
            if (star.classList.contains('red')) { // Colisão com vermelho (inimigo)
                if (shieldActive) {
                    score += 3; // Com escudo: ganha 3 pontos
                } else {
                    score -= 3; // Sem escudo: perde 3 pontos
                    redTouches++;
                    if (redTouches >= 5) {
                        gameOver('Você tocou em 5 estrelas vermelhas!');
                    }
                }
            } else if (star.classList.contains('power')) { // Colisão com azul (power-up)
                activateShield();
            } else { // Colisão com amarelo
                score++;
            }
            star.remove();
            stars.splice(i, 1);
            document.getElementById('score').innerText = `Pontos: ${score}`; // Atualiza pontuação
        }
    }
}

// Adicionado: Função para ativar o escudo por 5 segundos
function activateShield() {
    if (shieldTimeout) {
        clearTimeout(shieldTimeout); // Reseta se já ativo
    }
    shieldActive = true;
    player.style.background = '#ff00ff'; // Muda cor do jogador para indicar escudo (opcional)
    shieldTimeout = setTimeout(() => {
        shieldActive = false;
        player.style.background = '#00ffcc'; // Volta à cor original
    }, 5000);
}

// Adicionado: Função de Game Over com motivo
function gameOver(reason) {
    clearInterval(gameInterval);
    clearInterval(starInterval);

    // Atualiza recorde se necessário
    if (score > highScore) {
        highScore = score;
        localStorage.setItem('highScore', highScore);
    }

    // Remove todas as estrelas restantes
    stars.forEach(star => star.remove());
    stars = [];

    // Exibe tela de Game Over com motivo
    const gameOverScreen = document.getElementById('game-over');
    gameOverScreen.style.display = 'block';
    document.getElementById('final-score').innerText = score;
    document.getElementById('high-score').innerText = highScore;
    // Adiciona o motivo do Game Over
    const reasonElement = document.createElement('p');
    reasonElement.innerText = reason;
    gameOverScreen.insertBefore(reasonElement, document.getElementById('restart'));

    // Configura botão de reinício
    document.getElementById('restart').onclick = restartGame;
}

// Adicionado: Função para reiniciar o jogo
function restartGame() {
    document.getElementById('game-over').style.display = 'none';
    document.getElementById('missed-yellow').innerText = `Estrelas perdidas: 0`;
    // Remove o motivo do Game Over, se existir
    const reasonElement = document.getElementById('game-over').querySelector('p:not(#final-score):not(#high-score)');
    if (reasonElement) reasonElement.remove();
    
    score = 0;
    missedYellow = 0;
    redTouches = 0;
    shieldActive = false;
    if (shieldTimeout) clearTimeout(shieldTimeout);
    document.getElementById('score').innerText = `Pontos: ${score}`;
    document.getElementById('high-score-display').innerText = `Recorde: ${highScore}`;

    // Reinicia loops
    gameInterval = setInterval(gameLoop, 50);
    starInterval = setInterval(createStar, 1500);

    // Reposiciona jogador
    player.style.left = '50%';
    player.style.background = '#00ffcc';
}