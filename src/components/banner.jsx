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
      <div className="relative min-h-[420px] w-full overflow-hidden rounded-2xl md:min-h-[520px]">
        <div
          className="absolute inset-0 bg-[url(/banner.jpeg)] bg-cover bg-center"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-linear-to-r from-black/90 via-black/55 to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-5 h-36 rounded-b-2xl "
          aria-hidden
        />

        <div className="relative z-10 flex min-h-[420px] flex-col justify-center gap-5 p-8 md:min-h-[520px] md:max-w-2xl md:p-12">
          

          <div className="space-y-0">
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              RETRO GAMES
            </h1>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-cyan-400 md:text-5xl lg:text-6xl">
              ANDS
            </h1>
          </div>

          <p className="max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
          Reviva os clássicos, um pixel de cada vez.<br/>
         Insira a ficha e comece sua aventura.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
           
            <button
              type="button"
              onClick={() => setOpen(true)}
              className=" cursor-pointer rounded-lg border border-white/20 bg-black/45 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              DETALHES
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-100 flex items-center justify-center p-4"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            aria-label="Fechar modal"
            onClick={() => setOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-10 w-full max-w-lg rounded-xl border border-zinc-700 bg-zinc-900 p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <h2
                id={titleId}
                className="text-lg font-semibold text-white"
              >
                Sobre o projeto
              </h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                aria-label="Fechar"
              >
                <svg
                  className="h-5 w-5"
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
            <p className="text-sm leading-relaxed text-zinc-300">{MODAL_TEXT}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-6 w-full rounded-lg bg-cyan-500/20 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/30"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
