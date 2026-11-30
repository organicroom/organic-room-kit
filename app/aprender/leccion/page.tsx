import Leccion from "./Leccion";

export const metadata = { title: "Lección · Organic Room" };

export default function LeccionPage() {
  return (
    <main className="relative isolate mx-auto min-h-dvh max-w-[430px] overflow-x-hidden pb-[190px]">
      <Leccion />
    </main>
  );
}
