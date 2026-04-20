import { useState, useEffect, useRef } from "react";
import Categories from "./categories";
import Input from "./input";

const globalStyles = `
  #game-container canvas {
    image-rendering: pixelated !important;
    image-rendering: crisp-edges !important;
    transform: translateZ(0) !important;
    contain: layout style paint !important;
  }
  #game-container {
    contain: layout style paint !important;
    isolation: isolate !important;
  }
`;

// Inject global styles
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = globalStyles;
  document.head.appendChild(style);
}

function IconGrid({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconList({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden
    >
      <line x1="8" x2="21" y1="6" y2="6" />
      <line x1="8" x2="21" y1="12" y2="12" />
      <line x1="8" x2="21" y1="18" y2="18" />
      <line x1="3" x2="3.01" y1="6" y2="6" />
      <line x1="3" x2="3.01" y1="12" y2="12" />
      <line x1="3" x2="3.01" y1="18" y2="18" />
    </svg>
  );
}

function GameCard({ game, list, onPlay }) {
  const imageBlock = (
    <div
      className={`relative shrink-0 overflow-hidden bg-black transition-all duration-200 ${
        list ? "h-36 w-full sm:h-auto sm:w-48" : "aspect-5/3 w-full"
      }`}
    >
      <img
        src={game.cover}
        alt=""
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      <div className="absolute left-2 top-2 rounded bg-purple-600 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white shadow-[0_0_10px_rgba(168,85,247,0.8)]">
        {game.genre}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-3 py-4">
        <p className="text-sm font-bold leading-tight text-cyan-400 drop-shadow-[0_0_5px_rgba(34,211,238,0.8)]">{game.title}</p>
      </div>
    </div>
  );

  const description = (
    <p className="flex-1 px-3 py-2.5 text-xs leading-relaxed text-zinc-400 sm:px-4">
      {game.description}
    </p>
  );

  const footer = (
    <button
      type="button"
      onClick={() => onPlay(game)}
      className="mt-auto flex w-full shrink-0 items-center justify-center rounded-b-xl border-t border-purple-500/40 bg-purple-600/20 hover:bg-purple-500/40 py-2.5 text-sm font-bold uppercase tracking-widest text-purple-300 transition-all active:bg-purple-500/60 sm:py-3 hover:text-white hover:shadow-[inset_0_0_15px_rgba(168,85,247,0.5)]"
    >
      JOGAR
    </button>
  );

  if (list) {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 cursor-pointer transition-all duration-300 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:-translate-y-1 sm:flex-row">
        {imageBlock}
        <div className="flex min-w-0 flex-1 flex-col">
          {description}
          {footer}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 cursor-pointer transition-all duration-300 hover:border-purple-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:-translate-y-1">
      {imageBlock}
      <div className="flex min-h-0 flex-1 flex-col border-t border-zinc-900">
        {description}
        {footer}
      </div>
    </article>
  );
}

export default function GameCards({ searchTerm = "", games = [], platform = "snes", core = "snes9x", title = "GAMES" }) {
  const [view, setView] = useState("grid");
  const [selectedGenre, setSelectedGenre] = useState(null);

  const [emulatorGame, setEmulatorGame] = useState(null);
  const [romStatus, setRomStatus] = useState("");
  const [romError, setRomError] = useState("");
  const [isLoadingRom, setIsLoadingRom] = useState(false);
  const [emulatorLoaded, setEmulatorLoaded] = useState(false);
  const [emulatorStatus, setEmulatorStatus] = useState("fechado");
  const gameContainerRef = useRef(null);

  // Reset page when search or genre changes
  // Removemos a paginação
  useEffect(() => {
    // nothing to reset
  }, [searchTerm, selectedGenre, games]);

  // Filtrar games baseado em searchTerm e selectedGenre
  const filteredGames = games.filter((game) => {
    const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         game.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === null || game.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });



  const openEmulator = async (game) => {
    setEmulatorGame(game);
    setRomStatus(`Carregando: ${game.title}`);
    setRomError("");
    setIsLoadingRom(true);
    setEmulatorLoaded(false);
    setEmulatorStatus("carregando");

    try {
      const gamePlatform = game.platform || platform;
      const gameCore = game.core || core;
      const romPath = `/roms/${gamePlatform}/${game.file}`;

      // Limpar scripts antigos
      document.querySelectorAll('script[src*="emulatorjs.org"]').forEach((item) => item.remove());

      // Configuração básica
      window.EJS_player = "#game-container";
      window.EJS_gameName = game.title;
      window.EJS_gameUrl = romPath;
      window.EJS_core = gameCore;
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/latest/data/";
      window.EJS_startOnLoaded = true;

      window.EJS_ready = () => {
        setRomStatus(`Pronto: ${game.title}`);
        setIsLoadingRom(false);
        setEmulatorLoaded(true);
        setEmulatorStatus("rodando");
      };

      const script = document.createElement("script");
      script.src = "https://cdn.emulatorjs.org/latest/data/loader.js";
      script.onerror = () => {
        setRomError("Erro ao carregar emulador");
        setIsLoadingRom(false);
      };
      document.head.appendChild(script);

      // Timeout
      setTimeout(() => {
        if (!emulatorLoaded) {
          setRomError("Timeout ao carregar");
          setIsLoadingRom(false);
        }
      }, 15000);

    } catch (error) {
      setRomError(error.message);
      setIsLoadingRom(false);
    }
  };

  const requestFullscreen = () => {
    const container = document.getElementById('game-container');
    if (container && container.requestFullscreen) {
      container.requestFullscreen();
    }
  };

  const closeEmulator = () => {
    setEmulatorGame(null);
    setRomStatus("");
    setRomError("");
    setIsLoadingRom(false);
    setEmulatorLoaded(false);
    setEmulatorStatus("fechado");

    // Limpar container
    if (gameContainerRef.current) {
      gameContainerRef.current.style.display = 'none';
      gameContainerRef.current.innerHTML = "";
    }

    // Remover scripts
    document.querySelectorAll('script[src*="emulatorjs.org"]').forEach((s) => s.remove());

    // Limpar variáveis globais
    ['EJS_player', 'EJS_gameName', 'EJS_gameUrl', 'EJS_core', 'EJS_ready'].forEach((key) => {
      delete window[key];
    });

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    return () => {
      closeEmulator();
    };
  }, []);

  useEffect(() => {
    if (!emulatorGame) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        window.location.reload();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [emulatorGame]);

  return (
    <>
      <Categories games={games} selectedGenre={selectedGenre} onGenreSelect={setSelectedGenre} />
      <section
        className="px-6 py-10"
        aria-labelledby="games-heading"
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2 w-8 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" aria-hidden />
              <h2
                id="games-heading"
                className="text-2xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.4)] md:text-3xl"
              >
                {title}
              </h2>
            </div>
            <p className="text-sm text-purple-300/70 mt-1 font-mono tracking-widest">BUSCANDO: {searchTerm || 'TODOS'}</p>
          </div>
          <div className="flex items-center gap-4">
            <div
              className="flex gap-1 rounded-lg border border-purple-500/30 bg-black/50 p-1"
              role="group"
              aria-label="Alternar visualização"
            >
              <button
                type="button"
                onClick={() => setView("grid")}
                className={`rounded-md p-2 transition-all ${
                  view === "grid"
                    ? "bg-purple-500/20 text-cyan-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                    : "text-zinc-600 hover:text-purple-400"
                }`}
                aria-pressed={view === "grid"}
                aria-label="Vista em grade"
              >
                <IconGrid className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                className={`rounded-md p-2 transition-all ${
                  view === "list"
                    ? "bg-purple-500/20 text-cyan-400 shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                    : "text-zinc-600 hover:text-purple-400"
                }`}
                aria-pressed={view === "list"}
                aria-label="Vista em lista"
              >
                <IconList className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div
          className={
            view === "grid"
              ? "w-full max-w-[calc(100vw-22rem)] mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              : "w-full max-w-[calc(100vw-22rem)] mx-auto flex flex-col gap-4"
          }
        >
          {filteredGames.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              list={view === "list"}
              onPlay={openEmulator}
            />
          ))}
        </div>



        {filteredGames.length === 0 && (
          <div className="text-center py-16 border-2 border-dashed border-zinc-800 rounded-2xl mx-auto max-w-[calc(100vw-22rem)]">
            <p className="text-purple-400 font-mono tracking-widest text-lg drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]">GAME NOT FOUND</p>
          </div>
        )}

        {emulatorGame && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
            <div className="w-full max-w-6xl rounded-2xl border-2 border-purple-500/50 bg-black p-4 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
              <div className="mb-4 flex items-center justify-between border-b border-purple-500/30 pb-4">
                <h3 className="text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
                  EMULADOR: {emulatorGame.title}
                </h3>
                <div className="flex gap-3">
                  <button
                    onClick={requestFullscreen}
                    className="rounded-lg border border-cyan-500/50 bg-cyan-500/10 px-4 py-2 text-sm font-bold tracking-widest text-cyan-400 transition hover:bg-cyan-500/30 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                  >
                    FULLSCREEN
                  </button>
                  <button
                    onClick={() => {
                      closeEmulator();
                      window.location.reload();
                    }}
                    className="rounded-lg border border-purple-500/50 bg-purple-500/10 px-4 py-2 text-sm font-bold tracking-widest text-purple-400 transition hover:bg-purple-500/30 hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                  >
                    FECHAR
                  </button>
                </div>
              </div>
              <div className="relative mx-auto h-[600px] w-full overflow-hidden rounded-xl border-2 border-zinc-800 bg-[#050505] shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
                <div
                  id="game-container"
                  ref={gameContainerRef}
                  className="absolute inset-0 h-full w-full"
                  style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                />

                {!emulatorLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/90">
                    <div className="space-y-4 text-center">
                      <div className="mx-auto w-12 h-12 border-4 border-cyan-500/30 border-t-cyan-400 rounded-full animate-spin"></div>
                      <p className="text-sm font-mono tracking-widest text-purple-400 animate-pulse">LOADING CORE...</p>
                      {isLoadingRom && <p className="text-xs font-mono text-cyan-500">{romStatus}</p>}
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-xl bg-zinc-950/50 p-4 border border-zinc-900">
                <div className="space-y-1 font-mono text-xs">
                  <p className="text-zinc-500 tracking-wider">STATUS: <span className="text-cyan-400">{emulatorStatus.toUpperCase()}</span></p>
                  {isLoadingRom && <p className="text-blue-400">{romStatus}</p>}
                  {!isLoadingRom && romStatus && <p className="text-emerald-400">{romStatus}</p>}
                  {romError && <p className="text-rose-500 font-bold">{romError}</p>}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (emulatorGame) {
                        closeEmulator();
                        setTimeout(() => openEmulator(emulatorGame), 200);
                      }
                    }}
                    className="rounded border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-mono tracking-widest text-zinc-400 transition hover:border-cyan-500/50 hover:text-cyan-400"
                  >
                    RELOAD
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      closeEmulator();
                      if (emulatorGame) setTimeout(() => openEmulator(emulatorGame), 200);
                    }}
                    className="rounded border border-rose-900/50 bg-rose-950/30 px-3 py-1.5 text-xs font-mono tracking-widest text-rose-500/70 transition hover:border-rose-500/50 hover:text-rose-400"
                  >
                    RESET AUDIO
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
