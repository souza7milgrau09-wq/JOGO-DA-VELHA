const statusDisplay = document.querySelector("#status");
    const restarBtn = document.querySelector("#restarbtn");
    let gameActive = true;
    let currentPlayer = "X";
    let gameState = ["", "", "", "", "", "", "", "", ""];

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    function handleCellPlayerd(clickedCell, clickedCelindex) {
        gameState[clickedCellIncer] = currentPlayer;
        clickedCell.textContent = currentPlayer;
        // Adiciona um efeito visual ao marcar célula
        clickedCell.classList.add('played');

    }

    function handleResultValidation() {
        let roundWon = false;
        for (let i=0; i <= 7; i++) {
            const winCoudition = winningConditions[1];
            let a = gameState[winCoudition[0]];
            let b = gameState [winCoudition[1]];
            let c = gameState [winCoudition[2]];
            if (a === ''|| b === ''|| c === '') {
                continue;
            }
            if (a === b && b === c) {
                roundWon = true;
                break
            }
        }
    }

    if (roundWon) {
        statusDisplay.textContent = 'jogador ${currentPlayer} VENCEU!!';
        gameActive = false;
        updateRankong(currentPlayer); // Atualiza o ranking ao vencer
        // adiciona um efeito visual ao vencer
        cells.forEach(cell=> cell.classLíst.add('disabled'));
        return;

    }

    let roudDraw = !gameState.íncludes("");
    if (roundDraw) {
        statusDisplay.textContent = 'DEU VELHA!';
        return;

    }

    handlePlayerChange(); 
        
    function handleCellPlayerd(clikedCellEvent) {
        const clickedCell = clikedCellEvent.target;
        const clickedCelindex = parseInt(clickedCell.dataset.clickedCelindex);

        if (gameState[clickedCellIndex] !== "" || !gameActive)
            return;

    }

handleCellPlayerd(clickedCell, clickedCelindex);
handlesResultValidation();


function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", "", "", ""];
    statusDisplay.textContent = 'É A VEZ DE X';
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('played', 'disabled'); // remove as classes de efeito
    
    })
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEvemtListener('click', handleRestartGame);