/** Moneda dorada de Organic Room. */
export default function Moneda({ size = 17 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full bg-[#FFC857] shadow-[0_0_8px_rgba(255,200,87,0.5)]"
      style={{ width: size, height: size }}
    >
      <span
        className="rounded-full border-2 border-[#E39B1B]"
        style={{ width: size * 0.6, height: size * 0.6 }}
      />
    </span>
  );
}
