"use client";

import { useEffect } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extension-placeholder";
import { Bold, Heading1, List, Mic, Sparkles } from "lucide-react";
import { useJarvis } from "@/components/jarvis/JarvisProvider";
import { leerLocal, escribirLocal } from "@/lib/guardadoLocal";
import { buscarContenido } from "@/lib/mock/contenidos";

type Props = {
  id: string;
  cuerpoInicial: string;
};

/**
 * Texto libre del guion (tipo Notion) + barra de herramientas.
 * Va dentro de <Suspense> porque el editor solo funciona en el navegador.
 */
export default function CuerpoGuion({ id, cuerpoInicial }: Props) {
  const { abrir } = useJarvis();
  const clave = `or-guion-${id}-cuerpo`;
  const contexto = buscarContenido(id)?.titulo;

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [3] },
        blockquote: false,
        codeBlock: false,
        code: false,
        horizontalRule: false,
      }),
      Placeholder.configure({ placeholder: "Escribe tu guion aquí…" }),
    ],
    content: cuerpoInicial,
    editorProps: {
      attributes: { class: "editor-guion", "aria-label": "Texto del guion" },
    },
  });

  const activo = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      titulo: e?.isActive("heading", { level: 3 }) ?? false,
      negrita: e?.isActive("bold") ?? false,
      lista: e?.isActive("bulletList") ?? false,
    }),
  });

  // Recuperar lo escrito antes en este navegador y guardar cada cambio
  useEffect(() => {
    if (!editor) return;
    const guardado = leerLocal<string>(clave);
    if (guardado !== null) editor.commands.setContent(guardado, { emitUpdate: false });
    const guardar = () => escribirLocal(clave, editor.getHTML());
    editor.on("update", guardar);
    return () => {
      editor.off("update", guardar);
    };
  }, [editor, clave]);

  const btn = (on: boolean) =>
    `flex h-[44px] w-[44px] items-center justify-center rounded-[12px] transition ${
      on ? "bg-[#3DB5E6]/15 text-[#3DB5E6]" : "text-white"
    }`;

  return (
    <>
      <EditorContent editor={editor} />


      {/* Barra de herramientas */}
      <div className="fixed inset-x-0 bottom-[98px] z-40 mx-auto max-w-[430px] px-[16px]">
        <div className="flex h-[56px] items-center rounded-[22px] border border-[#3B5A9A]/60 bg-[#0B1A44]/95 px-[8px] shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <button
            type="button"
            aria-label="Título de sección"
            aria-pressed={activo?.titulo}
            onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
            className={btn(!!activo?.titulo)}
          >
            <Heading1 size={21} strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label="Negrita"
            aria-pressed={activo?.negrita}
            onClick={() => editor?.chain().focus().toggleBold().run()}
            className={btn(!!activo?.negrita)}
          >
            <Bold size={20} strokeWidth={2.2} />
          </button>
          <button
            type="button"
            aria-label="Lista"
            aria-pressed={activo?.lista}
            onClick={() => editor?.chain().focus().toggleBulletList().run()}
            className={btn(!!activo?.lista)}
          >
            <List size={21} strokeWidth={2.2} />
          </button>

          <span className="mx-[6px] h-[30px] w-px bg-[#3B5A9A]/80" />

          <button
            type="button"
            aria-label="Dictar"
            onClick={() => abrir({ contexto })}
            className="flex h-[44px] w-[44px] shrink-0 items-center justify-center"
          >
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#16306A] text-[#3DB5E6]">
              <Mic size={16} strokeWidth={2.2} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => abrir({ contexto })}
            className="ml-[4px] flex h-[34px] min-w-0 flex-1 items-center justify-center gap-[8px] rounded-full text-[13.5px] font-bold text-white shadow-[0_0_16px_rgba(110,139,255,0.35)]"
            style={{ background: "linear-gradient(90deg, #4FB8F0 0%, #7D8CFF 60%, #9A7BFF 100%)" }}
          >
            <Sparkles size={17} strokeWidth={2} className="shrink-0" />
            <span className="truncate">Mejorar con IA</span>
          </button>
        </div>
      </div>
    </>
  );
}
