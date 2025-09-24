Coletor de Estrelas - Atualizações
Aluno: Schustter Haus
Descrição
Este documento descreve as funcionalidades adicionadas e correções implementadas no jogo Coletor de Estrelas, nos arquivos index.html, style.css e script.js.
Mudanças Implementadas

Inimigos (Estrelas Vermelhas)

Adicionadas estrelas vermelhas (inimigas) com 20% de chance de spawn (script.js: createStar).
Tocar em uma estrela vermelha deduz 3 pontos; 5 toques causam game over (script.js: gameLoop).
Estilo vermelho definido em style.css: .star.red.


Níveis de Dificuldade

Velocidade das estrelas aumenta a cada 7 pontos, reduzindo a duração da animação de queda (script.js: createStar).
Duração mínima de 1s para evitar velocidade excessiva.


Tela de Game Over

Exibida ao tocar 5 estrelas vermelhas ou perder 15 estrelas amarelas (script.js: gameLoop, script.js: gameOver).
Correção: Ajustada detecção de estrelas amarelas perdidas com starRect.top >= window.innerHeight para garantir Game Over ao perder 15 estrelas amarelas (script.js: gameLoop).
Adicionado motivo do Game Over (ex.: "Você perdeu 15 estrelas amarelas!") na tela (script.js: gameOver).
Mostra pontuação final, recorde e botão de reinício (index.html: #game-over, style.css: #game-over, script.js: restartGame).


Power-ups (Escudo)

Estrelas azuis (power-ups) com 10% de chance de spawn ativam um escudo por 5s (script.js: createStar, script.js: activateShield).
Com escudo ativo, estrelas vermelhas concedem +3 pontos em vez de penalizar (script.js: gameLoop).
Estilo azul definido em style.css: .star.power.


Recorde com localStorage

Recorde salvo no localStorage e exibido no topo direito (script.js: highScore, index.html: #high-score-display, style.css: #high-score-display).
Atualizado ao atingir pontuação maior que o recorde atual (script.js: gameOver).


