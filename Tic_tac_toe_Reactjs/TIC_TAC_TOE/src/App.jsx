import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [playerX, setPlayerX] = useState("");
  const [playerO, setPlayerO] = useState("");
  const [started, setStarted] = useState(false);

  const [board, setBoard] = useState(Array(9).fill(""));
  const [player, setPlayer] = useState("X");
  const [winner, setWinner] = useState("");

  const [time, setTime] = useState(0);
  const [scores, setScores] = useState([]);

  useEffect(() => {
    let timer;
    if (started && !winner) {
      timer = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [started, winner]);

  useEffect(() => {
    fetchScores();
  }, []);

  const fetchScores = async () => {
    const res = await axios.get("https://tic-tac-toe-1-kre7.onrender.com/game/all");
    setScores(res.data);
  };

  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  const startGame = () => {
    if (!playerX ) {
      alert("Enter player names");
      return;
    }
    setPlayerO("AI");
    setStarted(true);
  };

  const handleClick = (i) => {
    if (board[i] || winner) return;

    let newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard);

    if (checkWinner(newBoard)) return;

    setTimeout(() => aiMove(newBoard), 500);
  };

  const aiMove = (currentBoard) => {
    let empty = currentBoard
      .map((val, i) => (val === "" ? i : null))
      .filter(v => v !== null);

    if (empty.length === 0) return;

    let randomIndex = empty[Math.floor(Math.random() * empty.length)];
    currentBoard[randomIndex] = "O";

    setBoard([...currentBoard]);

    checkWinner(currentBoard);
  };

  const checkWinner = (b) => {
    for (let [a,b1,c] of winPatterns) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        setWinner(b[a]);
        saveResult(b[a]);
        return true;
      }
    }

    if (!b.includes("")) {
      setWinner("Draw");
      saveResult("Draw");
      return true;
    }

    return false;
  };

  const saveResult = async (result) => {
    await axios.post("https://tic-tac-toe-1-kre7.onrender.com/game/all", {
      playerX: playerX,
      playerO: "AI",
      winner: result,
      timeTaken: time
    });
  };

  const reset = () => {
    setBoard(Array(9).fill(""));
    setWinner("");
    setPlayer("X");
    setTime(0);
  };

  if (!started) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Enter Player Name</h2>

        <input 
          placeholder="Player Name" 
          onChange={(e) => setPlayerX(e.target.value)} 
        />

        <br/><br/>

        <button onClick={startGame}>Start Game</button>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Tic Tac Toe</h1>

      <h3>⏱ Time: {time}s</h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 100px)",
        gap: "10px",
        justifyContent: "center"
      }}>
        {board.map((cell, i) => (
          <div key={i}
            onClick={() => handleClick(i)}
            style={{
              width: "100px",
              height: "100px",
              background: "#333",
              color: "#fff",
              fontSize: "30px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            }}>
            {cell}
          </div>
        ))}
      </div>

      <h2>
        {winner
          ? `Winner: ${winner === "X" ? playerX : "AI"}`
          : "Your Turn"}
      </h2>

      <button onClick={reset}>Restart</button>

      <h2>📊 Recent Games</h2>

      <table border="1" style={{ margin: "auto" }}>
        <thead>
          <tr>
            <th>Player</th>
            <th>Opponent</th>
            <th>Winner</th>
            <th>Time (s)</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((s) => (
            <tr key={s.id}>
              <td>{s.playerX}</td>
              <td>{s.playerO}</td>
              <td>{s.winner}</td>
              <td>{s.timeTaken}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
