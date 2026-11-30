import type { IdDecoracion } from "@/lib/mock/premios";

/** Dibujos simples de las decoraciones de la isla (provisorios hasta tener arte final). */
export default function IlustracionDecoracion({ id }: { id: IdDecoracion }) {
  return (
    <svg viewBox="0 0 100 70" className="h-full w-full" aria-hidden>
      {id === "fuente" && (
        <>
          <ellipse cx="50" cy="52" rx="30" ry="9" fill="#5E7089" />
          <ellipse cx="50" cy="49" rx="28" ry="8" fill="#5CC8FF" />
          <rect x="46" y="22" width="8" height="26" rx="2" fill="#7F8AA6" />
          <path d="M26 46 C28 18 72 18 74 46" fill="none" stroke="#7FD4FF" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 46 C36 28 64 28 66 46" fill="none" stroke="#B6E6FF" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {id === "faroles" && (
        <>
          <rect x="47" y="30" width="6" height="34" rx="2" fill="#4E5C7E" />
          <circle cx="50" cy="22" r="14" fill="#8E7E59" />
          <rect x="41" y="13" width="18" height="18" rx="4" fill="#FFC857" />
        </>
      )}
      {id === "mascota" && (
        <>
          <ellipse cx="46" cy="42" rx="22" ry="14" fill="#C58A52" />
          <circle cx="66" cy="28" r="11" fill="#C58A52" />
          <ellipse cx="73" cy="20" rx="4" ry="7" fill="#8A5A2F" />
          <circle cx="68" cy="27" r="1.8" fill="#3A2310" />
          <rect x="30" y="50" width="7" height="12" rx="2" fill="#C58A52" />
          <rect x="52" y="50" width="7" height="12" rx="2" fill="#C58A52" />
        </>
      )}
      {id === "jardin" && (
        <>
          <ellipse cx="50" cy="56" rx="32" ry="9" fill="#2F6B4A" />
          <circle cx="34" cy="44" r="7" fill="#FF8FB8" />
          <circle cx="50" cy="38" r="8" fill="#FFC857" />
          <circle cx="66" cy="45" r="7" fill="#B58CFF" />
          <rect x="33" y="48" width="2" height="10" fill="#3FA06A" />
          <rect x="49" y="44" width="2" height="14" fill="#3FA06A" />
          <rect x="65" y="49" width="2" height="9" fill="#3FA06A" />
        </>
      )}
      {id === "globo" && (
        <>
          <ellipse cx="50" cy="28" rx="19" ry="21" fill="#FF5A6E" />
          <path d="M50 7 C38 16 38 40 50 49 C62 40 62 16 50 7Z" fill="#FF8FA0" />
          <path d="M40 46 L46 58 M60 46 L54 58" stroke="#8FA3C8" strokeWidth="1.6" />
          <rect x="43" y="57" width="14" height="9" rx="2" fill="#C58A52" />
        </>
      )}
    </svg>
  );
}
