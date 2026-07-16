import { ReactNode } from "react";

interface NotificationItemProps {
  icon: ReactNode;
  title: string;
  time: string;
}

export default function NotificationItem({
  icon,
  title,
  time,
}: NotificationItemProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-white p-4 shadow-[0_8px_20px_rgba(0,0,0,0.06)]">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f1f1f1] text-[#7b7b7b]">
        {icon}
      </div>

      <div>
        <h3 className="max-w-[180px] text-sm font-medium leading-snug text-[#111111]">
          {title}
        </h3>

        <p className="mt-1 text-xs text-[#8a8a8a]">
          {time}
        </p>
      </div>
    </div>
  );
}