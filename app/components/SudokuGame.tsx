"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Board as BoardType, Difficulty, generatePuzzle, getConflicts, isBoardComplete } from "../lib/sudoku";
import Board from "./Board";
import NumPad from "./NumPad";
import Controls from "./Controls";

export default function SudokuGame() {
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [board, setBoard] = useState<BoardType>([]);
  const [initialBoard, setInitialBoard] = useState<BoardType>([]);
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [conflicts, setConflicts] = useState<Set<string>>(new Set());
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startNewGame = useCallback((diff: Difficulty) => {
    setIsLoading(true);
    setMessage("");
    setSelectedCell(null);
    setConflicts(new Set());

    setTimeout(() => {
      const { puzzle } = generatePuzzle(diff);
      setBoard(puzzle.map((row) => [...row]));
      setInitialBoard(puzzle.map((row) => [...row]));
      setSeconds(0);
      setIsRunning(true);
      setIsLoading(false);
    }, 50);
  }, []);

  useEffect(() => {
    startNewGame(difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const updateConflicts = useCallback((newBoard: BoardType) => {
    const newConflicts = new Set<string>();
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (newBoard[r][c] !== null) {
          const cellConflicts = getConflicts(newBoard, r, c, newBoard[r][c]!);
          if (cellConflicts.length > 0) {
            newConflicts.add(`${r},${c}`);
            cellConflicts.forEach(([cr, cc]) => newConflicts.add(`${cr},${cc}`));
          }
        }
      }
    }
    setConflicts(newConflicts);
  }, []);

  const handleCellClick = (row: number, col: number) => {
    setSelectedCell([row, col]);
  };

  const handleNumber = useCallback((num: number) => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    if (initialBoard[r]?.[c] !== null) return;

    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = num;
    setBoard(newBoard);
    updateConflicts(newBoard);

    if (isBoardComplete(newBoard)) {
      setIsRunning(false);
      setMessage("Selamat! Puzzle berhasil diselesaikan!");
    }
  }, [selectedCell, initialBoard, board, updateConflicts]);

  const handleErase = useCallback(() => {
    if (!selectedCell) return;
    const [r, c] = selectedCell;
    if (initialBoard[r]?.[c] !== null) return;

    const newBoard = board.map((row) => [...row]);
    newBoard[r][c] = null;
    setBoard(newBoard);
    updateConflicts(newBoard);
    setMessage("");
  }, [selectedCell, initialBoard, board, updateConflicts]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCell) return;
      const num = parseInt(e.key);
      if (num >= 1 && num <= 9) {
        handleNumber(num);
      } else if (e.key === "Backspace" || e.key === "Delete") {
        handleErase();
      } else if (e.key === "ArrowUp" && selectedCell[0] > 0) {
        setSelectedCell([selectedCell[0] - 1, selectedCell[1]]);
      } else if (e.key === "ArrowDown" && selectedCell[0] < 8) {
        setSelectedCell([selectedCell[0] + 1, selectedCell[1]]);
      } else if (e.key === "ArrowLeft" && selectedCell[1] > 0) {
        setSelectedCell([selectedCell[0], selectedCell[1] - 1]);
      } else if (e.key === "ArrowRight" && selectedCell[1] < 8) {
        setSelectedCell([selectedCell[0], selectedCell[1] + 1]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCell, handleNumber, handleErase]);

  const formatTime = (s: number) => {
    const min = Math.floor(s / 60).toString().padStart(2, "0");
    const sec = (s % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

  if (isLoading || board.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Sudoku</h1>
        <p className="text-gray-500 dark:text-gray-400">Generating puzzle...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 py-8 px-4">
      <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Sudoku</h1>

      <Controls
        difficulty={difficulty}
        onDifficultyChange={(d) => {
          setDifficulty(d);
          startNewGame(d);
        }}
        onNewGame={() => startNewGame(difficulty)}
        timer={formatTime(seconds)}
      />

      <Board
        board={board}
        initialBoard={initialBoard}
        selectedCell={selectedCell}
        conflicts={conflicts}
        onCellClick={handleCellClick}
      />

      <NumPad onNumber={handleNumber} onErase={handleErase} />

      {message && (
        <div className="mt-2 px-4 py-2 rounded-lg bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 font-medium text-center">
          {message}
        </div>
      )}

      <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
        Klik cell lalu pilih angka. Gunakan arrow keys untuk navigasi.
      </p>
    </div>
  );
}
