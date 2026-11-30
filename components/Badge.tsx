/** Círculo rojo con un número (avisos pendientes). */
export default function Badge({ count }: { count: number }) {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#FF5A6E] px-1 text-[11px] font-bold leading-none text-white shadow-[0_0_8px_rgba(255,90,110,0.6)]">
      {count}
    </span>
  );
}
