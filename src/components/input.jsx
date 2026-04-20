import { useState } from "react";

export default function Input({ value, onChange, suggestions = [], onSuggestionClick }) {
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  return (
    <div className="relative w-72">
      <div className="flex h-10 items-center rounded-md border border-zinc-800 bg-black px-3">
        <input
          type="text"
          placeholder="BUSCAR GAMES..."
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setHighlightedIndex(-1);
          }}
          className="w-full bg-transparent text-zinc-50 text-xs outline-none"
        />
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 30 30" fill="#6B7280">
          <path d="M13 3C7.489 3 3 7.489 3 13s4.489 10 10 10a9.95 9.95 0 0 0 6.322-2.264l5.971 5.971a1 1 0 1 0 1.414-1.414l-5.97-5.97A9.95 9.95 0 0 0 23 13c0-5.511-4.489-10-10-10m0 2c4.43 0 8 3.57 8 8s-3.57 8-8 8-8-3.57-8-8 3.57-8 8-8" />
        </svg>
      </div>

      {value && (
        <div className="absolute left-0 right-0 z-20 mt-1 max-h-56 overflow-auto rounded-lg border border-zinc-800 bg-[#111111] shadow-lg">
          {suggestions.length > 0 ? (
            suggestions.map((game, idx) => (
              <button
                key={game.id}
                type="button"
                onMouseEnter={() => setHighlightedIndex(idx)}
                onMouseLeave={() => setHighlightedIndex(-1)}
                onClick={() => onSuggestionClick?.(game.title)}
                className={`w-full text-left px-3 py-2 text-sm transition ${
                  highlightedIndex === idx
                    ? 'bg-cyan-500/20 text-white'
                    : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {game.title}
              </button>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-zinc-500">Nenhuma sugestão</div>
          )}
        </div>
      )}
    </div>
  );
};