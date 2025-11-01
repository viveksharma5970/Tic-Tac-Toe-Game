import { Unstable_TrapFocus } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
let answer = "No one won!";
export const TicTacToe = () => {
    const [grid, setGrid] = useState([["", "", ""], ["", "", ""], ["", "", ""]]);
    const [user, setUser] = useState(false);
    const [count, setCount] = useState(0);
    const [gameStaus, SetGameStatus] = useState(true);
    // console.log(grid);
    const handleCellClick = (key) => {
        if (grid[key[0]][key[1]] !== "") {
            return;
        }
        if (user) {
            updateCell(key[0], key[1], "X");
            setUser(!user)
        } else {
            updateCell(key[0], key[1], "O")
            setUser(!user)
        }

        function updateCell(row, col, value) {
            const newGrid = [...grid];
            newGrid[row] = [...grid[row]];
            newGrid[row][col] = value;
            setGrid(newGrid);

            const winner = checkIfPlayerWon(newGrid);
            if (winner) {
                answer = winner;
                console.log(`${winner} won!`);
                SetGameStatus(false);
            }
            else if (count === 8) {
                console.log("no one won!");
                SetGameStatus(false);
            }
        }
    }
    function resetGame() {
        setGrid([["", "", ""], ["", "", ""], ["", "", ""]]);
        setCount(0);
        setUser(false);
        SetGameStatus(true);
    }
    function checkIfPlayerWon(grid) {
        setCount(count + 1);
        console.log(count);
        for (let i = 0; i < 3; i++) {
            if (grid[i][0] !== "" && grid[i][0] === grid[i][1] && grid[i][1] === grid[i][2]) {
                return grid[i][0];
            }
        }

        // Check columns
        for (let i = 0; i < 3; i++) {
            if (grid[0][i] !== "" && grid[0][i] === grid[1][i] && grid[1][i] === grid[2][i]) {
                return grid[0][i];
            }
        }

        // Check diagonals
        if (grid[0][0] !== "" && grid[0][0] === grid[1][1] && grid[1][1] === grid[2][2]) {
            return grid[0][0];
        }
        if (grid[0][2] !== "" && grid[0][2] === grid[1][1] && grid[1][1] === grid[2][0]) {
            return grid[0][2];
        }

        return null;
    }

    return (
        <>
           
  <h1 className="text-4xl font-bold text-center text-blue-400">Tic Tac Toe</h1>

  {!gameStaus ? (
    <div className="mt-10 p-6 border-4 border-green-500 rounded-lg text-center bg-gray-800 shadow-lg max-w-md w-full">
      <p className="text-2xl font-semibold text-green-400">🎉 Player Won: {answer}</p>
      <p className="mt-2 text-lg text-gray-300">Thank You for Playing!</p>
      <Button
        className="mt-4 !bg-blue-600 hover:!bg-blue-700 text-white"
        variant="contained"
        onClick={resetGame}
      >
        Reset Game
      </Button>
    </div>
  ) : (
    <h2 className="text-2xl text-center mt-10 text-gray-300">
      User Turn : <span className="font-bold text-yellow-400">{user ? "X" : "O"}</span>
    </h2>
  )}

  <div className="mt-10 grid grid-cols-3 gap-2 w-[300px] sm:w-[360px]">
    {grid.map((row, rowIndex) =>
      row.map((value, colIndex) => (
        <div
          key={`${rowIndex}${colIndex}`}
          className="aspect-square flex items-center justify-center border-2 border-gray-600 text-3xl font-bold cursor-pointer 
                     hover:bg-gray-700 transition-all duration-200 rounded-md shadow-inner"
          onClick={() => handleCellClick([rowIndex, colIndex])}
        >
          {value}
        </div>
      ))
    )}
  </div>

        </>
    )
}