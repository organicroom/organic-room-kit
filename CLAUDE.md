# Organic Room App — Instrucciones para Claude Code

Este repositorio es la app Organic Room de MW Consulting SpA. Dueño del producto y diseño: Matías Williams.
Lee este archivo completo antes de escribir código. El detalle de producto está en `docs/producto.md` y las pantallas de referencia en `docs/pantallas/`.

## Qué es

App web instalable (PWA) que convierte la creación de contenido en un hábito semanal para profesionales de la salud. Funciona como un juego: cada usuario tiene una consulta en una isla flotante que crece con su progreso.
Meta semanal: 3 guiones listos, 6 videos grabados (3 con guion y 3 yapping), 6 editados y programados.

## Tecnología (no cambiar sin preguntar)

- Next.js (App Router) + TypeScript + Tailwind CSS.
- Supabase para base de datos, inicio de sesión y archivos. Proyecto: `organic-room` (región sa-east-1).
- Publicación en Vercel desde GitHub.
- Diseño mobile first, con versión de escritorio para Guiones, editor, Editar con IA y Jarvis.

## Cómo trabajamos (fase actual: pantallas)

1. Primero se construyen las pantallas con **datos de ejemplo** guardados en archivos locales (`/lib/mock`). No conectar Supabase hasta que Matías lo pida.
2. Una pantalla a la vez. Al terminar cada una, mostrar cómo verla en el navegador (`npm run dev`).
3. Copiar el diseño de las imágenes de `docs/pantallas/` lo más fiel posible: colores, tamaños, espaciados, textos.
4. Componentes reutilizables: menú inferior, botón flotante de Jarvis, tarjetas, barras de progreso, chips de estado y de formato.
5. Nunca poner claves secretas en el código. Las claves van en `.env.local`, que no se sube a GitHub.
6. Explicar cada paso en español simple: Matías no es programador.

## Estilo visual

- Fondo: cielo estrellado azul noche (imagen de fondo) con capa oscura `#071233`.
- Paneles: `#0B1A44`, borde `#3B5A9A` al 50%.
- Acento principal: celeste `#3DB5E6`. Dorado `#FFC857` (monedas, ranking). Verde `#4CD9A0` (hecho). Rojo `#FF5A6E` (grabar, avisos). Lavanda `#B58CFF`. Rosa `#FF8FB8`.
- Barras de progreso: degradado `#1E6BFF` → `#2FD8FF` → `#6BE36A`.
- Tipografía: Poppins. Títulos 22–26 px negrita, texto 12–14 px.
- Íconos de línea (por ejemplo lucide-react). Sin emojis.
- Botones táctiles de al menos 44 px.

## Navegación

Menú inferior de 5 botones: Guiones · Grabar (punto rojo) · **Inicio (centro, destacado, ícono de casa)** · Mi semana · Aprender (ícono de birrete).
Jarvis (el coach de IA) es un botón flotante con micrófono en todas las pantallas, abajo a la derecha.

## Pantallas (orden sugerido de construcción)

1. Inicio (lobby): isla al centro; arriba nombre, nivel, racha, monedas y barra de XP; izquierda Misiones, Logros, Avances; derecha Avisos, Premios, Comunidad; abajo tarjeta de la llave del próximo nivel y tarjeta del bloque de hoy.
2. Guiones: meta de la semana, filtros por estado, tarjetas celestes (con guion) y grises (yapping), botón Nueva idea con micrófono.
3. Editor de guion: propiedades arriba (formato, estado, creado, cuándo se graba) y texto libre tipo Notion.
4. Mi semana y Configura tu semana.
5. Día de grabación, cámara y matriz de ángulos.
6. Misiones (esta semana y Mi camino), Avances (mapa y ranking), Logros, Premios.
7. Aprender, lección y herramientas.
8. Registro, profesión y personaliza tu consulta.
9. Jarvis (hoja de chat con voz y tarjetas de acciones con Deshacer).
10. Comunidad: en el MVP abre https://app.thenextacquisition.com dentro de la app.

## Datos clave

- Estados de un contenido: Idea → Guion → Grabado → Editado → Publicado (los yapping se saltan Guion).
- Tipos: Con guion, Yapping.
- Formatos (con color de chip): POV, Hablando a cámara, Varias escenas, Pantalla verde, Entrevista, Reacción, Pantalla dividida, VLOG, Personajes, Pizarra, Selfie, Frase/Copy, Stocks, Remix, Voz en off.
- Niveles: 1 Consulta cerrada, 2 En apertura, 3 Primer camino, 4 En movimiento, 5 Consulta exitosa.
- Planes: Creador (29 USD), Profesional (59 USD), Organic Room (500 USD, 90 días, incluye Profesional).
- Usar siempre la palabra «consulta», nunca «clínica».
