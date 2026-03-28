import { useState, useEffect, useRef } from "react";
import { snesGames } from "./array-snes";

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
      <div className="absolute left-2 top-2 rounded bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-white">
        {game.genre}
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-black/75 px-2 py-2">
        <p className="text-sm font-bold leading-tight text-white">{game.title}</p>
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
      className="mt-auto flex w-full shrink-0 items-center justify-center rounded-b-xl border-t border-cyan-500/40 bg-cyan-400 py-2.5 text-sm font-bold uppercase tracking-wide text-zinc-950 transition hover:bg-cyan-300 active:bg-cyan-500 sm:py-3"
    >
      JOGAR
    </button>
  );

  if (list) {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-900 bg-black transition-all duration-200 hover:border-cyan-400 hover:shadow-[0_0_0_1px_rgba(34,211,238,0.6)] sm:flex-row">
        {imageBlock}
        <div className="flex min-w-0 flex-1 flex-col">
          {description}
          {footer}
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-zinc-900 bg-black transition-all duration-200 hover:border-cyan-400 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1">
      {imageBlock}
      <div className="flex min-h-0 flex-1 flex-col border-t border-zinc-900">
        {description}
        {footer}
      </div>
    </article>
  );
}

export default function SnesGameCards() {
  const [view, setView] = useState("grid");
  const [emulatorGame, setEmulatorGame] = useState(null);
  const [playerPos, setPlayerPos] = useState({ x: 50, y: 50 });
  const [romStatus, setRomStatus] = useState("");
  const [romError, setRomError] = useState("");
  const [isLoadingRom, setIsLoadingRom] = useState(false);
  const [emulatorLoaded, setEmulatorLoaded] = useState(false);
  const gameContainerRef = useRef(null);

  const openEmulator = async (game) => {
    setEmulatorGame(game);
    setPlayerPos({ x: 50, y: 50 });
    setRomStatus(`Carregando emulador SNES9x: ${game.file}`);
    setRomError("");
    setIsLoadingRom(true);
    setEmulatorLoaded(false);

    try {
      const romPath = `/roms/snes/${game.file}`;
      const response = await fetch(romPath);
      if (!response.ok) {
        throw new Error(`Não foi possível carregar ROM: ${response.status}`);
      }
      const arrayBuffer = await response.arrayBuffer();

      setRomStatus(`ROM carregada: ${game.file} (${Math.round(arrayBuffer.byteLength / 1024)} KB). Iniciando emulador...`);

      // Configurar variáveis globais antes de carregar o script
      window.EJS_player = "#game-container";
      window.EJS_gameName = game.title;
      window.EJS_gameData = new Uint8Array(arrayBuffer);
      window.EJS_core = "snes9x";
      window.EJS_pathtodata = "https://cdn.emulatorjs.org/latest/data/";
      window.EJS_startOnLoaded = true;
      window.EJS_fullscreenOnLoaded = false;
      window.EJS_disableDatabases = true;
      window.EJS_debug = false;
      window.EJS_threads = false;
      window.EJS_volume = 0;
      window.EJS_fps = 30;
      window.EJS_lightgun = false;
      window.EJS_cheats = false;
      window.EJS_shaders = false;
      window.EJS_forceLegacyCores = true;

      window.EJS_ready = () => {
        setRomStatus(`Emulador SNES9x pronto: ${game.title}`);
        setIsLoadingRom(false);
        setEmulatorLoaded(true);
      };

      window.EJS_onGameStart = () => {
        setRomStatus(`Jogo iniciado: ${game.title}`);
      };

      // Carregar script do EmulatorJS
      const script = document.createElement("script");
      script.src = "https://cdn.emulatorjs.org/latest/data/loader.js";
      script.onload = () => {
        console.log("EmulatorJS loader carregado");
      };
      script.onerror = () => {
        setRomError("Erro ao carregar EmulatorJS");
        setIsLoadingRom(false);
      };
      document.head.appendChild(script);

    } catch (error) {
      setRomError(error.message);
      setRomStatus("");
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

    // Limpar container
    if (gameContainerRef.current) {
      gameContainerRef.current.innerHTML = "";
    }

    // Limpar variáveis globais
    delete window.EJS_player;
    delete window.EJS_gameName;
    delete window.EJS_gameData;
    delete window.EJS_core;
    delete window.EJS_ready;
    delete window.EJS_onGameStart;

    // Remover script se existir
    const script = document.querySelector('script[src*="emulatorjs.org"]');
    if (script) {
      script.remove();
    }

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  useEffect(() => {
    if (!emulatorGame) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        closeEmulator();
        return;
      }

      const step = 4;
      setPlayerPos((prev) => {
        const coords = { ...prev };

        if (event.key === "ArrowUp") coords.y = Math.max(0, prev.y - step);
        if (event.key === "ArrowDown") coords.y = Math.min(100, prev.y + step);
        if (event.key === "ArrowLeft") coords.x = Math.max(0, prev.x - step);
        if (event.key === "ArrowRight") coords.x = Math.min(100, prev.x + step);

        return coords;
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [emulatorGame]);

  return (
    <section
      className="bg-black px-6 py-10"
      aria-labelledby="games-heading"
    >
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-1 w-8 rounded-full bg-red-500" aria-hidden />
            <h2
              id="games-heading"
              className="text-xl font-bold uppercase tracking-wide text-white md:text-2xl"
            >
              GAMES
            </h2>
          </div>
          
        </div>
        <div
          className="flex gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1"
          role="group"
          aria-label="Alternar visualização"
        >
          <button
            type="button"
            onClick={() => setView("grid")}
            className={`rounded-md p-2 transition ${
              view === "grid"
                ? "bg-zinc-800 text-cyan-400"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            aria-pressed={view === "grid"}
            aria-label="Vista em grade"
          >
            <IconGrid className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={`rounded-md p-2 transition ${
              view === "list"
                ? "bg-zinc-800 text-cyan-400"
                : "text-zinc-500 hover:text-zinc-300"
            }`}
            aria-pressed={view === "list"}
            aria-label="Vista em lista"
          >
            <IconList className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className={
          view === "grid"
            ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            : "flex flex-col gap-4"
        }
      >
        {snesGames.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            list={view === "list"}
            onPlay={openEmulator}
          />
        ))}
      </div>

      {emulatorGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
          <div className="w-full max-w-6xl rounded-xl border border-zinc-700 bg-zinc-950 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">
                Emulador SNES: {emulatorGame.title}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={requestFullscreen}
                  className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-zinc-700"
                >
                  Tela Cheia
                </button>
                <button
                  onClick={closeEmulator}
                  className="rounded-md border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-zinc-700"
                >
                  Fechar
                </button>
              </div>
            </div>
            <div className="relative mx-auto h-[600px] w-full overflow-hidden rounded-lg border border-zinc-800 bg-black">
              {emulatorLoaded ? (
                <div
                  id="game-container"
                  ref={gameContainerRef}
                  className="absolute inset-0 h-full w-full"
                  style={{ transform: 'translateZ(0)', willChange: 'transform' }}
                />
              ) : (
                <>
                  <div
                    className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-cyan-500"
                    style={{ left: `${playerPos.x}%`, top: `${playerPos.y}%` }}
                  />
                  <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(22,24,31,0.35),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(0,255,255,0.15),transparent_50)]" />
                </>
              )}
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-zinc-300">Use as setas do teclado para mover o quadrado. ESC para sair.</p>
              {isLoadingRom && <p className="text-blue-300">{romStatus}</p>}
              {!isLoadingRom && romStatus && <p className="text-emerald-300">{romStatus}</p>}
              {romError && <p className="text-rose-300">{romError}</p>}
            </div>
          </div>
        </div>
      )}    </section>
  );
}
