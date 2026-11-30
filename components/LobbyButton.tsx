import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import Badge from "./Badge";

type Props = {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
};

/** Botón cuadrado de los costados del lobby (Misiones, Logros, Avisos...). */
export default function LobbyButton({ href, label, icon: Icon, badge = 0 }: Props) {
  return (
    <Link href={href} className="flex w-[64px] flex-col items-center gap-[5px]">
      <span className="relative flex h-[46px] w-[46px] items-center justify-center rounded-[13px] border border-[#3B5A9A]/50 bg-[#0B1A44]/90 shadow-[0_4px_14px_rgba(0,0,0,0.35)]">
        <Icon size={22} strokeWidth={2} className="text-white" />
        <Badge count={badge} />
      </span>
      <span className="whitespace-nowrap text-[12px] leading-none text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.7)]">
        {label}
      </span>
    </Link>
  );
}
