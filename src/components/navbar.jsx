import Input from "./input";

export default function Navbar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex h-20 items-center justify-between bg-[#111111] pl-10 pr-10 font-medium">
      <div className="text-2xl font-bold text-cyan-400">ANDS-GAMES</div>

      <div className="flex gap-4">
        <a href="/" className="font-bold text-neutral-300">
          INICIO
        </a>
        <a href="/games" className="font-bold text-neutral-300">
          NINTENDO
        </a>
        <a href="/contact" className="font-bold text-neutral-300">
          SEGA
        </a>
        <a href="/login" className="font-bold text-neutral-300">
          GBA
        </a>
      </div>

      <Input />
    </div>
  );
}
