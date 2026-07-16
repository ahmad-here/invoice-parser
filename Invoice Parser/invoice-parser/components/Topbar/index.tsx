import { Bell, Settings, CircleHelp, ChevronDown } from "lucide-react";

export default function TopBar() {
  return (
    <header className="flex h-24 items-center justify-between px-8 pt-4">
      <h1 className="text-3xl font-black tracking-tight text-[#3a3a3a] sm:text-[2.2rem]">
        Parser.io
      </h1>

      <div className="flex items-center gap-3 sm:gap-4">
        <button className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/5 bg-white text-[#7a7a7a] shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:text-[#111111]">
          <Bell size={18} />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-lime-500 ring-2 ring-white" />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 bg-white text-[#7a7a7a] shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:text-[#111111]">
          <Settings size={18} />
        </button>

        <button className="flex h-10 w-10 items-center justify-center rounded-full border border-black/5 bg-white text-[#7a7a7a] shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:text-[#111111]">
          <CircleHelp size={18} />
        </button>

        <button className="flex items-center gap-3 rounded-full bg-transparent pr-1">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#f5d7a7,#8ec7ff,#ffd6e7)] text-sm font-bold text-[#202020] shadow-[0_10px_24px_rgba(0,0,0,0.12)]">
            ACH
          </div>

          <div className="text-left leading-tight">
            <h3 className="text-sm font-semibold tracking-wide text-[#2f2f2f]">
              AHMAD-CH
            </h3>

            <p className="text-sm text-[#7a7a7a]">Client</p>
          </div>

          <ChevronDown size={16} className="text-[#8a8a8a]" />
        </button>
      </div>
    </header>
  );
}