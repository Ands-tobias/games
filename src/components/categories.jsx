function IconGamepad({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 10v4" />
      <path d="M10 12h4" />
      <path d="M4 14c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2H6c-1.1 0-2 .9-2 2v6z" />
    </svg>
  );
}

export default function Categories({ games = [], selectedGenre, onGenreSelect }) {
  const genres = Array.from(new Set(games.map((game) => game.genre))).sort();

  return (
    <div className="fixed left-0 top-25 h-screen w-64 bg-[url('/side.jpg')] bg-cover bg-center border-r-2 border-purple-500/30 shadow-[4px_0_20px_rgba(168,85,247,0.15)] z-40 overflow-hidden">
      <div className="absolute inset-0 bg-black/95 z-0" />
      <div className="relative z-10 h-full w-full p-6 overflow-y-auto">
        <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-black text-xl uppercase mb-8 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
          <IconGamepad className="h-6 w-6 text-cyan-400" />
          Categorias
        </h3>

        <div className="space-y-3">
          <button
            onClick={() => onGenreSelect(null)}
            className={`group w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center gap-3 border ${
              selectedGenre === null
                ? "bg-cyan-500/20 text-cyan-300 font-bold border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] translate-x-1"
                : "border-transparent text-zinc-400 hover:text-purple-300 hover:bg-purple-500/10 hover:border-purple-500/50 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] hover:translate-x-2"
            }`}
          >
            <IconGamepad className={`h-5 w-5 transition-transform duration-300 ${selectedGenre === null ? 'scale-110' : 'group-hover:scale-110 group-hover:text-purple-400'}`} />
            <span className="tracking-wide">Todos</span>
          </button>

          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => onGenreSelect(genre)}
              className={`group w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center gap-3 border ${
                selectedGenre === genre
                  ? "bg-cyan-500/20 text-cyan-300 font-bold border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.4)] translate-x-1"
                  : "border-transparent text-zinc-400 hover:text-purple-300 hover:bg-purple-500/10 hover:border-purple-500/50 hover:shadow-[0_0_10px_rgba(168,85,247,0.3)] hover:translate-x-2"
              }`}
            >
              <IconGamepad className={`h-5 w-5 transition-transform duration-300 ${selectedGenre === genre ? 'scale-110' : 'group-hover:scale-110 group-hover:text-purple-400'}`} />
              <span className="tracking-wide">{genre}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

