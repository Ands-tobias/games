import { useEffect, useId, useState } from "react";

const MODAL_TEXT =
  "Este site foi desenvolvido por Ands, com o objetivo de proporcionar uma experiência imersiva no universo dos jogos retrô. O projeto une performance, organização e um design moderno, pensado para destacar os grandes clássicos dos videogames.";

function PlayIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function Banner() {
  const [open, setOpen] = useState(false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div className="relative min-h-[420px] w-full overflow-hidden rounded-2xl md:min-h-[520px] border-2 border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
        <div
          className="absolute inset-0 bg-[url(/banner.jpeg)] bg-cover bg-center transition-transform duration-[10s] hover:scale-105"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"
          aria-hidden
        />
        {/* Adicionando um efeito de scanline típico de telas CRT de arcade */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-36 rounded-b-2xl bg-gradient-to-t from-[#050505] to-transparent"
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[420px] flex-col justify-center gap-5 p-8 md:min-h-[520px] md:max-w-2xl md:p-12">
          

          <div className="space-y-0">
            <h1 className="text-5xl font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-400 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] md:text-6xl lg:text-7xl">
              RETRO <span className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">ARCADE</span>
            </h1>
            <h1 className="text-4xl font-black leading-tight tracking-widest text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] md:text-5xl lg:text-5xl mt-2">
              ANDS
            </h1>
          </div>

          <p className="max-w-xl text-base leading-relaxed text-zinc-300 font-medium md:text-lg drop-shadow-md">
          Reviva os clássicos, um pixel de cada vez.<br/>
          <span className="text-purple-300 font-mono tracking-widest text-sm uppercase mt-2 block animate-pulse">Insira a ficha e comece sua aventura...</span>
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
           
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group cursor-pointer rounded-lg border-2 border-cyan-400 bg-cyan-900/30 px-8 py-3 text-sm font-black tracking-widest text-cyan-300 backdrop-blur-sm transition-all hover:bg-cyan-400 hover:text-black hover:shadow-[0_0_20px_rgba(34,211,238,0.6)] hover:-translate-y-1"
            >
              <span className="flex items-center gap-2">
                DETALHES
              </span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            aria-label="Fechar modal"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 w-full max-w-lg rounded-xl border-2 border-purple-500/50 bg-black p-8 shadow-[0_0_40px_rgba(168,85,247,0.3)]"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-purple-500/30 pb-4">
              <h2
                id={titleId}
                className="text-xl font-black tracking-widest text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
              >
                SOBRE O PROJETO
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-zinc-500 transition hover:bg-purple-900/50 hover:text-purple-300"
                aria-label="Fechar"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <p className="text-base leading-relaxed text-zinc-300 font-medium">{MODAL_TEXT}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-8 w-full rounded-lg bg-purple-600/20 border border-purple-500/50 py-3 text-sm font-bold tracking-widest text-purple-300 transition-all hover:bg-purple-500/40 hover:text-white hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
            >
              FECHAR
            </button>
          </div>
        </div>
      )}
    </>
  );
}
