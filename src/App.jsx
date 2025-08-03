import { useState } from "react";
import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from "./components/Log";
import { WINNING_COMBINATIONS } from "./winning-combinations";
import GameOver from "./components/GameOver";

const INITIAL_GAME_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const PLAYERS = {
    'X' : 'Player 1',
    'O' : 'Player 2'
};

function deriveActivePlayer(turns) {
  return turns.length === 0 ? "X" : turns[0].player === "X" ? "O" : "X";
}

function deriveWinner(gameBoard,players){
  let winner;
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];
    
    if(
        firstSquareSymbol && 
        firstSquareSymbol === secondSquareSymbol &&
        firstSquareSymbol === thirdSquareSymbol    
    ){
        winner=players[firstSquareSymbol];
    }
    
  }
  
  return winner;
}

function deriveGameBoard(gameTurns){
  let gameBoard = [...INITIAL_GAME_BOARD.map(array => [...array])];
  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row] = [...gameBoard[row]]; // Create new row array
    gameBoard[row][col] = player;
  }
  
  return gameBoard;
}

for (const winningCombination of WINNING_COMBINATIONS) {
  const [a, b, c] = winningCombination;
  console.log(a, b, c);
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players , setPlayers] = useState(PLAYERS);
  const activePlayer = deriveActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard,players);
  const hasDraw = gameTurns.length === 9 && !winner;
  function handleSelectSquare(rowIndex, colIndex) {
    setGameTurns((prevTurns) => {
      let currentPlayer = "X";
      if (prevTurns.length > 0 && prevTurns[0].player === "X") {
        currentPlayer = "O";
      }

      const updatedTurns = [
        {
          square: { row: rowIndex, col: colIndex, player: currentPlayer },
          player: currentPlayer,
        },
        ...prevTurns,
      ];

      return updatedTurns;
    });

    // setGameTurns((prevTurns) => {
    //   const currentPlayer =
    //     prevTurns.length === 0 ? "X" : prevTurns[0].player === "X" ? "O" : "X";

    //   return [
    //     { square: { row: rowIndex, col: colIndex, player: currentPlayer } },
    //     ...prevTurns,
    //   ];
    // });
  }
  
  function handleRestart(){
    setGameTurns([]);
  }
  
  function handlePlayersNameChange(symbol,newName){
    setPlayers(prevPlayers => {
        return {
            ...prevPlayers,
            [symbol] : newName
        };
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            initialName={PLAYERS.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onChangeName = { handlePlayersNameChange }
          />
          <Player
            initialName={PLAYERS.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onChangeName = { handlePlayersNameChange }
          />
        </ol>
       {(winner || hasDraw) && (
            <GameOver winner={winner} onRestart={handleRestart}/>
        )} 
        <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
