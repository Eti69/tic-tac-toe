const Gameboard = (() => {
    let board = [null,null,null,null,null,null,null,null,null];

    
    const getBoard = () => [...board];

    const placeMark = (index, marker) => {
        if(board[index]) return false;

        board[index] = marker;
        return true;
    }

    const reset = () => board = [null,null,null,null,null,null,null,null,null];

    return {getBoard, placeMark, reset};

})();

const Player = (playerName, marker) => {
    return {playerName, marker};
};


const Game = (() => {

    let players = [];
    let activeIndex = 0;
    let gameOver = false;
    let gameOverMessage = "";

    const start = (name1, name2) =>{
    players = [
        Player(name1 || "Player 1", "x"),
        Player(name2 ||"Player 2", "o")
    ];

    activeIndex = 0;
    gameOver = false;
    
    Gameboard.reset();
    }

    const getActivePlayer = () => {
        return players[activeIndex];
    }

    const isGameOver = () =>{
        return gameOver;
    }

    const getGameOverMessage = () => {
        return gameOverMessage;
    }

    const checkWin = () => {
        const board = Gameboard.getBoard();
        const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]

        for(let i = 0; i < wins.length; i++){
            let pattern = wins[i]
            let match = true;


            for(let x = 0; x < pattern.length; x++){
            if(board[pattern[x]] !== players[activeIndex].marker){
                match = false;
                break;
                }
             }


            if (match){
                return true;
            } 
        }

        return false;

    };


    const playRound = (index) =>{
        if(gameOver) return;

        if(Gameboard.placeMark(index, players[activeIndex].marker)){
            if(checkWin()){
                gameOver = true;
                console.log(`${players[activeIndex].playerName} wins`)
                gameOverMessage =  `${players[activeIndex].playerName} wins!`

            } else if(Gameboard.getBoard().every(cell => cell !== null)){
                gameOver = true;
                console.log(`It's a tie.`)
                gameOverMessage = "It's a tie."
            }else{
                gameOver = false;
                activeIndex = activeIndex === 0 ? 1 : 0;
            }

        }

    };

    return {start, playRound, getActivePlayer, isGameOver, getGameOverMessage};





})();



const ViewController = (() => {
    const boardDiv = document.querySelector(".gameboard");
    const squares = document.querySelectorAll(".square");
    const startModal = document.querySelector(".start");
    const endModal = document.querySelector(".end")
    const endText = document.querySelector(".end h1")
    const startBtn = document.querySelector(".start > form > button")
    const playerTurn = document.querySelector(".player-turn");

    const resetBtn = document.querySelector(".end-container > button")

    

    const renderBoard = () => {
        const board = Gameboard.getBoard(); 
        squares.forEach((square, i) => {
            square.textContent = board[i] ?? ""; 
        });
    };

    startModal.showModal();

   

    


     startBtn.addEventListener("click", () => {
        
        let player1 = document.getElementById("player-1-name").value;
        let player2 = document.getElementById("player-2-name").value;

        if(player1.trim() === ""){
            player1 = "Player 1";
        } 
        if(player2.trim() === ""){
            player2 = "Player 2"
        }

         Game.start(player1, player2);


        playerTurn.textContent = `${Game.getActivePlayer().playerName}'s Turn`;

       

        startModal.close();
    })

    resetBtn.addEventListener("click", () => {


        endModal.close();
        Gameboard.reset();
        renderBoard();
        startModal.showModal();

    })



      



    squares.forEach((square, i) => {
        square.addEventListener("click", () => {
            Game.playRound(i);
            renderBoard(); 

            if(Game.isGameOver()){
            endModal.showModal();
            endText.textContent = Game.getGameOverMessage();

            }else playerTurn.textContent = `${Game.getActivePlayer().playerName}'s Turn`;
        });
    });


    
     
    




    return { renderBoard };
})();