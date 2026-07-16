import { ReactNode } from "react";

interface UploadStatCardProps {
  icon: ReactNode;
  stat: string | number;
  description: string;
  title?: string;
}

export default function UploadStatCard({
  icon,
  stat,
  description,
  title,
}: UploadStatCardProps) {
  return (
    <div className="w-full rounded-[24px] border border-black/5 bg-white/95 p-6 shadow-[0_10px_28px_rgba(0,0,0,0.08)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(0,0,0,0.1)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f1f1] text-[#787878]">
        {icon}
      </div>

      <div className="mt-5">
        {title ? <p className="text-sm text-[#7b7b7b]">{title}</p> : null}

        <h2 className="mt-1 text-[2rem] font-bold tracking-tight text-[#111111]">
          {stat}
        </h2>

        <p className="mt-1 text-sm leading-snug text-[#7b7b7b]">
          {description}
        </p>
      </div>
    </div>
  );
}