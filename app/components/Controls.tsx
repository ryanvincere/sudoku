"use client";

import { Difficulty } from "../lib/sudoku";

interface ControlsProps {
  difficulty: Difficulty;
  onDifficultyChange: (d: Difficulty) => void;
  onNewGame: () => void;
  timer: string;
}

export default function Controls({
  difficulty,
  onDifficultyChange,
  onNewGame,
  timer,
}: ControlsProps) {
  return (
    <div className="flex items-center justify-center gap-4 flex-wrap mb-4">
      <select
        value={difficulty}
        onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
        className="px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-sm"
      >
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
      <button
        onClick={onNewGame}
        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors"
      >
        New Game
      </button>
      <div className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-mono text-sm min-w-[70px] text-center">
        {timer}
      </div>
    </div>
  );
}
