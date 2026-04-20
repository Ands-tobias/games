function IconGamepad({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <line x1="6" x2="10" y1="12" y2="12" />
      <line x1="8" x2="8" y1="10" y2="14" />
      <line x1="15" x2="15.01" y1="13" y2="13" />
      <line x1="18" x2="18.01" y1="11" y2="11" />
      <rect width="20" height="12" x="2" y="6" rx="2" />
    </svg>
  );
}

function IconCastle({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M8 21h8" />
      <path d="M12 3v4" />
      <path d="M4 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v4h1a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z" />
    </svg>
  );
}

function IconGauge({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m12 14 4-4" />
      <path d="M3.34 19a10 10 0 1 1 17.32 0" />
    </svg>
  );
}

function IconSwords({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5" />
      <line x1="13" x2="19" y1="19" y2="13" />
      <line x1="16" x2="20" y1="16" y2="20" />
      <line x1="19" x2="21" y1="21" y2="19" />
      <polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5" />
      <line x1="5" x2="9" y1="14" y2="18" />
      <line x1="7" x2="4" y1="17" y2="20" />
      <line x1="3" x2="5" y1="19" y2="21" />
    </svg>
  );
}

function IconMap({ className }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" />
      <path d="M15 5.764v15" />
      <path d="M9 3.236v15" />
    </svg>
  );
}

const NAV_ITEMS = [
  { id: "acao", label: "Ação", href: "/", Icon: IconGamepad },
  { id: "aventura", label: "Aventura", href: "/games", Icon: IconMap },
  { id: "esporte", label: "Esporte", href: "/sega", Icon: IconGauge },
  { id: "rpg", label: "RPG", href: "/gba", Icon: IconCastle },
  { id: "luta", label: "Luta", href: "/gba", Icon: IconSwords },
];

export default function Sidebar() {
  return (
    <aside
      className="fixed top-20 left-0 z-10 flex h-[calc(100vh-5rem)] w-64 flex-col bg-[#161616] px-4 py-6 text-white"
      aria-label="Categorias de jogos"
    >
      <header className="mb-6 border-b border-zinc-800/80 pb-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-cyan-400">
          CATEGORIES
        </h2>
      </header>

      {/* MENU */}
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(({ id, label, href, Icon }) => (
          <div key={id}>
            <a
              href={href}
              className="flex items-center gap-3 rounded-r-md border-l-4 border-transparent py-3 pl-3 pr-2 font-bold tracking-wide text-zinc-400 transition-colors hover:border-red-500 hover:bg-red-900/20 hover:text-red-400"
            >
              <Icon className="shrink-0" />
              <span>{label}</span>
            </a>
            {id === "rpg" && (
              <div className="my-3 flex justify-center px-2">
                <img
                  src="/sonic.png?v=1"
                  alt="Sonic"
                  className="block w-28 h-auto object-contain drop-shadow-lg"
                />
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}