"use client";

import { Board as BoardType } from "../lib/sudoku";

interface BoardProps {
  board: BoardType;
  initialBoard: BoardType;
  selectedCell: [number, number] | null;
  conflicts: Set<string>;
  onCellClick: (row: number, col: number) => void;
}

export default function Board({
  board,
  initialBoard,
  selectedCell,
  conflicts,
  onCellClick,
}: BoardProps) {
  const selectedNum =
    selectedCell ? board[selectedCell[0]][selectedCell[1]] : null;

  return (
    <div className="grid grid-cols-9 border-2 border-gray-800 dark:border-gray-200 w-fit mx-auto">
      {board.map((row, r) =>
        row.map((cell, c) => {
          const isInitial = initialBoard[r][c] !== null;
          const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;
          const isSameNum = cell !== null && cell === selectedNum;
          const isConflict = conflicts.has(`${r},${c}`);
          const isSameRow = selectedCell?.[0] === r;
          const isSameCol = selectedCell?.[1] === c;
          const isSameBox =
            selectedCell &&
            Math.floor(selectedCell[0] / 3) === Math.floor(r / 3) &&
            Math.floor(selectedCell[1] / 3) === Math.floor(c / 3);
          const isHighlighted = isSameRow || isSameCol || isSameBox;

          const borderR = c % 3 === 2 && c !== 8 ? "border-r-2 border-r-gray-800 dark:border-r-gray-200" : "border-r border-r-gray-300 dark:border-r-gray-600";
          const borderB = r % 3 === 2 && r !== 8 ? "border-b-2 border-b-gray-800 dark:border-b-gray-200" : "border-b border-b-gray-300 dark:border-b-gray-600";

          let bg = "bg-white dark:bg-gray-900";
          if (isSelected) bg = "bg-blue-200 dark:bg-blue-800";
          else if (isConflict) bg = "bg-red-200 dark:bg-red-900";
          else if (isSameNum && cell !== null) bg = "bg-blue-100 dark:bg-blue-900/50";
          else if (isHighlighted) bg = "bg-gray-100 dark:bg-gray-800";

          let textColor = "text-blue-600 dark:text-blue-400";
          if (isInitial) textColor = "text-gray-900 dark:text-gray-100";
          if (isConflict && !isInitial) textColor = "text-red-600 dark:text-red-400";

          return (
            <button
              key={`${r}-${c}`}
              onClick={() => onCellClick(r, c)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-lg sm:text-xl font-semibold cursor-pointer select-none transition-colors ${borderR} ${borderB} ${bg} ${textColor} ${isInitial ? "font-bold" : ""}`}
            >
              {cell ?? ""}
            </button>
          );
        })
      )}
    </div>
  );
}
