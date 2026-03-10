export type Board = (number | null)[][];
export type Difficulty = "easy" | "medium" | "hard";

const CELLS_TO_REMOVE: Record<Difficulty, number> = {
  easy: 30,
  medium: 40,
  hard: 50,
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function isValid(board: Board, row: number, col: number, num: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === num) return false;
    if (board[i][col] === num) return false;
  }
  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (board[r][c] === num) return false;
    }
  }
  return true;
}

function solve(board: Board): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === null) {
        const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const num of nums) {
          if (isValid(board, r, c, num)) {
            board[r][c] = num;
            if (solve(board)) return true;
            board[r][c] = null;
          }
        }
        return false;
      }
    }
  }
  return true;
}

function countSolutions(board: Board, limit: number = 2): number {
  let count = 0;
  function helper(): boolean {
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === null) {
          for (let num = 1; num <= 9; num++) {
            if (isValid(board, r, c, num)) {
              board[r][c] = num;
              if (helper()) return true;
              board[r][c] = null;
            }
          }
          return false;
        }
      }
    }
    count++;
    return count >= limit;
  }
  helper();
  return count;
}

export function generatePuzzle(difficulty: Difficulty): { puzzle: Board; solution: Board } {
  const board: Board = Array.from({ length: 9 }, () => Array(9).fill(null));
  solve(board);
  const solution: Board = board.map((row) => [...row]);

  const cells = shuffle(
    Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9])
  );

  let removed = 0;
  const toRemove = CELLS_TO_REMOVE[difficulty];

  for (const [r, c] of cells) {
    if (removed >= toRemove) break;
    const backup = board[r][c];
    board[r][c] = null;
    if (countSolutions(board.map((row) => [...row])) === 1) {
      removed++;
    } else {
      board[r][c] = backup;
    }
  }

  return { puzzle: board, solution };
}

export function getConflicts(board: Board, row: number, col: number, num: number): [number, number][] {
  if (num === null || num === 0) return [];
  const conflicts: [number, number][] = [];

  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) conflicts.push([row, i]);
    if (i !== row && board[i][col] === num) conflicts.push([i, col]);
  }

  const boxRow = Math.floor(row / 3) * 3;
  const boxCol = Math.floor(col / 3) * 3;
  for (let r = boxRow; r < boxRow + 3; r++) {
    for (let c = boxCol; c < boxCol + 3; c++) {
      if (r !== row && c !== col && board[r][c] === num) {
        conflicts.push([r, c]);
      }
    }
  }

  return conflicts;
}

export function isBoardComplete(board: Board): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === null) return false;
      if (!isValid(
        board.map((row, ri) => row.map((cell, ci) => (ri === r && ci === c ? null : cell))),
        r, c, board[r][c]!
      )) return false;
    }
  }
  return true;
}
