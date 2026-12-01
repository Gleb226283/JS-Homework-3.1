
let dead = 0;
let lost = 0;

const deadElement = document.getElementById('dead');
const lostElement = document.getElementById('lost');

let gameOver = false;

// Перебираем все 9 лунок
for (let i = 1; i <= 9; i++) {
    const hole = document.getElementById(`hole${i}`);

    hole.onclick = function () {

        // Если игра закончилась, ничего не делаем
        if (gameOver) {
            return;
        }

        // Проверяем, есть ли в лунке крот
        if (hole.classList.contains('hole_has-mole')) {
            dead++;
            deadElement.textContent = dead;
        } else {
            lost++;
            lostElement.textContent = lost;
        }

        // Проверяем победу
        if (dead === 10) {
            alert('Победа! Ты убил 10 кротов!');
            finishGame();
        }

        // Проверяем поражение
        if (lost === 5) {
            alert('Поражение! Слишком много промахов!');
            finishGame();
        }
    };
}

// Завершение игры
function finishGame() {
    gameOver = true;

    window.stopGame();

    dead = 0;
    lost = 0;

    deadElement.textContent = dead;
    lostElement.textContent = lost;
}
