"use client";

interface NumPadProps {
  onNumber: (num: number) => void;
  onErase: () => void;
}

export default function NumPad({ onNumber, onErase }: NumPadProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-[360px] sm:max-w-[432px] mx-auto">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
        <button
          key={num}
          onClick={() => onNumber(num)}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-blue-900 text-lg font-semibold text-gray-800 dark:text-gray-200 transition-colors border border-gray-300 dark:border-gray-600"
        >
          {num}
        </button>
      ))}
      <button
        onClick={onErase}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-red-100 dark:bg-red-900/50 hover:bg-red-200 dark:hover:bg-red-800 text-sm font-semibold text-red-600 dark:text-red-400 transition-colors border border-red-300 dark:border-red-600"
      >
        Erase
      </button>
    </div>
  );
}
