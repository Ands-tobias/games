import Input from "./input";

export default function Navbar({ value, onChange, suggestions = [], onSuggestionSelect, activeConsole, onSelectConsole }) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex h-25 items-center justify-between bg-black border-b-2 border-purple-500/30 px-10 shadow-[0_4px_20px_rgba(168,85,247,0.15)]">
      <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 flex items-center gap-2 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]">
       <img src="/logo.png" alt="logo" className="h-20 w-40 inline mr-1 object-contain" />
      </div>

      <div className="flex content-center items-center gap-6">
        <button 
          onClick={() => onSelectConsole('all')} 
          className={`transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] ${activeConsole === 'all' ? 'scale-110 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]' : 'opacity-60 hover:opacity-100'}`}
          title="Todos os Jogos"
        >
          <span className="font-black text-xl italic tracking-tighter text-purple-400 drop-shadow-[0_0_5px_rgba(168,85,247,0.8)]">ALL GAMES</span>
        </button>
        <button 
          onClick={() => onSelectConsole('snes')} 
          className={`transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] ${activeConsole === 'snes' ? 'scale-110 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]' : 'opacity-60 hover:opacity-100'}`}
        >
          <span className="font-black text-xl italic tracking-tighter text-zinc-300 drop-shadow-[0_0_5px_rgba(212,212,216,0.8)]">SUPER NINTENDO</span>
        </button>
        <button 
          onClick={() => onSelectConsole('megadrive')} 
          className={`transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] ${activeConsole === 'megadrive' ? 'scale-110 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]' : 'opacity-60 hover:opacity-100'}`}
          title="Mega Drive / Genesis"
        >
          <span className="font-black text-xl italic tracking-tighter text-blue-400 drop-shadow-[0_0_5px_rgba(96,165,250,0.8)]">MEGA DRIVE</span>
        </button>
        <button 
          onClick={() => onSelectConsole('mastersystem')} 
          className={`transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] ${activeConsole === 'mastersystem' ? 'scale-110 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]' : 'opacity-60 hover:opacity-100'}`}
          title="Master System"
        >
          <span className="font-black text-xl italic tracking-tighter text-blue-600 drop-shadow-[0_0_5px_rgba(37,99,235,0.8)]">MASTER SYSTEM</span>
        </button>
        <button 
          onClick={() => onSelectConsole('gbc')} 
          className={`transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] ${activeConsole === 'gbc' ? 'scale-110 drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]' : 'opacity-60 hover:opacity-100'}`}
          title="Gameboy Color"
        >
          <span className="font-black text-xl italic tracking-tighter text-fuchsia-500 drop-shadow-[0_0_5px_rgba(217,70,239,0.8)]">GAMEBOY COLOR</span>
        </button>
      </div>

      <Input
        value={value}
        onChange={onChange}
        suggestions={suggestions}
        onSuggestionClick={(suggestion) => {
          onSuggestionSelect?.(suggestion);
          onChange(suggestion);
        }}
      />
    </div>
  );
}
