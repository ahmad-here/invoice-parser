import { ReactNode } from "react";

interface StatCardProps {
  icon: ReactNode;
  heading: string;
  stat: string | number;
  progress: string;
}

export default function StatCard({
  icon,
  heading,
  stat,
  progress,
}: StatCardProps) {
  return (
    <div className="w-full rounded-[24px] border border-black/5 bg-white/95 p-5 shadow-[0_10px_28px_rgba(0,0,0,0.08)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f1f1] text-[#787878]">
        {icon}
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-[#7b7b7b]">
          {heading}
        </p>

        <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#111111]">
          {stat}
        </h2>

        <p className="mt-1 text-sm text-[#7b7b7b]">
          {progress}
        </p>
      </div>
    </div>
  );
}