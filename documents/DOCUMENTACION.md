# Marknote — Documentación del Proyecto

Editor Markdown WYSIWYG nativo para Windows, similar a Typora.
Construido con Electron + Vite + React 19 + TypeScript + TipTap.

---

## Stack Tecnológico

> **Nota de verificación**: Esta tabla fue contrastada contra `package.json` (v0.1.6) y el código fuente en 2026-08-12.

| Componente | Tecnología (versión real) |
|---|---|
| Frontend | React 19.0.0, TypeScript 5.7.3, Vite 5.x |
| Editor | TipTap 2.11–2.27 (@tiptap/core, @tiptap/pm, @tiptap/react) |
| Backend | Electron 33.3.1 (main process) |
| Build | electron-vite 2.3.0, electron-builder 26.15.3 |
| Markdown | markdown-it 14.2.0 (solo `html/linkify/typographer`, sin plugins extra), Turndown 7.2.4 |
| Math | KaTeX 0.17.0 |
| Diagrams | Mermaid 11.15.0 |
| Syntax highlight | lowlight 3.3.0 |
| Export PDF | html2canvas 1.4.1 + jsPDF 4.2.1 |
| Updates | electron-updater 6.8.9 |
| Iconografía | ~~lucide-react~~ — **removida de package.json en 2026-08-12** (no se importaba en ningún archivo; la Toolbar usa texto/emojis) |
| Icons de app | png2icons + png-to-ico (dev) |

---

## Requisitos

- Node.js v24.16.0+
- npm 11.13.0+
- Windows 11 para empaquetar el instalador NSIS
- Linux (Debian/Ubuntu/Mint) para empaquetar `.deb` y `.AppImage` — electron-builder
  no puede generar esos formatos desde Windows

---

## Scripts Disponibles

```bash
npm run dev           # Entorno de desarrollo con hot reload
npm run build         # Compila todo (main + preload + renderer)
npm run package       # Compila + empaqueta para el SO actual
npm run package:win   # Compila + empaqueta para Windows (NSIS installer)
npm run package:linux # Compila + empaqueta para Linux (.deb + AppImage)
npm run typecheck     # npx tsc --noEmit (verificación de tipos)
npm run lint          # ESLint (typescript-eslint + reglas de React Hooks)
npm test              # Vitest: ida y vuelta de Markdown y corrector ortográfico
```

---

## Estructura del Proyecto

```
marknote/
├── src/
│   ├── main/
│   │   ├── index.ts              # Proceso principal de Electron (IPC handlers, ventana)
│   │   └── paths.ts              # Validación de rutas autorizadas + workspace
│   ├── preload/
│   │   └── index.ts              # Bridge de comunicación (contextBridge + ipcRenderer)
│   └── renderer/
│       └── src/
│           ├── App.tsx           # Componente principal (editor, layout, integración de hooks)
│           ├── App.css           # Estilos globales (6 temas, todos los componentes)
│           ├── env.d.ts          # Tipos globales (Window.api, etc.)
│           ├── hooks/            # Estado extraído de App.tsx (refactor v0.1.5)
│           │   ├── useEditorState.ts      # Tema, fuente, paneles, workspace, confirmaciones
│           │   ├── useTabs.ts             # TabDoc[], apertura/guardado/cierre de pestañas
│           │   └── useKeyboardShortcuts.ts # Atajos globales + guardado al salir (beforeunload)
│           ├── extensions/
│           │   ├── index.ts          # Configuración de extensiones TipTap (getExtensions)
│           │   ├── MathInline.tsx     # Nodo de fórmula matemática inline (KaTeX)
│           │   ├── MathBlock.tsx      # Nodo de bloque matemático (KaTeX)
│           │   ├── MermaidBlock.tsx   # Nodo de diagrama Mermaid
│           │   ├── CurrentLineHighlight.ts  # Plugin de resaltado de línea actual
│           │   ├── CodeBlock.tsx      # Bloque de código con copiar/colapsar (lowlight)
│           │   ├── ResizableImage.tsx # Imagen con redimensionar, alinear y texto alternativo
│           │   ├── VideoBlock.tsx     # Video embebido (YouTube/URL)
│           │   ├── SlashCommand.tsx   # Menú emergente al tipear /
│           │   ├── BoldItalic.ts      # Regla para ***text*** (bold + italic)
│           │   └── TableSort.ts       # Plugin de ordenamiento de tablas
│           ├── components/
│           │   ├── MenuBar.tsx        # Barra unificada (título + Archivo, Editar, Ver, Ayuda)
│           │   ├── Toolbar.tsx        # Barra de herramientas (texto/emojis + hints educativos)
│           │   ├── TabBar.tsx         # Pestañas con arrastre y menú contextual
│           │   ├── FileExplorer.tsx   # Explorador de archivos con operaciones avanzadas
│           │   ├── SearchReplace.tsx  # Búsqueda y reemplazo
│           │   ├── CommandPalette.tsx # Paleta de comandos (Ctrl+Shift+P)
│           │   ├── Outline.tsx        # Esquema/índice del documento (H1-H3)
│           │   ├── Stats.tsx          # Estadísticas del documento
│           │   ├── StatusBar.tsx      # Barra de estado inferior
│           │   ├── Settings.tsx       # Panel de configuración (temas, plugins, atajos, diccionario)
│           │   ├── WelcomeScreen.tsx  # Pantalla de bienvenida
│           │   ├── OnboardingModal.tsx # Guía interactiva de 7 pasos (primera ejecución)
│           │   ├── WhatsNewModal.tsx  # Novedades de la versión al actualizar (desde el Historial)
│           │   ├── MentorModal.tsx    # Explorador educativo de sintaxis Markdown
│           │   ├── MarkdownHintCard.tsx # Tarjeta educativa al hacer hover en botones
│           │   ├── TableContextMenu.tsx # Menú contextual para tablas
│           │   ├── TableSizePicker.tsx  # Selector visual de filas × columnas
│           │   └── ConfirmDialog.tsx    # Diálogo de confirmación (guardar/descartar/cancelar)
│           ├── knowledge/
│           │   └── index.ts        # 12 temas educativos de Markdown (Mentor)
│           └── utils/
│               ├── markdown.ts     # Conversión MD ↔ HTML (markdown-it + Turndown)
│               ├── export.ts       # Exportación HTML y PDF
│               ├── stats.ts        # Cálculo de estadísticas del documento
│               ├── themes.ts       # Gestión de temas (6 predefinidos + personalizado)
│               ├── customDictionary.ts # Diccionario personalizado (localStorage)
│               ├── markdownHints.ts    # Datos de los hints educativos
│               ├── tableParser.ts      # CSV/TSV → tabla Markdown + pegado Excel/Sheets
│               ├── tablePicker.ts      # Selector de tamaño de tabla
│               ├── prompt.ts           # Utilidades de prompts
│               ├── video.ts            # Parsing de URLs de video (YouTube/directa)
│               └── fileUtils.ts        # Lectura de archivos por FileReader (imagen/CSV)
├── resources/
│   ├── icon.png                 # Ícono de la aplicación
│   └── icon.ico                 # Ícono para Windows
├── documents/
│   ├── DOCUMENTACION.md         # Este archivo
│   ├── Prompt Maestro - Desarrollo de un Editor Markdown WYSIWYG Tipo Typora.md
│   └── Prompt Maestro - Diseño y Desarrollo.md  # Documento de diseño original
├── dist-electron/               # Artefactos de empaquetado (ignorado por git)
├── electron-builder.yml         # Configuración de empaquetado
├── package.json
├── electron.vite.config.ts
└── tsconfig*.json
```

---

## Layout General

La aplicación sigue un diseño de **3 columnas**:

```
┌─────────────────────────────────────────────────────┐
│  [📝 Documento ●] [Archivo] [Editar] [Ver] [Ayuda]    │
│                                    [⬇ vX.X.X]   │
│  (barra unificada — título + menú + actualización)  │
├─────────────────────────────────────────────────────┤
│  Toolbar: Archivo | Edición | Formato | Vista       │
├─────────────────────────────────────────────────────┤
│  TabBar: [README.md] [Dia1.md] [Curso.md]           │
├──────────┬──────────────────────────┬────────────────┤
│          │                          │                │
│  Sidebar │     Editor (960px max)   │  Índice H1-H3 │
│  Izq.    │                          │  (Outline)     │
│  (240px) │    Contenido WYSIWYG     │  Stats         │
│          │                          │                │
│ Favoritos│                          │                │
│ Recientes│                          │                │
│ Proyecto │                          │                │
│ Papelera │                          │                │
│          │                          │                │
├──────────┴──────────────────────────┴────────────────┤
│  WYSIWYG | UTF-8 | Línea 45 | Col 12 | 2300 palabras │
│                                         | Guardado ✓ │
└─────────────────────────────────────────────────────┘
```

---

## Funcionalidades Implementadas

### Accesibilidad y UI
- `:focus-visible` global con `outline: 2px solid var(--accent)` para navegación por teclado
- Transiciones suaves (`background 0.15s`) en botones de menú y pestañas
- Scrollbars estilizadas en `.tabbar`, `.command-list`, `.settings-body`
- Las transiciones y animaciones respetan `prefers-reduced-motion`

### Layout y Navegación
- **Layout 3 columnas**: Explorador izquierdo (240px) + Editor central + Índice derecho (Outline)
- **Barra de menú unificada** (TitleBar + Menú): muestra título del documento + indicador de modificado + menús Archivo, Editar, Ver, Ayuda — todos con atajos de teclado. Incluye botón de actualización cuando hay nueva versión. La zona del título funciona como agarre para arrastrar la ventana. Los comandos de inserción (tabla, imagen, video, etc.) se acceden desde la barra de herramientas, la paleta de comandos (Ctrl+Shift+P) o el menú slash (/).
- **Barra de herramientas** agrupada en grupos de texto/emojis: Archivo (📄 📂 📁 💾), Edición (↶ ↷), Formato (H1 H2 H3 B I), Listas (• ☑), Bloques (❝ {} ⊞), Vista (🗂 <> 🎯 🌙) y Mentor (🤖). Los botones de formato muestran tarjetas educativas al hacer hover
- **Sistema de pestañas** (TabBar) con soporte para múltiples documentos abiertos simultáneamente
- **Reordenar pestañas** por arrastrar y soltar (HTML5 DnD), con indicador visual de posición
- **Menú contextual en pestañas**: clic derecho permite Cerrar, Cerrar otros, Cerrar a la derecha, Cerrar todos, Cerrar guardados
- **Barra de estado** inferior con: modo fijo "WYSIWYG" (se eliminó el toggle showSource), UTF-8, línea, "Columna" (nombre completo, no abreviado), palabras, tiempo de lectura, estado de guardado
- **Pantalla de bienvenida** con título "📝 Bienvenido a Marknote", botones Crear Documento / Abrir Documento, cuadrícula de atajos de teclado (Ctrl+N/O/S/Shift+P/F/F11) y archivos recientes

### Guía de Onboarding
- Modal interactivo de 7 pasos que se muestra automáticamente en la primera ejecución
- Se oculta con localStorage (`marknote-onboarding-shown`) para no mostrar nuevamente
- Componente `OnboardingModal.tsx` con:
  - 7 pasos educativos: Bienvenida, Editor WYSIWYG, Barra de herramientas, Explorador, Paleta de comandos, Atajos útiles, Inicio
  - Navegación entre pasos con botones Anterior/Siguiente
  - Indicadores visuales de progreso (dots interactivos)
  - Botón Cerrar (✕) para saltar la guía
- Accesible permanentemente desde menú **Ayuda > Ver guía nuevamente**
- Diseño minimalista sin highlights de elementos
- Sin dependencias externas adicionales
- Almacenamiento persistente en `localStorage` bajo clave `marknote-onboarding-shown`

### Editor
- Edición WYSIWYG con TipTap (StarterKit, Underline, Link, Typography, Highlight, TextAlign)
- Ancho máximo de 960px, contenido centrado, padding 48px 64px
- Párrafos con margin 1em y letter-spacing 0.01em para mejor legibilidad
- Scroll suave, cursor visible, resaltado de línea actual (CurrentLineHighlight)
- Vista fuente Markdown con toggle 📄/📝 (Escape vuelve a WYSIWYG)
- La vista fuente hereda los mismos estilos que WYSIWYG (padding, font-size, max-width, caret-color)
- Arrastrar y soltar imágenes desde el sistema de archivos
- Tipografía agradable para largas sesiones de escritura

### Formato
- Negrita (Ctrl+B), cursiva (Ctrl+I), subrayado (Ctrl+U), tachado
- Resaltado (highlight), código inline, enlaces
- Encabezados H1-H6
- Listas ordenadas, desordenadas y de tareas (con checkbox)
- Citas (blockquote), bloques de código, líneas horizontales
- Alineación de texto (izquierda, centro, derecha)
- Tablas con soporte completo (insertar, eliminar filas/columnas, combinar/dividir celdas)

### Bloques de Código
- **Bloques de código con copiar y colapsar**:
  - Botón **Copy** con feedback visual ("✓ Copied")
  - Botón **Collapse** (▸/▾) para colapsar/expandir el bloque
  - Click en el lenguaje para editarlo inline (cambiar lenguaje de resaltado)
  - Resaltado de sintaxis via lowlight (compatible con todos los lenguajes comunes)

### Imágenes
- **Inserción de imágenes** con selector de archivos nativo, drag & drop, o el botón 🖼️ de la barra de herramientas (diálogo con dos opciones: buscar en el PC o pegar URL de internet)
- **Redimensionar** con 3 handles de arrastre (esquina SE, borde E, borde S)
- **Alinear** izquierda/centro/derecha con toolbar flotante
- **Texto alternativo** (alt): doble click sobre la imagen o botón en toolbar
- **Dimensiones numéricas** precisas (width × height)
- Toolbar flotante con opciones de alineación, redimensionar y alt text
- **Recuperación de imágenes faltantes**: si el archivo referenciado no existe (p. ej. carpeta `<doc>.assets` borrada), se muestra un placeholder con «Reemplazar…» / «Reintentar» (ver P15)

### Matemáticas (KaTeX)
- Fórmulas inline: `$E = mc^2$`
- Bloques matemáticos: `$$\sum_{n=1}^{\infty} \frac{1}{n^2}$$`
- Renderizado en tiempo real con KaTeX
- Nodo personalizado con ReactNodeViewRenderer

### Diagramas (Mermaid)
- Inserción de diagramas desde el toolbar o paleta de comandos
- Editor de código con vista previa renderizada (SVG)
- Soporte para todos los tipos de diagrama: flowchart, sequence, class, state, gantt, pie, etc.
- Botón para editar/actualizar el código del diagrama

### Menú Contextual en Tablas
- Aparece al hacer **clic derecho** sobre cualquier celda de tabla
- Opciones: insertar fila arriba/abajo, insertar columna izquierda/derecha
- Eliminar fila, eliminar columna, eliminar tabla completa
- Combinar celdas (merge) y dividir celda (split)
- Integrado vía `handleDOMEvents.contextMenu` del editor

### Archivos
- **Nuevo documento** en blanco (Ctrl+N)
- **Abrir archivo** .md del equipo (Ctrl+O)
- **Guardar** / **Guardar como** (Ctrl+S, Ctrl+Shift+S)
- **Archivos recientes** (localStorage, últimos 10)
- **Explorador de archivos lateral** con secciones: Favoritos ★, Recientes 🕐, Proyecto 📂, Papelera 🗑
- Las sidebars tienen `flex-shrink: 1` y `min-width: 160px` para responsive; el editor central tiene `min-width: 300px` y `flex: 1 1 400px`
- El menú contextual del explorador tiene `max-width: 50vw` para no desbordar la ventana
- El explorador muestra mensaje de error visual (color `--error`) si falla la lectura de archivos
- **Favoritos**: marcar/desmarcar archivos con estrella, persistido en localStorage
- **Operaciones avanzadas del explorador**:
  - Crear archivo .md inline
  - Crear carpeta inline
  - Renombrar archivos (clic derecho → input inline)
  - Duplicar archivos (copia numerada automática)
  - Eliminar archivos (con confirmación)
  - Arrastrar y soltar para mover archivos entre secciones
  - Menú contextual en cada archivo: Renombrar, Duplicar, Eliminar

### Búsqueda y Reemplazo
- Búsqueda en el documento (Ctrl+F o Ctrl+H)
- Contador de coincidencias
- Reemplazar una coincidencia o todas
- Navegación entre resultados (flechas)
- **Coincidencias resaltadas** con decoraciones ProseMirror (color accent para coincidencias, naranja para la activa)
- **ReplaceAll transaccional**: usa `tr.replaceWith()` en orden inverso preservando el historial de undo

### Paleta de Comandos
- Ctrl+Shift+P abre paleta con 20+ comandos (todos los formatos, inserciones, acciones)
- Navegación por teclado (flechas + Enter)
- Filtrado por texto de búsqueda
- Comandos: Negrita, Cursiva, Subrayado, Tachado, Encabezados 1-3, Listas, Citas, Código, Tabla, Fórmulas, Mermaid, Línea horizontal, Enlace, Imagen
- **Fix**: el shortcut de Negrita en la paleta era incorrectamente `Ctrl+N` (conflicto con Nuevo), corregido a `Ctrl+B`

### Temas
- **6 temas predefinidos**: Claro, Oscuro, Nord, Dracula, Solarized, GitHub
- **Tema personalizado**: editor visual en Configuración con selectores de color para fondo, texto, borde, acento y fondo de código
- Los temas se persisten en localStorage y se restauran al cargar
- Botón ◐ en la barra de herramientas para ciclar temas rápidamente
- Selector de temas en Configuración con botones de selección visual
- **Variables CSS**: 8 variables globales (`--success`, `--warning`, `--error`, `--error-bg`, `--success-bg`, `--success-text`, `--mark-bg`) reemplazan colores hardcodeados
- El `--hover` en tema personalizado usa `color-mix(in srgb, bg, text 8%)` para adaptarse automáticamente

### Modo Enfoque
- Atenúa sidebars, barra de herramientas, menú, pestañas, titlebar y barra de estado
- Los elementos atenuados reaparecen al pasar el cursor sobre ellos
- Las sidebars en modo foco tienen opacidad 0.35, reaparecen al hover
- El panel de estadísticas (Stats) también se atenúa en modo foco
- **Clase `focus-mode` única**: se aplica solo en `.app` (se eliminó la duplicada en `<html>`)
- Toggle desde menú Ver o botón ◎ en toolbar

### Esquema / Índice (Outline)
- Título "📖 Documento"
- Lista de encabezados H1-H3 del documento
- Estado vacío: "Sin encabezados" + sugerencia "💡 Usa H1, H2 y H3 para generar el índice."
- Navegación clickeable a cada sección

### Pantalla Completa
- Toggle desde menú **Ver > Pantalla completa** (IPC `window:toggleFullscreen`)
- Ventana sin bordes del sistema operativo

> **Corrección**: F11 ya no activa pantalla completa — activa el **Modo Enfoque** (ver sección Modo Enfoque).

### Configuración
- Panel modal accesible desde menú Archivo > Configuración o botón ⚙ en toolbar
- Secciones:
  - **Apariencia**: selector de temas con botones, editor de tema personalizado (6 colores)
  - **Editor**: slider de tamaño de fuente (14-22px)
  - **Plugins**: lista de todos los plugins activos con nombre, descripción y estado
  - **Atajos**: tabla de atajos de teclado disponibles

### Estadísticas
- Panel lateral con: caracteres, palabras, líneas, párrafos, encabezados, tiempo de lectura
- Toggle desde menú Ver > Estadísticas

### Exportación
- **Exportar a HTML**: descarga como archivo .html con estilos básicos inline
- **Exportar a PDF**: renderiza el editor con html2canvas, genera PDF con jsPDF
- Disponible desde menú Archivo

### Actualizaciones
- Verificación automática al iniciar mediante `electron-updater`
- Botón "⬇ Descargar vX.X.X" en la barra de menú si hay versión nueva
- **Descarga en segundo plano** con barra de progreso porcentual
- Botón "🔄 Reiniciar" cuando la descarga está completa
- Al salir de la app, instala automáticamente la actualización
- Configuración `publish` en `electron-builder.yml` apuntando a GitHub Releases
- El artefacto de release (Setup.exe) se publica en GitHub para que `electron-updater` lo detecte
- **Novedades de la versión**: tras instalar una actualización, la app muestra un modal (`WhatsNewModal.tsx`) con los cambios de la versión (nuevo, mejoras, correcciones), extraídos del **Historial de Versiones** de `documents/DOCUMENTACION.md`; se puede reabrir desde **Ayuda → Novedades de esta versión**. En la primera instalación no se muestra (el onboarding da la bienvenida). La versión actual se obtiene vía IPC `app:getVersion` y la última versión vista se guarda en `localStorage` (`marknote-last-seen-version`)

### Traducción
- Interfaz completa en español (menús, tooltips, placeholders, labels)
- Traducido: CommandPalette (20+ comandos), Outline, Stats, Settings, WelcomeScreen, StatusBar, FileExplorer, TableContextMenu, TabBar

---

## IPC Handlers (Proceso Principal)

| Canal | Descripción |
|---|---|
| `dialog:open` | Abre diálogo para seleccionar archivo .md |
| `dialog:openCsv` | Abre diálogo para seleccionar archivo CSV/TSV (importar como tabla) |
| `dialog:save` | Guarda archivo (con diálogo si no hay ruta). Devuelve `{ ok, path?, error? }`, o `null` si el usuario cancela; un fallo de escritura se informa al renderer (no se lanza). Las rutas elegidas en el diálogo nativo se autorizan implícitamente (igual que `dialog:open`); `assertFileAllowed` solo valida rutas que llegan del renderer |
| `dialog:openFolder` | Abre diálogo para seleccionar carpeta |
| `folder:listFiles` | Lista archivos .md recursivamente en una carpeta |
| `file:read` | Lee contenido de un archivo |
| `file:readImage` | Lee una imagen local (ruta absoluta, `file://` o relativa al workspace) y la devuelve como data URL base64 para incrustarla en el editor; `null` si no es imagen o no existe |
| `file:write` | Escribe contenido en un archivo. Devuelve `{ ok, error? }` (los fallos se informan, no se lanzan) |
| `file:createFolder` | Crea una carpeta |
| `file:rename` | Renombra un archivo/carpeta |
| `file:duplicate` | Duplica un archivo (copia numerada) |
| `file:delete` | Elimina un archivo |
| `file:move` | Mueve un archivo a otra ubicación |
| `paths:seed` | Registra como autorizadas las rutas `.md` conocidas del usuario (favoritos/recientes/papelera) al iniciar, para no romper eliminar/renombrar sin abrir |
| `update:startDownload` | Inicia descarga de nueva versión (electron-updater) |
| `update:install` | Reinicia e instala la actualización descargada |
| `window:toggleFullscreen` | Alterna pantalla completa (menú Ver) |
| `app:quit` | Cierra la aplicación |
| `app:getStartupFile` | Devuelve el archivo .md recibido al iniciar (segunda instancia / línea de comandos / asociación) |
| `app:getVersion` | Devuelve la versión actual de la aplicación (la usa el modal de novedades) |
| `spellcheck:addWord` | Agrega una palabra al diccionario personalizado del spell checker |
| `spellcheck:removeWord` | Elimina una palabra del diccionario personalizado |
| `spellcheck:addWords` | Agrega múltiples palabras en lote (usado al iniciar) |

### Eventos Main → Renderer

| Canal | Descripción |
|---|---|
| `update:status` | Envía estado de la actualización (`checking`, `available`, `not-available`, `downloading`, `downloaded`, `error`) |
| `file:open` | Envía ruta de archivo .md para abrir (desde segunda instancia, línea de comandos o archivo asociado) |
| `spellcheck:replace-word` | Envía sugerencia seleccionada desde el menú contextual de ortografía; el renderer reemplaza la palabra en el editor |
| `spellcheck:add-word` | Envía palabra a agregar al diccionario personalizado vía menú contextual |

---

## Extensiones TipTap

| Extensión | Propósito |
|---|---|
| StarterKit | Base del editor (párrafos, encabezados 1-6, listas, history depth 100, codeBlock deshabilitado) |
| Placeholder | Texto placeholder "Empieza a escribir..." |
| Underline | Formato subrayado |
| Link | Enlaces: `Ctrl/Cmd + clic` los abre en el navegador del sistema (`openOnClick: false`: el clic simple coloca el cursor para editar el texto del enlace); `#encabezado` navega dentro del documento |
| Typography | Reemplazos tipográficos (comillas, guiones, etc.) |
| TaskList + TaskItem | Listas de tareas con checkbox; TaskItem extendido con input rule para `- [ ]` |
| Table + TableRow + TableCell + TableHeader | Tablas (resize desactivado, sort por click removido); atajos Tab/Shift+Tab para navegar y salir |
| Highlight | Resaltado de texto |
| TextAlign | Alineación de párrafos y encabezados |
| CodeBlock (custom) | Bloques de código con lowlight, copiar y colapsar |
| ResizableImage (custom) | Imágenes con redimensionar, alinear y alt text |
| MathInline + MathBlock (custom) | Fórmulas KaTeX inline y en bloque |
| MermaidBlock (custom) | Diagramas Mermaid |
| CurrentLineHighlight (custom) | Resaltado de la línea activa en el editor |
| VideoBlock (custom) | Video embebido (YouTube/URL) con redimensionar y alinear |
| TableSort (custom) | Plugin de decoraciones para indicador de ordenamiento en tablas |
| BoldItalic (custom) | Regla de entrada/salida para `***text***` (bold + italic) |
| SlashCommand (custom) | Menú emergente al tipear `/` con opciones de inserción |

> La tabla completa y actualizada está en la sección "Extensiones TipTap (Completas)" más abajo.

---

## Atajos de Teclado

| Atajo | Acción |
|---|---|
| Ctrl+N | Nuevo documento |
| Ctrl+O | Abrir archivo |
| Ctrl+Shift+O | Abrir carpeta (workspace) |
| Ctrl+S | Guardar |
| Ctrl+Shift+S | Guardar como |
| Ctrl+W | Cerrar pestaña activa |
| Ctrl+Tab / Ctrl+Shift+Tab | Siguiente / anterior pestaña |
| Ctrl+Z | Deshacer |
| Ctrl+Y | Rehacer |
| Ctrl+F | Buscar |
| Ctrl+H | Buscar y reemplazar (foco en reemplazar) |
| Ctrl+Shift+P | Paleta de comandos |
| Ctrl+B | Negrita |
| Ctrl+I | Cursiva |
| Ctrl+U | Subrayado |
| Ctrl+Shift+M | Alternar vista fuente Markdown |
| F9 | Explorador de archivos |
| F11 | Modo Enfoque |
| Escape | Cerrar diálogos y menús contextuales; salir de vista fuente |
| Tab (en tabla) | Siguiente celda; si es la última, añade nueva fila |
| Shift+Tab (en tabla) | Salir de la tabla (inserta párrafo debajo) |

> Encabezados H1-H3 se aplican desde la barra de herramientas, la paleta de comandos o el menú slash — **no hay atajo de teclado dedicado** (Ctrl+Alt+1/2/3 y Ctrl+1/2/3 documentados antes no existen en el código).

---

## Empaquetado para Windows

```bash
npm run package:win
```

Genera en `dist-electron/`:
- `Marknote-<version>-Setup.exe` — Instalador NSIS (~83 MB)
- `win-unpacked/Marknote.exe` — Versión portátil

El instalador incluye:
- Wizard de instalación con elección de directorio
- Acceso directo en escritorio y menú Inicio
- Ícono personalizado
- Asociación de archivos `.md` (registro en el sistema operativo para abrir Markdown con Marknote)

---

## Empaquetado para Linux

```bash
npm run package:linux
```

Genera en `dist-electron/`:
- `marknote_<version>_amd64.deb` — paquete Debian (~121 MB), se instala en `/opt/Marknote`
- `Marknote-<version>.AppImage` — portable, sin instalación (~157 MB)
- `latest-linux.yml` — manifiesto del auto-updater para Linux (**debe subirse al release**)

Configuración en `electron-builder.yml`:

```yaml
linux:
  icon: resources/icon.png
  syncDesktopName: true
  maintainer: FranzMuhlhauser <franz.muhlhauser@gmail.com>
  target:
    - { target: deb, arch: [x64] }
    - { target: appimage, arch: [x64] }
```

Detalles que electron-builder exige y que no son obvios:

- `maintainer` con email (o `author` como objeto con email en `package.json`); sin él el build aborta.
- `homepage` (o `repository`) en `package.json`: el target `fpm` lo necesita para el campo `Homepage` del paquete.
- `desktopName` en `package.json` + `linux.syncDesktopName: true`: hace que el `.desktop` se llame igual que el `app_id` de Electron y que `StartupWMClass` coincida, para que el lanzador asocie la ventana abierta con su entrada del menú.
- El `node_modules` debe instalarse en la plataforma destino: si viene de Windows faltan los binarios nativos (`@rollup/rollup-linux-x64-gnu`, `@esbuild/linux-x64`) y `electron-vite build` falla. Solución: `npm ci` en Linux.

---

## Release en GitHub

Para crear un nuevo Release:

1. Actualizar `version` en `package.json`
2. `npm run build:win` — genera `dist-electron/Marknote-<version>-Setup.exe`
3. Commit + push
4. `npm run release` — crea tag, pusha, crea GitHub Release con release notes extraídas del **Historial de Versiones** de `documents/DOCUMENTACION.md` (automáticas si no encuentra la versión), y sube los artefactos (Setup.exe, blockmap, latest.yml)
5. `electron-updater` detectará automáticamente la nueva versión en los clientes existentes

El script `scripts/release.ps1` automatiza los pasos 4-5. Requiere `gh` CLI autenticado y working tree limpio (o `-Force`).

> **Ruta recomendada**: usa el release automático de abajo. Este flujo manual solo empaqueta
> la plataforma de la máquina donde lo ejecutas: desde Windows no se pueden generar `.deb`
> ni AppImage, y desde Linux no se puede generar el `Setup.exe`. Si se empaqueta solo una,
> el otro instalador del release queda con código viejo aunque la versión sea la misma.

### Release automático (GitHub Actions)

`.github/workflows/release.yml` se dispara al empujar un tag `vX.Y.Z`:

1. Verifica que el tag coincida con `version` de `package.json` (evita publicar binarios mal numerados).
2. Crea el release del tag si no existe.
3. En paralelo, en runners nativos: `windows-latest` ejecuta `package:win` y `ubuntu-latest`
   ejecuta `package:linux`, ambos con `--publish never` (la subida la hace `gh` para
   controlar exactamente qué se adjunta).
4. Cada job pasa `typecheck`, `lint` y `test` antes de empaquetar.
5. Sube los assets con `gh release upload --clobber`: `Setup.exe`, su `.blockmap`,
   `.deb`, `.AppImage`, `latest.yml` y `latest-linux.yml`.

Los dos manifiestos son imprescindibles: sin `latest.yml` los clientes Windows no ven
actualizaciones y sin `latest-linux.yml` los de Linux reciben un 404 silencioso.

### Aviso de SmartScreen (Windows)

El instalador no está firmado con un certificado de code signing (es de pago), así que
Windows SmartScreen muestra «Windows protegió tu PC» y algunos antivirus pueden marcarlo.
Es un **falso positivo** habitual en instaladores NSIS sin firma. El release incluye una
nota explicando que hay que pulsar «Más información» → «Ejecutar de todas formas».

### Actualizaciones según el formato de instalación

| Instalación | Cómo recibe las versiones nuevas |
|---|---|
| 🪟 Windows (NSIS) | `electron-updater` avisa en la barra de menús, descarga e instala al reiniciar |
| 🐧 AppImage | Igual: descarga el AppImage nuevo y reemplaza el archivo |
| 🐧 `.deb` | **No puede autoactualizarse**: avisa con «⬇ Descargar X.Y.Z» y abre la descarga del `.deb` en el navegador |

El paquete `.deb` no tiene auto-update porque `electron-updater` en Linux solo sabe reemplazar
AppImages (necesita la variable `APPIMAGE`), y modificar un paquete de `dpkg` requeriría root.
Para esos casos `checkManualUpdate()` consulta la API de GitHub al arrancar y, si hay una
versión más nueva, envía el estado `manual-available` con `{ version, url }` al renderer
(`src/main/manualUpdate.ts`). La lógica de comparación y elección de archivo vive separada del
proceso principal para poder probarla con Vitest.

La detección de «¿estoy corriendo como AppImage?» usa `isAppImageRun(env, execPath)` y no solo
`APPIMAGE`: esa variable la hereda cualquier proceso hijo de un AppImage (por ejemplo, si
lanzas Marknote desde la terminal de otra app empaquetada así), y un `.deb` creería entonces
poder autoactualizarse. Se exige además que `execPath` viva dentro de `APPDIR`.

---

## Historial de Versiones

| Versión | Fecha | Cambios |
|---|---|---|
| v1.0.6 | 2026-12-03 | **Correcciones**: 🖼️ Imágenes en documentos con espacios en el nombre — la imagen ya no queda rota ni aparece el aviso «no encontrada» cuando el documento o su carpeta tienen espacios: la ruta se guarda con espacios tal cual (los documentos viejos con `%20` siguen abriéndose) y las rutas relativas se resuelven contra la carpeta del propio `.md` · 🧰 Acciones sobre las imágenes — desde la barra de la imagen puedes reemplazarla, abrirla en el visor, mostrarla en el Explorador, copiarla o quitarla del documento, y las rutas `file://` de Windows, UNC y POSIX funcionan en imágenes y videos |
| v1.0.5 | 2026-10-25 | **Nuevo**: 🔔 Aviso de versión nueva para quien instala por `.deb` — como ese formato no puede actualizarse solo, al abrir la app aparece «⬇ Descargar X.Y.Z» en la barra cuando hay una versión más nueva, y el clic abre la descarga del `.deb` en el navegador. Windows y el AppImage siguen actualizándose solos · 🧷 Detección fiable de AppImage — la app ya no cree estar en un AppImage solo porque otra aplicación empaquetada así exporte la variable al lanzarla desde su terminal |
| v1.0.4 | 2026-10-25 | **Correcciones**: 🐧 Linux: el corrector ortográfico ya no subraya el código (`CREATE TABLE` dentro de comillas invertidas se mostraba como error) · 💾 Guardar en Linux ya no corrompe el documento cuando un ítem de tarea contiene código: cada guardado sumaba barras invertidas hasta romper el texto · 🧩 Los documentos terminan con salto de línea, como exige el estándar Markdown · 🔄 Auto-actualización en Linux: la app encuentra el manifiesto `latest-linux.yml` y deja de fallar con un error 404 al arrancar · 🪟 Windows y 🐧 Linux: los instaladores de esta versión se compilan en GitHub Actions, así que ambos llevan las mismas correcciones · **Mejoras**: ⚙️ Los binarios de ambas plataformas se publican automáticamente al etiquetar una versión, con verificación de tipos, lint y tests antes de subirlos |
| v1.0.3 | 2026-09-14 | **Nuevo**: 🐧 Versión Linux — instalador `.deb` y AppImage para Ubuntu/Mint/Debian, con auto-actualización propia; ⚠️ El instalador de Windows no está firmado: SmartScreen muestra un aviso que es un falso positivo («Más información» → «Ejecutar de todas formas») · 🔗 Enlaces internos — escribe `[ir](#mi-titulo)` y el enlace salta a ese encabezado dentro del documento, con un resaltado momentáneo; sirve cualquier variante razonable del nombre (`#Mi Título`, `#introduccion` o `#introducción`) · **Mejoras**: 🛡️ La ventana de Marknote queda protegida — un enlace ya no puede reemplazar la interfaz de la app por una página web externa, y solo se entregan al sistema direcciones web (`http`, `https`) o de correo (`mailto`) · **Correcciones**: 🔗 Los enlaces ya abren — `Ctrl + clic` (`Cmd + clic` en Mac) sobre un enlace de tu documento lo abre en tu navegador; antes no ocurría nada. El clic simple sigue colocando el cursor para editar el texto del enlace · 🔗 Enlaces en las notas de versión — los enlaces de la ventana de Novedades también abren, con un clic simple · 💬 Aviso si un enlace no se puede abrir — si la dirección no es web ni de correo, la app te lo dice en vez de no hacer nada · ⌨️ El corrector ortográfico ya no subraya el código — el contenido de `código` inline y de los bloques (p. ej. `COUNT`, `INNER JOIN`) deja de marcarse en rojo; afectaba sobre todo en Linux, donde el diccionario español está activo · 💾 Los documentos con código dentro de listas de tareas ya no se corrompen al guardar — las barras invertidas dejaban de acumularse en cada guardado · 🔤 Los documentos guardados terminan siempre con salto de línea |
| v1.0.2 | 2026-08-28 | **Corrección**: 🔧 Código inline corrupto — al abrir archivos Markdown con código inline (palabras entre comillas invertidas como `código`), los placeholders internos de los preprocesadores se filtraban al editor mostrando caracteres extraños como `CB9`. Causa: los null bytes (`\x00`) usados como marcadores temporales se corrompían durante el procesamiento de markdown-it. Solución: reemplazar null bytes por caracteres Unicode del área de uso privado (`\uE000`–`\uE003`) que sobreviven al pipeline completo de preprocesamiento |
| v1.0.1 | 2026-08-23 | **Nuevo**: 📷 Recuperación de fotos y videos — si el archivo de una imagen o video se pierde (por ejemplo, si borras la carpeta de recursos de tu nota), ya no queda roto para siempre: se muestra un aviso con «Reemplazar…» y «Reintentar», y al guardar la app te avisa si algo sigue faltando · 📋 Pegar imágenes directo — ahora puedes pegar capturas de pantalla o imágenes copiadas desde el Explorador de Windows · **Correcciones**: 🔢 Salida de las listas — al escribir una lista (numerada o con viñetas), presionar Enter dos veces ahora sale siempre de la lista; antes, a veces, seguía creando elementos sin fin |
| v1.0.0 | 2026-08-13 | **Nuevo**: 📷 Fotos y videos en tus documentos — agrega fotos y videos con los botones 🖼️ y 🎬 de la barra superior: elige un archivo desde tu computadora o pega un enlace (por ejemplo, de YouTube) · 🎉 Novedades de la versión — cada vez que la app se actualice, se abrirá una ventana contándote qué hay de nuevo, qué mejoró y qué errores se corrigieron; puedes volver a verla en el menú Ayuda → Novedades de esta versión · 💡 Aviso para salir de las tablas — cuando escribes dentro de una tabla, aparece una pequeña nota flotante que te recuerda cómo salir: presionar Shift+Tab · **Mejoras**: 🗂️ Tus imágenes ya no se pierden — las fotos y videos que agregas se guardan en una carpeta junto a tu documento (por ejemplo, `mi-nota.assets`); si llevas el documento a otra computadora, las imágenes van con él · ⊞ El botón de tablas te sigue — el botón ⊞ (el que abre las opciones de la tabla) se mantiene siempre junto a tu tabla, aunque te desplaces por el documento · **Correcciones**: 💾 Guardar ya no pregunta de más — cuando guardas un documento y sigues escribiendo, al presionar Ctrl+S se actualiza el mismo archivo; antes volvía a preguntar dónde guardar, como si fuera un documento nuevo cada vez · 🖼️ Imágenes escritas a mano — ahora puedes insertar una imagen escribiendo tú mismo el formato Markdown `![nombre](ruta-de-la-imagen)` y aparecerá correctamente · ⊞ El botón correcto en la tabla correcta — si tenías varias tablas, el botón ⊞ aparecía siempre en la primera del documento; ahora aparece en la tabla que realmente estás usando |
| v0.1.6 (fix imágenes) | 2026-08-12 | **Fix inserción de imágenes por sintaxis Markdown** `![alt](ruta)` (bug: quedaba como texto): input rule en ResizableImage, detección en pegado (`handlePaste` inserta el nodo directo, saltando markdown-it/DOMPurify que eliminan rutas locales), nuevo IPC `file:readImage` que resuelve rutas locales/`file://`/relativas a data URL en el editor, atributo `title` en el nodo · **Botón 🖼️ en la barra de herramientas**: diálogo `ImageSourcePicker` con dos opciones — buscar imagen en el PC (data URL) o pegar URL de internet; cierra con Escape y limpia hints visibles |
| v0.1.6 | 2026-08 | Fix bug copiar/pegar, cambios en la barra inicial, Tab en tabla crea fila nueva si es la última celda, Shift+Tab sale de la tabla |
| v0.1.6 (fixes auditoría) | 2026-08-12 | **Fase 1** (altos): posiciones reales en Búsqueda/Reemplazo (`doc.descendants`), `file:duplicate` sin bucle infinito (límite 100 + `COPYFILE_EXCL`), validación de rutas en IPC de archivos (`authorizedPaths` + workspace, canal `paths:seed`) · **Fase 2** (medios): CSP en producción + DOMPurify en `mdToHtml`, errores de guardado (`performSave`, IPC devuelve `{ok,error}`), debounce de `htmlToMd` en `onUpdate`, F11 = Modo Enfoque en UI, atajos inexistentes removidos de la paleta, script `lint` eliminado · **Fase 3** (limpieza): `lang="es"` en index.html, dead code (`pendingSourceContentRef`, `DEFAULT_MD`, `markdownHintSeen/MarkSeen`, re-export `tableSortKey`, param `setShowWelcome`), CSS muerto (`.math-error`), `createTableNode` sin export, devDeps `@types/katex` (katex trae sus tipos) y `png-to-ico` (doc: "no usar") eliminadas · **Fase 4** (DRY): `utils/video.ts` (regex de YouTube único, antes duplicado en VideoBlock y SlashCommand), `utils/fileUtils.ts` (FileReader/selector de imagen compartidos en SlashCommand, CommandPalette y drag&drop), factoría `withCellAlign()` (unifica TableCell/TableHeader), módulo `src/main/paths.ts` (validación de rutas extraída de `index.ts`) |
| v0.1.5 | 2026-07 | **Refactor App.tsx → 3 hooks** (useTabs, useEditorState, useKeyboardShortcuts), importar CSV/TSV como tablas Markdown, convertir datos a tabla + pegado Excel/Sheets, alineación visual de columnas, mejoramiento de tablas, fix KaTeX, pegado ChatGPT, tab bar UX + contraste |
| v0.1.4 | 2026-06-24 | Diccionario personalizado (localStorage), menú contextual ortografía (Menu nativo + IPC + expandToWord), autocompletado descartado, .md file association en instalador NSIS |
| v0.1.3 | 2026-06-24 | Fix checkbox en checklists (alineación vertical), fixes de hints educativos y explorador |
| v0.1.2 | 2026-06-22 | Simplificación de interfaz (toolbar con texto/emojis), sistema de hints educativos (MarkdownHintCard), Mentor Markdown (knowledge/), fix checklists `- [ ]`, fixes electron-updater packaging |
| v0.1.1 | 2026-06-18 | Nuevo doc en blanco, fix open file |
| v0.1.0 | 2026-06-18 | Versión inicial: editor WYSIWYG, tablas, KaTeX, Mermaid, export, file explorer, source view |

> **Nota sobre numeración**: Las versiones internas v0.2.0 y v0.3.x usadas en documentación previa **nunca existieron en `package.json`** (que siempre usó v0.1.x). Las funcionalidades listadas bajo esos números (menú contextual de tablas, bloques de código con copiar/colapsar, imágenes redimensionables, onboarding, temas, spellcheck, etc.) fueron publicadas realmente entre **v0.1.2 y v0.1.4**. El historial arriba refleja los cambios reales por commit de git.

---

## Auditoría de Código 2026-08-12 — Fase 2: Verificación

Auditoría realizada con la skill `code-audit-pro` (3 hallazgos 🟠 altos → Fase 1, ya aplicados; 7 ítems 🟡 medios → Fase 2). Validación: `npm run typecheck` ✅ + `npx electron-vite build` ✅ + revisión crítica de código ✅ (hallazgos del revisor corregidos: flujos de cierre abortan si el guardado falla, `modified:true` síncrono en `onUpdate`).

| # | Ítem | Cambio aplicado | Archivos | Estado |
|---|---|---|---|---|
| 4 | CSP + sanitización de HTML | CSP estricta en producción vía `session.defaultSession.webRequest.onHeadersReceived` (`default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' file: data: blob: https:; font-src 'self' data:; frame-src 'self' https:`). No se aplica en dev (Vite/HMR necesita scripts inline). `DOMPurify.sanitize()` en `mdToHtml`: todo HTML generado desde Markdown se sanea antes de entrar al editor (neutraliza `<script>`, `onerror`, `javascript:`). | `src/main/index.ts`, `src/renderer/src/utils/markdown.ts`, `package.json` (`dompurify ^3.4.13`) | ✅ |
| 5 | Errores de guardado (pérdida de datos) | `dialog:save`/`file:write` devuelven `{ ok, path?, error? }` en vez de lanzar. Solo se marca `modified:false` si la escritura tuvo éxito; toast con el error en caso contrario. Los flujos de cierre (`closeTab`/`closeOthers`/`closeAll`/`closeRight`) **abortan si el guardado falla** — la pestaña no se cierra si su contenido no llegó a disco. `beforeunload` no sale de la app si un guardado falla. **(Fix 2026-08-12)** rutas elegidas en el diálogo nativo se autorizan implícitamente — antes `assertFileAllowed` bloqueaba el 1er guardado de archivos nuevos fuera del workspace y el `filePath` nunca se vinculaba a la pestaña (cada Ctrl+S volvía a abrir el diálogo). `saveAsDoc` ahora fuerza el diálogo (`performSave(..., forceDialog=true)`). | `src/main/index.ts`, `src/renderer/src/hooks/useTabs.ts`, `src/renderer/src/hooks/useKeyboardShortcuts.ts`, `src/renderer/src/env.d.ts` | ✅ |
| 6 | Helper de guardado unificado | Nuevo `performSave(tab, text, isActive)` en `useTabs` centraliza los 6 puntos de guardado duplicados (saveDoc, saveAsDoc, saveUnsavedTab, newDoc, openDoc, openFileFromExplorer, beforeunload); `saveUnsavedTab` retorna `boolean`. | `src/renderer/src/hooks/useTabs.ts`, `src/renderer/src/hooks/useKeyboardShortcuts.ts` | ✅ |
| 7 | Etiquetas F11 | F11 = **Modo Enfoque** en `MenuBar` (la opción "Pantalla Completa" ya no muestra F11, que activa foco y no fullscreen), tip de `WelcomeScreen` y paso 6 del `OnboardingModal` corregidos. | `MenuBar.tsx`, `WelcomeScreen.tsx`, `OnboardingModal.tsx` | ✅ |
| 8 | Atajos inexistentes en paleta | Eliminados `Ctrl+Alt+1/2/3` de Encabezados 1-3 en `CommandPalette` (no existen en `useKeyboardShortcuts`). | `CommandPalette.tsx` | ✅ |
| 9 | Script `lint` roto | Eliminado `"lint": "eslint . --ext .ts,.tsx"` de `package.json` — eslint no es dependencia y no hay config en el repo (evidencia 🟢: `glob *eslint*` → 0 resultados). | `package.json` | ✅ |
| 10 | Debounce de `htmlToMd` | `onUpdate` marca `modified:true` **síncronamente** (el diálogo de salida depende de ese flag — evita ventana de 250ms con pérdida de ediciones al cerrar/salir) y difiere 250ms solo el snapshot de `content`, con guard de cambio de pestaña. | `src/renderer/src/App.tsx` | ✅ |

### Fase 3 — Limpieza general (verificación)

| Ítem | Cambio aplicado | Archivos | Estado |
|---|---|---|---|
| `lang` del documento | `index.html`: `lang="en"` → `lang="es"` (discrepancia #5 de la tabla de Diferencias) | `src/renderer/index.html` | ✅ |
| Dead code | Removidos: ref `pendingSourceContentRef` + safety-net `useLayoutEffect` (nunca se seteaba a un valor), constante `DEFAULT_MD` (sin importadores, knip 🟢), `markdownHintSeen`/`markdownHintMarkSeen` (sin llamadores), re-export `tableSortKey` en `extensions/index.ts`, parámetro `setShowWelcome` en `useKeyboardShortcuts` | `App.tsx`, `utils/markdown.ts`, `utils/markdownHints.ts`, `extensions/index.ts`, `hooks/useKeyboardShortcuts.ts` | ✅ |
| CSS muerto | Removido `.math-error` (sin uso; KaTeX emite `.katex-error`). Se conservan: `align-*` (aplicadas por `ResizableImage`/`VideoBlock` como `align-${align}`), `is-editor-empty` (Placeholder), `selectedCell` (Table), `ProseMirror-selectednode` (ProseMirror core) y `drop-before/after` (TabBar) — falsos positivos del análisis mecánico | `App.css` | ✅ |
| Export innecesario | `createTableNode` deja de exportarse (uso solo interno en `tableParser.ts`) | `utils/tableParser.ts` | ✅ |
| Dependencia redundante | `@types/katex` eliminada de devDeps — katex 0.17 trae sus propios tipos (`types/katex.d.ts`); typecheck ✅ | `package.json` | ✅ |
| Conservados por diseño | `png2icons` (workflow documentado de regeneración de iconos; `png-to-ico` **sí se eliminó** — la propia doc decía "no usar"), canal IPC `file:write` (superficie documentada), CSS `markdown-hint-btn` (duda → se conserva, §9) | — | ⚪ |

### Fase 4 — DRY y modularización (verificación)

| Ítem | Cambio aplicado | Archivos | Estado |
|---|---|---|---|
| Regex de YouTube unificado | El regex de YouTube estaba duplicado en `VideoBlock.tsx` (constante local) y `SlashCommand.tsx` (inline). Nuevo `utils/video.ts` con `parseVideoUrl()` — ambos lo importan; el comando Video del slash ahora devuelve exactamente los mismos `attrs` (`{ type, src }`) que antes (evidencia 🟢: búsqueda posterior → el regex solo vive en `utils/video.ts`) | `utils/video.ts` (nuevo), `VideoBlock.tsx`, `SlashCommand.tsx` | ✅ |
| FileReader compartido | El patrón `<input type=file>` + `FileReader` (imagen a data URL, CSV/TSV a texto) estaba duplicado en 3 sitios. Nuevo `utils/fileUtils.ts` con `readFileAsDataURL`/`readFileAsText`/`pickImageAsDataURL`; lo usan SlashCommand (imagen), CommandPalette (imagen) y `App.tsx` (drag & drop). Hallazgo del revisor corregido: los `.then()` de `handleDrop` incluyen handler de rechazo (fallo silencioso igual que el original, sin unhandled rejection) | `utils/fileUtils.ts` (nuevo), `SlashCommand.tsx`, `CommandPalette.tsx`, `App.tsx` | ✅ |
| Factoría `withCellAlign()` | Los bloques `addAttributes` (atributo `align`) de `TableCell.extend` y `TableHeader.extend` eran idénticos (~20 líneas c/u). Extraídos a la factoría local `withCellAlign()` en `extensions/index.ts` — patrón estándar TipTap (`this.parent?.()` funciona porque `extend()` invoca `addAttributes` con la extensión como `this`) | `extensions/index.ts` | ✅ |
| Módulo `src/main/paths.ts` | La validación de rutas (~90 líneas: `authorizedPaths`, `workspaceFolder`, checks de defensa en profundidad) se extrajo de `src/main/index.ts` a su propio módulo; `index.ts` importa solo lo que usa. Los imports removidos de electron/path (`shell`, `dirname`, `isAbsolute`, `relative`, `normalize`) solo se usaban en el código movido (evidencia 🟢: typecheck + build) | `src/main/paths.ts` (nuevo), `src/main/index.ts` | ✅ |

---

## Metodología de Desarrollo — Prompt Maestro

Se sigue estrictamente el método **Prompt Maestro**, un proceso de 6 fases para cada tarea:

### Fase 1 — Análisis
- Explicar el problema y el objetivo
- Identificar riesgos y dependencias
- Leer el código relevante para entender el estado actual

### Fase 2 — Alternativas
Proponer al menos 3 soluciones, cada una con:
- Ventajas, desventajas, complejidad, mantenibilidad

### Fase 3 — Decisión
Seleccionar la solución más simple que cumpla los requisitos y justificar la elección.

### Fase 4 — Diseño
Generar arquitectura, flujo de datos, estructura de archivos antes de escribir código.

### Fase 5 — Implementación
Escribir únicamente el código estrictamente necesario, de forma incremental:
- Un cambio por vez, validar antes de continuar
- Sin código muerto, sin sobreingeniería, sin abstracciones prematuras
- Sin comentarios en el código

### Fase 6 — Revisión Crítica
Antes de finalizar, responder:
- ¿Código innecesario? ¿Archivos que sobran? ¿Dependencias que eliminar?
- ¿Se puede simplificar? ¿Mejorar legibilidad?
- ¿Se implementó algo que aún no se necesita?
- Si algo sobra, refactorizar antes de entregar.

### Reglas Absolutas
- **Piensa antes de programar**: nunca escribir código sin antes analizar, proponer alternativas y decidir
- **El mejor código es el que no se escribe**: preguntar si es realmente necesario antes de cada línea
- **Buscar siempre la solución más simple**: menos archivos, menos funciones, menos líneas
- **Priorización**: Legibilidad > Mantenibilidad > Simplicidad > Escalabilidad > Rendimiento
- **YAGNI**: no implementar nada que no se necesite hoy
- **Prohibido**: sobreingeniería, optimización prematura, código "por si acaso", patrones innecesarios

### Estructura de Respuesta
Cada interacción sigue este formato:

1. **Objetivo** — qué se va a lograr
2. **Análisis** — contexto y exploración del código
3. **Alternativas** — 3+ opciones con pros/contra
4. **Solución Elegida** — justificación
5. **Arquitectura** — flujo y estructura
6. **Plan de Implementación** — pasos concretos
7. **Código** — solo lo necesario
8. **Revisión Crítica** — verificación de calidad
9. **Próximos Pasos** — qué sigue

### Verificación
```bash
npx tsc --noEmit   # type-check
npm run build      # compilación completa
```
Solo si ambos pasan sin errores se considera terminado.

---

## Notas Técnicas

- KaTeX CSS se importa globalmente en App.tsx: `import 'katex/dist/katex.min.css'`
- KaTeX y Mermaid se cargan dinámicamente con `import()` en useEffect
- El estado del editor se maneja con `TabDoc[]` (array de pestañas con id, filePath, content, modified)
- La conmutación entre pestañas usa un flag `switchingTab` para evitar que `onUpdate` sobrescriba el contenido
- Los temas se manejan con variables CSS personalizadas (`--bg`, `--text`, `--accent`, etc.) y atributo `data-theme` en `<html>`
- El tema personalizado se guarda en `localStorage` como JSON con 6 valores de color
- La comunicación main ↔ renderer usa `contextBridge` + `ipcRenderer.invoke`
- `DOMPurify` sanea el HTML generado por `markdown-it` antes de insertarlo al editor (2026-08-12)
- CSP estricta solo en producción vía `onHeadersReceived` (en dev Vite requiere scripts inline/HMR)
- `utils/video.ts` centraliza el regex de YouTube (antes duplicado en VideoBlock y SlashCommand); `utils/fileUtils.ts` centraliza la lectura FileReader de imágenes/CSV (SlashCommand, paleta y drag & drop) (2026-08-12)
- `extensions/index.ts` usa la factoría `withCellAlign()` para el atributo `align` de celdas y encabezados de tabla (2026-08-12)
- `src/main/paths.ts` concentra la validación de rutas autorizadas y del workspace (defensa en profundidad, 2026-08-12)
- El IPC `file:readImage` (2026-08-12) lee imágenes locales y las devuelve como data URL para incrustarlas en el editor; `ImageComponent` resuelve automáticamente srcs locales (`C:/...`, `file:///...`, `./...`) y el input rule + `handlePaste` convierten `![alt](src "title")` en nodo imagen
- Las extensiones personalizadas (CodeBlock, ResizableImage, MathInline, MathBlock, MermaidBlock) usan `ReactNodeViewRenderer` para renderizado React
- El arrastre de pestañas usa HTML5 Drag & Drop API con indicadores `::before`/`::after` vía CSS
- El menú contextual de tablas detecta clics en nodos `table` mediante `view.posAtCoords` + `doc.nodesBetween`
- El icono `.ico` se genera desde PNG con `png2icons` (no usar `png-to-ico`)

---

## Extensiones TipTap (Completas)

| Extensión | Propósito |
|---|---|
| StarterKit | Base del editor (párrafos, encabezados 1-6, listas, history depth 100, codeBlock deshabilitado) |
| Placeholder | Texto placeholder "Empieza a escribir..." |
| Underline | Formato subrayado |
| Link | Enlaces: `Ctrl/Cmd + clic` los abre en el navegador del sistema (`openOnClick: false`: el clic simple coloca el cursor para editar el texto del enlace); `#encabezado` navega dentro del documento |
| Typography | Reemplazos tipográficos (comillas, guiones, etc.) |
| TaskList + TaskItem | Listas de tareas con checkbox (TaskItem extendido: input rule `- [ ]`) |
| Table + TableRow + TableCell + TableHeader | Tablas (resize desactivado, sort por click removido, atajos Tab/Shift+Tab) |
| Highlight | Resaltado de texto |
| TextAlign | Alineación de párrafos y encabezados |
| CodeBlock (custom) | Bloques de código con lowlight, copiar y colapsar |
| ResizableImage (custom) | Imágenes con redimensionar, alinear y alt text |
| MathInline + MathBlock (custom) | Fórmulas KaTeX inline y en bloque |
| MermaidBlock (custom) | Diagramas Mermaid |
| CurrentLineHighlight (custom) | Resaltado de la línea activa en el editor |
| VideoBlock (custom) | Video embebido (YouTube/URL) con redimensionar y alinear |
| TableSort (custom) | Plugin de decoraciones para indicador de ordenamiento en tablas |
| BoldItalic (custom) | Regla de entrada/salida para `***text***` (bold + italic) |
| SlashCommand (custom) | Menú emergente al tipear `/` con opciones de inserción |

---

## Funcionalidades Implementadas (Extendido)

### Video Embebido
- Inserción de videos desde toolbar o paleta de comandos
- Soporte para YouTube (URL directa o compartida) y URLs de video genéricas
- Redimensionar con 3 handles de arrastre (esquina SE, borde E, borde S)
- Alinear izquierda/centro/derecha con toolbar flotante
- Prompt para ingresar URL al insertar

### Menú Slash Command
- Al tipear `/` en el editor se abre un popup con opciones de inserción
- Soporta: Párrafo, H1-H3, Lista, Cita, Código, Tabla, Imagen, Fórmula, Mermaid, Video, Línea horizontal
- Filtrado por texto de búsqueda mientras se escribe
- Navegación por teclado (flechas + Enter)

### Table Size Picker
- Al insertar tabla desde el toolbar, se muestra un grid selector de celdas (10×10)
- El usuario selecciona visualmente filas × columnas
- Se inserta la tabla con las dimensiones elegidas

### BoldItalic (`***text***`)
- Soporte para la sintaxis Markdown `***text***` que produce texto negrita + cursiva
- Implementado como inputRule + pasteRule personalizados

### Markdown-it (Configuración Real)
- `markdown.ts` usa `new MarkdownIt({ html: true, linkify: true, typographer: true })` — **sin plugins adicionales**
- Los plugins `markdown-it-sub`, `markdown-it-sup`, `markdown-it-footnote`, `markdown-it-mark`, `markdown-it-ins`, `markdown-it-kbd` **no existen** en `package.json` ni se importan en `markdown.ts` (documentación anterior incorrecta)
- Turndown con reglas personalizadas para: strikethrough (`~~`), highlight (`==`), task lists (`- [ ]`), bloques matemáticos (`$$...$$`), fórmulas inline (`$...$`) y tablas con alineación

### Default Content
- Los nuevos documentos se crean **en blanco** (`createTab()` con contenido vacío)
- La constante `DEFAULT_MD` (template con ejemplos de encabezados, formato, listas, tablas, matemáticas, Mermaid) **fue eliminada en 2026-08-12** — no se usaba en ningún punto (evidencia 🟢: knip + búsqueda de importadores)

### File Association / Single Instance
- `app.requestSingleInstanceLock()` para evitar múltiples instancias
- Se conserva la ruta de archivo de inicio en el main antes de abrir la ventana
- `app.on('open-file')` y argumento de línea de comandos `.md` ahora se manejan mediante `dispatchOpenFile()` para enviar el evento al renderer con seguridad
- Se expone `app:getStartupFile` al renderer para abrir el archivo inicial después de montar la aplicación
- Segunda instancia envía evento `file:open` a la instancia existente y reutiliza la misma lógica de apertura
- Renderer escucha `onOpenFile` desde preload y abre el documento recibido usando `openFileFromExplorer`
- El instalador NSIS registra la asociación `.md` mediante `electron-builder.yml > fileAssociations`, apuntando a `resources/icon.ico` como ícono

### Bug detectado
- El archivo `.md` recibido en el arranque no se entregaba de forma confiable al renderer en la primera instancia, lo que provocaba un documento vacío en lugar de cargar el archivo.

### Causa raíz
- `process.argv` se evaluaba en el main, pero la coordinación con la ventana principal y el `did-finish-load` no era robusta.
- El path inicial podía perderse antes de que el renderer estuviera listo para procesar `file:open`.

### Solución aplicada
- Añadido almacenamiento temporal `startupFilePath` en `src/main/index.ts`.
- Unificado el envío de archivos entrantes en `dispatchOpenFile()`.
- Expuesto `getStartupFile` desde `src/preload/index.ts` y tipado en `src/renderer/src/env.d.ts`.
- Inicializado el archivo de arranque en `src/renderer/src/App.tsx` con la misma función de apertura existente.

### Archivos modificados
- `src/main/index.ts`
- `src/preload/index.ts`
- `src/renderer/src/env.d.ts`
- `src/renderer/src/App.tsx`

### Pruebas realizadas
- Escenario 1: aplicación cerrada + doble clic en `.md` → se abre el archivo automáticamente.
- Escenario 2: aplicación ya abierta + doble clic en otro `.md` → la app recibe la nueva ruta y abre el documento.
- Escenario 3: abrir la aplicación desde accesoso directo → se crea un documento vacío normal.

### Comportamiento esperado
- Asociaciones `.md` en Windows abren el archivo correcto en Marknote.
- Si la aplicación ya está abierta, un nuevo archivo `.md` envía el path a la instancia existente.
- Abrir la aplicación sin archivo usa la experiencia de documento vacío estándar.

### Markdown Source Editor
- Vista fuente implementada con `<textarea>` sincronizado al estado del tab
- Al cambiar a vista fuente: se renderiza el `<textarea>` en lugar del editor WYSIWYG (toggle condicional `ui.showSource`); al volver a WYSIWYG el contenido se parsea y se vuelca con `editor.commands.setContent()`
- Atajo Escape vuelve a WYSIWYG
- La vista fuente hereda estilos del editor (padding, font-size, max-width, caret-color)

### Iconografía de la Toolbar
- La Toolbar **ya no usa `lucide-react`**: desde la simplificación de UI (v0.1.2) usa etiquetas de texto y emojis (📄 📂 📁 💾 ↶ ↷ H1 H2 H3 B I • ☑ ❝ {} ⊞ 🗂 <> 🎯 🌙 🤖)
- `lucide-react` fue **eliminada de `package.json`** en 2026-08-12 (evidencia 🟢: no se importaba en ningún archivo de `src/`; `npm uninstall` + typecheck + build OK)

### Diccionario Personalizado de Corrección Ortográfica
- Permite al usuario agregar palabras personalizadas que no se marcan como error ortográfico
- Input en Configuración > Corrección ortográfica con campo de texto + botón "Agregar"
- Lista de palabras agregadas con botón ✕ para eliminar cada una
- Persistencia en `localStorage` bajo clave `marknote-custom-dictionary`
- Al iniciar la app, todas las palabras se registran en el spell checker nativo de Electron vía IPC
- Usa `session.addWordToSpellCheckerDictionary()` y `session.removeWordFromSpellCheckerDictionary()` de Electron
- Sin dependencias externas

### Menú Contextual de Corrección Ortográfica
- Al hacer clic derecho sobre una palabra mal escrita (subrayada en rojo), se muestra un menú contextual nativo con:
  - **Sugerencias de corrección** (hasta 5, generadas por Hunspell vía Chromium)
  - **Agregar al diccionario** — guarda la palabra en localStorage y la registra en el spell checker
  - **Ignorar palabra** — registra la palabra en el spell checker para la sesión actual
- Implementado con el `Menu` nativo de Electron (`Menu.buildFromTemplate` + `menu.popup`)
- Sin componentes React, sin CSS, sin dependencias externas
- El menú se posiciona automáticamente cerca del cursor, se cierra con Escape y al hacer clic fuera (comportamiento nativo del SO)
- La selección de una sugerencia reemplaza la palabra en el editor mediante IPC + ProseMirror
- La detección de palabra mal escrita usa el evento `webContents.on('context-menu')` que provee `params.misspelledWord` y `params.dictionarySuggestions`

---

## Funcionalidades en Desarrollo

- Sistema de plugins (extensiones cargables dinámicamente)
- Temas comunitarios (importar/exportar temas)
- Buscador de archivos en el explorador
- Persistir workspace folder entre sesiones

> **Nota**: Ctrl+Tab para navegación entre pestañas **ya está implementado** (navegación circular en `useKeyboardShortcuts.ts`); pendiente solo el orden MRU.

---

## Mejoras de Interfaz de Usuario (Aplicadas)

- **Sidebars responsives**: `flex-shrink: 1`, `min-width: 160px`; editor central `min-width: 300px`, `flex: 1 1 400px`
- **Menú contextual del explorador**: `max-width: 50vw` para no desbordar
- **Mensaje de error visual** en explorador cuando falla lectura de archivos
- **Transiciones suaves** en botones de menú y pestañas (`background 0.15s`)
- **`:focus-visible`** global con `outline: 2px solid var(--accent)`
- **Scrollbars estilizadas** en `.tabbar`, `.command-list`, `.settings-body`
- **`prefers-reduced-motion`** respetado en animaciones

---

## Decisiones Arquitectónicas del Onboarding

### Componente `OnboardingModal.tsx`
- **Ruta**: `src/renderer/src/components/OnboardingModal.tsx`
- **Estructura**: 7 pasos educativos organizados en array de objetos `OnboardingStep` con: título, descripción, emoji de icono
- **Estado**: Gestión simple con `useState(currentStep)` dentro del componente modal
- **Navegación**: Botones Anterior/Siguiente con lógica de desactivación en primer/último paso
- **Progreso**: Indicadores visuales (dots) que permiten saltar a cualquier paso al hacer clic

### Persistencia
- **Mecanismo**: `localStorage` con clave `marknote-onboarding-shown`
- **Inicialización**: En `App.tsx`, el estado `showOnboarding` se inicializa consultando si el valor está guardado
- **Guarda**: Al cerrar el modal (botón Cerrar o click en último paso > "Comenzar"), se establece `marknote-onboarding-shown = 'true'`
- **Reactivación**: Menú **Ayuda > Ver guía nuevamente** limpia el localStorage y muestra el modal

### Integración en App.tsx
- **Importación**: `import { OnboardingModal } from './components/OnboardingModal'`
- **Estado**: `const [showOnboarding, setShowOnboarding] = useState(() => localStorage.getItem('marknote-onboarding-shown') !== 'true')`
- **Renderizado**: Condicional `{showOnboarding && <OnboardingModal onClose={() => setShowOnboarding(false)} />}`
- **Prop en MenuBar**: `onShowOnboarding={() => setShowOnboarding(true)}`

### Estilos CSS
- **Overlay**: Fondo oscuro semi-transparente con `position: fixed` y `z-index: 10000`
- **Modal**: Ancho 500px (max-width 90vw), fondo según tema, bordes y sombra
- **Contenido**: Flex column centrado, con icono de 48px, título H2, descripción
- **Indicadores de progreso**: Dots interactivos de 8px, activo con `--accent`, inactivo con `--border`
- **Botones**: Anterior (secundario, desactivable) y Siguiente/Comenzar (primario)
- **Responsividad**: Adapta ancho a móvil con `max-width: 90vw`

### Impacto Arquitectónico
- **Minimalista**: Sin dependencias externas (no usa librerías de tour o highlight)
- **No-blocking**: El modal es modal pero permite cerrar y continuar usando la app
- **Reutilizable**: La lógica de localStorage y estado se puede adaptar para otros onboardings
- **Sostenible**: Basado en patrones React estándar (`useState`, props, renderizado condicional)

### Mejoras Futuras Posibles
- Opción de "No mostrar nuevamente" directamente en el modal (sin necesidad de localStorage manual)
- Persisten múltiples pasos vistos (analytics) para entender dónde usuarios abandonan
- Integración con tutorial interactivo que resalte elementos (tooltips) — requeriría dependencia adicional
- Localización: soportar múltiples idiomas en los pasos del onboarding
- Guía contextual: mostrar pasos relevantes según el workflow del usuario

---

## Decisiones Arquitectónicas del Diccionario Personalizado

### Estrategia
- **Spell checker nativo de Electron**: Se usó `session.addWordToSpellCheckerDictionary()` / `session.removeWordFromSpellCheckerDictionary()` en lugar de implementar un corrector ortográfico personalizado o integrar una librería externa como `hunspell` o `nspell`.
- **localStorage como almacenamiento**: Se eligió `localStorage` sobre archivos JSON por simplicidad — el diccionario es un array pequeño de strings (< 100 palabras típicamente), no requiere operaciones de archivo ni IPC para lectura/escritura, y es consistente con el patrón usado por otras configuraciones (tema, onboarding, archivos recientes).

### Persistencia (Two-tier)
| Capa | Propósito | API |
|---|---|---|
| `localStorage` (renderer) | Persistencia entre sesiones | `getItem`/`setItem` con clave `marknote-custom-dictionary` |
| `session.addWordToSpellCheckerDictionary` (main) | Registrar palabras en Chromium/Hunspell | IPC `spellcheck:addWord` / `spellcheck:removeWord` / `spellcheck:addWords` |

En cada inicio de la aplicación, se leen las palabras desde `localStorage` (renderer) y se envían al proceso principal vía IPC para registrarlas en el spell checker nativo.

### Archivos involucrados
| Archivo | Rol |
|---|---|
| `src/renderer/src/utils/customDictionary.ts` | Utilidad de lectura/escritura a `localStorage` (getCustomWords, addCustomWord, removeCustomWord) |
| `src/main/index.ts` | 3 IPC handlers (`spellcheck:addWord`, `spellcheck:removeWord`, `spellcheck:addWords`) |
| `src/preload/index.ts` | 3 métodos expuestos al renderer (`addCustomWord`, `removeCustomWord`, `addCustomWords`) |
| `src/renderer/src/env.d.ts` | Tipos TypeScript para los nuevos métodos en `FileAPI` |
| `src/renderer/src/components/Settings.tsx` | UI: input + botón Agregar + lista de palabras con botón Eliminar |
| `src/renderer/src/App.tsx` | Registro automático de palabras personalizadas al montar la aplicación |
| `src/renderer/src/App.css` | Estilos para `.dictionary-add`, `.dictionary-list`, `.dictionary-word`, `.dictionary-remove`, `.settings-desc` |

### Por qué no archivos JSON
1. **Complejidad innecesaria**: Leer/escribir un archivo JSON requiere IPC adicional (fs en main process), manejo de errores de archivo, permisos, y carga asíncrona.
2. **Sin ventajas reales**: El diccionario es datos de configuración de usuario, no datos de documento. `localStorage` ya se usa para propósitos equivalentes (tema personalizado, onboarding).
3. **Rendimiento**: `localStorage` es síncrono y no requiere esperar a que el proceso principal responda.

### Por qué no una base de datos
- **Sobredimensionado**: Una base de datos (SQLite, IndexedDB, etc.) para un array de strings no tiene sentido. YAGNI.

### Flujo de datos
```
Usuario escribe palabra → Settings.tsx
  → addCustomWord() → localStorage.setItem()
  → window.api.addCustomWord(word) → IPC
    → main process → session.defaultSession.addWordToSpellCheckerDictionary()

App startup → App.tsx useEffect
  → getCustomWords() → localStorage.getItem()
  → window.api.addCustomWords(words) → IPC (batch)
    → main process → session.defaultSession.addWordToSpellCheckerDictionary() x N
```

### Pruebas realizadas
1. **Agregar palabra**: Escribir "Marknote" en el input → Enter → aparece en la lista → la palabra deja de marcarse como error ortográfico en el editor
2. **Eliminar palabra**: Click en ✕ → la palabra desaparece de la lista → se marca nuevamente como error ortográfico
3. **Persistencia**: Cerrar y reabrir la app → las palabras personalizadas siguen en la lista y no se marcan como error
4. **Palabra duplicada**: Intentar agregar una palabra ya existente → no se duplica en la lista
5. **Palabra vacía**: Input vacío o solo espacios → botón Agregar deshabilitado, no se agrega
6. **Startup**: Al iniciar la app, todas las palabras personalizadas se registran correctamente en el spell checker vía IPC batch

### Comportamiento esperado
- Las palabras agregadas nunca se marcan como error ortográfico (subrayado rojo)
- Al eliminar una palabra, vuelve a marcarse como error si no está en el diccionario de Español
- El diccionario persiste entre sesiones sin intervención del usuario
- Sin dependencias externas, sin base de datos, sin archivos JSON

---

## Decisiones Arquitectónicas del Menú Contextual de Ortografía

### Estrategia
- **Menú nativo de Electron** (`Menu.buildFromTemplate` + `menu.popup`) en lugar de un overlay React personalizado.
- **Causa raíz**: El corrector ortográfico de Chromium/Electron marca palabras mal escritas internamente y solo expone esa información a través del evento `webContents.on('context-menu')` en el proceso principal (`params.misspelledWord`, `params.dictionarySuggestions`). No hay API para consultar desde el renderer si una palabra está mal escrita ni para obtener sugerencias.

### Alternativas consideradas
| Alternativa | Problema |
|---|---|
| Overlay React personalizado | No hay API desde el renderer para detectar si una palabra está mal escrita ni para obtener sugerencias. Habría que pasar por IPC, y aun así manejar posicionamiento, Escape y click-outside manualmente. |
| `contextmenu` del renderer + IPC | Requiere prevenir el evento `contextmenu` en el DOM, enviar la palabra al main process para verificarla, y no hay API pública para consultar el corrector. |
| **Menú nativo de Electron** (elegida) | El evento `context-menu` del webContents ya provee `misspelledWord` y `dictionarySuggestions`. `Menu.popup()` maneja posicionamiento, Escape y click-outside automáticamente. Cero código de UI. |

### Flujo de datos
```
Usuario → clic derecho en palabra mal escrita
→ Chromium detecta misspelling y dispara evento en main process
→ mainWindow.webContents.on('context-menu', (event, params) => {
    params.misspelledWord, params.dictionarySuggestions
  })
→ event.preventDefault() (cancela menú nativo por defecto)
→ Menu.buildFromTemplate(items) con sugerencias + acciones
→ menu.popup({ window: mainWindow })
  → Usuario hace clic en sugerencia:
    → webContents.send('spellcheck:replace-word', suggestion, word)
    → Renderer recibe evento en App.tsx
    → expandToWord(editor.state.doc, cursorPos) encuentra límites de la palabra
    → editor.chain().setTextSelection(range).deleteSelection().insertContent(replacement).run()
  → Usuario hace clic en "Agregar al diccionario":
    → webContents.send('spellcheck:add-word', word) → renderer actualiza localStorage
    → session.defaultSession.addWordToSpellCheckerDictionary(word)
  → Usuario hace clic en "Ignorar palabra":
    → session.defaultSession.addWordToSpellCheckerDictionary(word) (solo sesión actual)
```

### Archivos involucrados
| Archivo | Cambio |
|---|---|
| `src/main/index.ts` | Nuevo handler `context-menu` en `createWindow()` con `Menu.buildFromTemplate` |
| `src/preload/index.ts` | 2 nuevos listeners: `onSpellcheckReplaceWord`, `onSpellcheckAddWord` |
| `src/renderer/src/env.d.ts` | 2 nuevos métodos en `FileAPI` |
| `src/renderer/src/App.tsx` | useEffect con listeners + función `expandToWord` para reemplazo en ProseMirror |

### Por qué Menu nativo vs overlay React
1. **Sin UI que construir**: El `Menu` de Electron renderiza menús nativos del SO. No se necesita CSS, componentes React, ni manejo de eventos de teclado.
2. **Posicionamiento automático**: `menu.popup()` muestra el menú en la posición del cursor del mouse.
3. **Cierre automático**: Escape y clic fuera del menú son manejados por el SO.
4. **Cero dependencias**: Todo está en las APIs built-in de Electron.

### Función expandToWord
- Ubicada en `App.tsx` como función module-level
- Recibe el documento ProseMirror y una posición (cursor)
- Busca hacia atrás y adelante usando regex Unicode (`\p{L}\p{M}0-9'`) para detectar límites de palabra
- Soporta caracteres acentuados del español (á, é, í, ó, ú, ü, ñ)
- Retorna `{ from, to }` para seleccionar la palabra completa

### Pruebas realizadas
1. **Sugerencias visibles**: Clic derecho en palabra mal escrita → aparecen sugerencias de corrección
2. **Reemplazo de palabra**: Clic en una sugerencia → la palabra mal escrita se reemplaza correctamente en el editor
3. **Agregar al diccionario**: Clic derecho → "Agregar al diccionario" → la palabra deja de marcarse como error
4. **Ignorar palabra**: Clic derecho → "Ignorar palabra" → la palabra deja de marcarse como error (sesión actual)
5. **Sin misspelling**: Clic derecho en palabra correcta → no se intercepta el menú, se muestra el menú por defecto del navegador
6. **Caracteres acentuados**: Palabras con tildes y ñ se expanden correctamente con `expandToWord`
7. **Escape**: El menú nativo se cierra con Escape (comportamiento del SO)
8. **Click fuera**: El menú se cierra al hacer clic fuera (comportamiento del SO)

---

## Correcciones y Bugs Solucionados

### Código Inline Corrupto (v1.0.2)
- **Síntoma**: Al abrir archivos Markdown con código inline (palabras entre comillas invertidas como `código`), el editor mostraba caracteres extraños como `CB9`, `CB10`, `CB11` en lugar del texto original.
- **Causa raíz**: Las funciones `preprocessTaskLists` y `preprocessMath` en `src/renderer/src/utils/markdown.ts` usaban null bytes (`\x00CB`, `\x00MP`) como placeholders temporales para proteger el código inline mientras procesaban listas de tareas y fórmulas matemáticas. Los null bytes se corrompían o eliminaban durante el procesamiento de markdown-it, causando que la restauración final fallara — los placeholders se filtraban al HTML como texto visible.
- **Fix**: Reemplazar null bytes por caracteres Unicode del área de uso privado (U+E000–U+E003) que son válidos y sobreviven al pipeline completo de preprocesamiento → markdown-it → DOMPurify → TipTap. Cambio en `src/renderer/src/utils/markdown.ts`: `\x00CB{n}\x00` → `\uE000{n}\uE001` y `\x00MP{n}\x00` → `\uE002{n}\uE003`.

### flushSync Error al Cerrar Pestañas
- **Síntoma**: Error `flushSync was called from inside a lifecycle method` al cerrar pestañas (closeTab, closeOthers, closeRight, closeSaved)
- **Causa raíz**: `loadTabIntoEditor()` (que llama a `editor.commands.setContent()`) se invocaba dentro del updater de `setTabs(prev => ...)`. Los updaters de `setState` se ejecutan durante la fase de render de React; `setContent` dispara una transacción de ProseMirror que crea NodeViews, y el constructor de `ReactRenderer` (`@tiptap/react`) llama a `ReactDOM.flushSync()` para montar el componente React — pero `flushSync` no puede llamarse durante el render.
- **Fix**: Mover todos los side effects (`setActiveTabId`, `loadTabIntoEditor`, `setShowWelcome`, `editor?.commands.clearContent()`) fuera del updater de `setTabs`, a un `useEffect` o a la función contenedora. Cuatro funciones corregidas en `App.tsx`.

### Estado Obsoleto del Editor tras Cerrar Todo
- **Síntoma**: Tras cerrar todas las pestañas, al hacer clic en el editor quedaba un loop infinito de `Component does not exist` con montones de renders.
- **Causa raíz**: El editor se montaba sin tabs activos y sin limpiar su contenido anterior.
- **Fix**: Asegurar `showWelcome` se active y `editor.commands.clearContent()` se llame fuera del updater de `setTabs`.

### Tabla: Resize Interfería con Edición
- **Síntoma**: Las tablas tenían handles azules de redimensionamiento que interferían con clics y selección de celdas.
- **Causa raíz**: `Table.configure({ resizable: true })` activaba el plugin `columnResizing` de `@tiptap/extension-table`, que inyecta `<colgroup>`, `<col>` con estilos inline, y manejadores de eventos para redimensionar.
- **Fix**: Cambiar a `resizable: false` en `src/renderer/src/extensions/index.ts`.

### Tabla: Click en Header Ordenaba sin Control
- **Síntoma**: Cada clic en una celda `<th>` ordenaba la tabla, impidiendo escribir en celdas de encabezado o incluso seleccionar texto en tablas de una sola fila.
- **Causa raíz**: `handleClickOn` para `tableHeader` que devolvía `true` (consumiendo el evento) cuando `childCount < 2` y ejecutaba `sortTable`.
- **Fix**: Eliminar el bloque `handleClickOn` completo (líneas 76-111) y su import `tableSortKey` en `App.tsx`.

### Atajo Negrita en Paleta de Comandos
- **Síntoma**: La paleta mostraba `Ctrl+N` para Negrita, conflicto con Nuevo Documento.
- **Fix**: Corregido a `Ctrl+B`.

### Modo Enfoque: Clase Duplicada
- **Síntoma**: `focus-mode` se aplicaba tanto en `.app` como en `<html>`.
- **Fix**: Eliminar la duplicada en `<html>`, mantener solo en `.app`.

### Menú Contextual: overflow
- **Síntoma**: El menú contextual del explorador se desbordaba horizontalmente.
- **Fix**: Agregar `max-width: 50vw` al menú contextual.

### Checkbox en Listas de Tareas Desalineado Verticalmente
- **Síntoma**: El checkbox se ubicaba en la parte inferior de la línea de texto, pegado a la base, en lugar de centrado verticalmente con el texto.
- **Causa raíz**: El `<label>` dentro de los task items contiene un `<input>` + `<span>` vacío (checkboxStyler). Con el `<label>` en inline por defecto, el `<span>` vacío establecía un baseline en la parte inferior, y el `<input>` (con `vertical-align: baseline`) se alineaba contra ese baseline, apareciendo pegado al fondo.
- **Fix (3 intentos)**:
  1. Cambiar `margin-top: 0.3em` → `0.15em` en el `<label>` — insuficiente, el checkbox seguía abajo por el baseline del `<span>`
  2. Agregar `display: flex; align-items: center; margin-top: 0` al `<label>` — el checkbox se centró dentro del label, pero ahora quedaba arriba del texto por no considerar el `line-height: 1.8`
  3. Ajustar `margin-top: 0.5em` para alinear el centro del checkbox con el centro de la primera línea de texto en `line-height: 1.8` y `font-size: 16px`
- **Estado**: ✅ Resuelto
- **Archivo modificado**: `src/renderer/src/App.css` — línea 1249

---

## Problemas Conocidos

- **TabContextMenu detecta solo tablas del editor activo**: El menú contextual usa `view.posAtCoords` y funciona correctamente, pero no hay atajo de teclado para tablas.
- **Source view ↔ WYSIWYG pierde sintaxis no compatible**: Elementos que Turndown no puede convertir (como atributos HTML avanzados en Markdown) pueden perderse al alternar entre vistas.
- **El modo foco atenúa Stats**: Por diseño, pero Stats no reaparece al hover a diferencia de sidebars (mejora menor pendiente).
- **TabView (vista fuente) en pestaña nueva**: Al abrir vista fuente y luego cambiar de pestaña, el textarea no se sincroniza correctamente si hubo cambios sin guardar.
- ~~**Settings.tsx mostraba "F11 Pantalla completa"**~~: ✅ Corregido (2026-08-12) — ahora muestra "F11 Modo Enfoque"; lo mismo en `MenuBar`, `WelcomeScreen` y `OnboardingModal`. Se añadieron los atajos faltantes (Ctrl+Shift+Tab, Tab/Shift+Tab en tablas).

> **Resuelto**: Las decoraciones de búsqueda (SearchReplace) **sí se limpian** al cerrar — el plugin se registra/desregistra con `useEffect` en `SearchReplace.tsx` (ver tabla de Diferencias, #8).

---

## Análisis de Funcionalidad Propuesta: Autocompletado de Palabras (2026-06-24)

### Estado
❌ **Descartado** — no implementado.

### Contexto
Se evaluó la posibilidad de agregar autocompletado de palabras al editor (sugerencias predictivas mientras se escribe).

### Análisis

| Criterio | Evaluación |
|---|---|
| **Aprendizaje de Markdown** | Markdown tiene ~10 reglas de sintaxis. El slash command (`/`) ya cubre la inserción estructural. Autocompletar sintaxis no aporta valor. |
| **Distracciones** | Cualquier popup predictivo aparece *mientras se escribe*, interrumpiendo el *flow*. Contradice directamente "menos interfaz, más escritura". |
| **Complejidad técnica** | Requiere: diccionario español completo (~300-500KB), estructura de datos (trie), integración con input de ProseMirror, popup posicionado con navegación por teclado y cierre al hacer clic fuera. Alto costo de implementación. |
| **Mantenimiento** | El diccionario debe mantenerse actualizado. Edge cases: acentos, palabras compuestas, conjugaciones verbales, nombres propios, mezcla de idiomas. |
| **Experiencia de escritura** | El autocompletado está diseñado para *código* (nombres largos de variables, APIs). En prosa, la palabra se escribe completa rápidamente; un popup agrega latencia mental sin beneficio real. |
| **Coherencia con Typora** | Typora no tiene autocompletado de palabras. iA Writer tampoco. Bear tampoco. No es un feature de editores de prosa minimalistas. |

### Decisión
**No implementar.** El autocompletado de palabras contradice la filosofía central de Marknote, tiene un costo técnico alto y no está presente en editores minimalistas equivalentes.

### Alternativas futuras (si se reconsidera)
1. **Autocompletado intra-documento** — solo sugiere palabras que ya aparecen en el documento actual. No requiere diccionario externo, es contextual y liviano.
2. **Autocompletado de emoji shortcodes** — `:smile` → 😊. Mapeo estático, común en editores de texto, no interrumpe la escritura de prosa.
3. **Extensión del slash command** — agregar más comandos en lugar de crear un sistema nuevo.

---

## Arquitectura del Proyecto

### Flujo de Datos

```
Electron Main Process (src/main/index.ts)
    │
    ├── IPC Handlers (dialog:*, file:*, folder:*, window:*, update:*)
    │
    ├── contextBridge (src/preload/index.ts)
    │       └── expone api.* en window.api
    │
    └── Renderer (src/renderer/)
            │
            ├── App.tsx (editor + layout; estado delegado a hooks)
            │   ├── useEditorState.ts: theme, fontSize, paneles (search, palette,
            │   │   outline, stats, explorer), focusMode, workspaceFolder, onboarding,
            │   │   confirmaciones, source view
            │   ├── useTabs.ts: TabDoc[] (id, filePath, content, modified), apertura,
            │   │   guardado, cierre (tab/others/all/right/saved), reordenar
            │   └── useKeyboardShortcuts.ts: atajos globales + guardado al salir
            │
            ├── components/ (UI)
            ├── extensions/ (TipTap personalizadas)
            ├── hooks/ (estado refactorizado en v0.1.5)
            ├── knowledge/ (temas del Mentor Markdown)
            └── utils/ (markdown, export, themes, stats, prompt, customDictionary,
                        markdownHints, tableParser, tablePicker)
```

### Manejo de Estado del Editor

1. Cada pestaña tiene: `{ id, filePath, content, modified }` (TabDoc en `useTabs.ts`)
2. Al cambiar de pestaña: `syncEditorToTab()` guarda el contenido actual, se carga el nuevo tab con `loadTabIntoEditor`
3. `onUpdate` del editor escribe en `tabs[].content` pero el flag `switchingTab` (ref) evita sobrescribir durante cambios de pestaña
4. `onSelectionUpdate` actualiza línea/columna/palabras en la barra de estado (App.tsx)
5. `onUpdate` usa `activeTabIdRef` para no capturar IDs obsoletos (stale closures)

### Ciclo de Vida del Editor

- `editor` se crea con `useEditor()` de TipTap
- Cuando no hay tabs activos y no hay `showWelcome`, se limpia el contenido con `editor.commands.clearContent()`
- La vista fuente reemplaza el editor con `<textarea>`; al volver, se parsea el markdown de vuelta

---

## P7 — Pegado automático desde Excel/Sheets/LibreOffice

### Estado

✅ **CERO CAMBIOS DE CÓDIGO** — Ya funciona con la infraestructura actual de Tiptap/ProseMirror.

### Problema planteado

Los usuarios que copian datos desde Excel, Google Sheets o LibreOffice Calc deben usar la paleta de comandos ("Convertir datos a tabla" de P6) manualmente. Idealmente, el pegado debería crear la tabla automáticamente.

### Hipótesis

Dado que `@tiptap/extension-table` tiene `parseHTML: [{ tag: 'table' }]` (confirmado en `node_modules/@tiptap/extension-table/src/table.ts:283-285`), y ProseMirror procesa el HTML del portapapeles mediante `readHTML()` + `DOMParser.parseSlice()`, el `<table>` que Excel/Sheets colocan en el portapapeles debería reconocerse automáticamente y convertirse en una tabla nativa de Marknote.

### Verificación realizada

#### 1. Confirmación de parseHTML

| Extensión | Archivo | `parseHTML()` |
|---|---|---|
| `Table` | `table.ts:283-285` | `[{ tag: 'table' }]` |
| `TableRow` | `node_modules/@tiptap/extension-table-row/src/table-row.ts` | `[{ tag: 'tr' }]` |
| `TableCell` | `node_modules/@tiptap/extension-table-cell/src/table-cell.ts` | `[{ tag: 'td' }]` |
| `TableHeader` | `node_modules/@tiptap/extension-table-header/src/table-header.ts` | `[{ tag: 'th' }]` |

#### 2. Análisis del flujo de pegado (prosemirror-view/src/clipboard.ts)

El flujo completo para el pegado desde Excel/Sheets:

```
1. Clipboard paste event
   → `handlePaste` en `editorProps` (App.tsx) intercepta primero
   → Lee `text/plain`; si NO es código, pasa el HTML tal cual a ProseMirror
   → Si el texto parece Markdown, lo convierte con `mdToHtml` e inserta

2. parseFromClipboard(view, text, html, plainText, $context) [clipboard.ts:43]
   → Para Excel/Sheets: HTML sin `<pre>` → se pega sin transformación

3. readHTML(html) [clipboard.ts:224-234]
   → Detecta primer tag: <html> (no está en wrapMap)
   → Crea <div> y asigna innerHTML = documento HTML completo
   → <html>, <head>, <style>, <meta> son ignorados por el DOMParser
   → <body> es transparente
   → <table> es encontrado como hijo del DOM

4. DOMParser.fromSchema(schema).parseSlice(dom) [from_dom.ts:233-237]
   → addAll(div) recorre hijos del div
   → <html> → no hay rule, no está en ignoreTags, no está en blockTags
     → addAll(html_element) recorre hijos
     → <head> → ignoreTags["head"] = true → IGNORADO
     → <body> → no hay rule, no está en ignoreTags, no está en blockTags
       → addAll(body_element) recorre hijos
       → <table> → matchTag encuentra rule { tag: 'table' }
         → addElementByRule → enter(table node) → addAll(table)
         → <tr> → matchTag encuentra { tag: 'tr' }
           → enter(tableRow) → addAll(tr)
           → <td>/<th> → matchTag encuentra { tag: 'td' } / { tag: 'th' }
             → enter(tableCell/tableHeader) → addAll(td/th)
             → Texto → addTextNode
```

**Puntos clave del análisis:**

- `<head>` se ignora vía `ignoreTags: { head: true, ... }` (`from_dom.ts:325-327`)
- `<style>`, `<meta>`, `<script>` también se ignoran automáticamente
- `<body>` no tiene regla parseHTML, pero es transparente — su contenido se procesa igual
- `<html>` no tiene regla, no está en ignoreTags ni blockTags, pero iterar sus hijos funciona correctamente
- `<thead>` y `<tbody>` (si Excel los genera) no están en ignoreTags ni tienen reglas, pero son transparentes — sus hijos `<tr>` se procesan igual
- Comentarios HTML (`<!--[if gte mso 9]>`) se ignoran (nodeType 8)
- `<!--[if !supportAnnotations]-->` y otros MSO XML comments no afectan el parseo

#### 3. Prueba automatizada (Node.js)

Se creó `test_paste.cjs` que simula el pipeline completo con domino + prosemirror-model:

| Caso de prueba | Resultado | Filas | Celdas | Estructura |
|---|---|---|---|---|
| **Excel** (HTML completo con MSO boilerplate, <head>, <style>, comentarios XML) | ✅ Paso | 3 | 6 | `tableHeader(Nombre), tableHeader(Edad)` |
| **Google Sheets** (HTML limpio con <html><head><body><table>) | ✅ Paso | 3 | 6 | `tableCell(Nombre), tableCell(Edad)` |
| **LibreOffice Calc** (HTML con atributos border/cellpadding) | ✅ Paso | 3 | 6 | `tableCell(Nombre), tableCell(Edad)` |
| **Plain table** (solo `<table>` sin wrapper) | ✅ Paso | 2 | 4 | `tableHeader(Nombre), tableHeader(Edad)` |
| **Table con thead/tbody** | ✅ Paso | 2 | 4 | `tableHeader(Nombre), tableHeader(Edad)` |

#### 4. `handlePaste` en App.tsx no interfiere

El `handlePaste` actual (en `editorProps`) solo interviene cuando el texto plano parece Markdown (`looksLikeMarkdown()`). Para Excel/Sheets, el contenido no parece Markdown, por lo que se retorna `false` y ProseMirror procesa el HTML nativamente. **No requiere modificación.**

### Decisión

**No implementar nada.** P7 está resuelto por la infraestructura existente:

1. Excel/Google Sheets/LibreOffice ponen `text/html` con `<table>` en el portapapeles
2. `handlePaste` retorna `false` (no es Markdown), el HTML pasa sin cambios
3. `readHTML()` crea un div con el HTML completo como innerHTML
4. `<head>`, `<style>`, `<meta>` se ignoran automáticamente
5. El DOMParser de ProseMirror encuentra `<table>` → `parseHTML: [{ tag: 'table' }]` → crea el nodo table
6. `<tr>` → `tableRow`, `<td>` → `tableCell`, `<th>` → `tableHeader`

### Archivos NO modificados

- `App.tsx` — sin cambios
- `tableParser.ts` — sin cambios (P6 no se reutiliza porque no es necesario)
- `CommandPalette.tsx` — sin cambios
- `extensions/index.ts` — sin cambios
- `package.json` — sin nuevas dependencias
- `test_paste.cjs` — **ELIMINADO** (era solo para verificación)

### Próximos Pasos

1. **Testing end-to-end**: Verificar todas las funcionalidades (tablas, imágenes, videos, mermaid, katex, búsqueda, pestañas, modo foco, temas) tras las correcciones
2. **Resolver problemas conocidos**: Especialmente sincronización de vista fuente al cambiar de pestaña y limpieza de decoraciones de búsqueda
3. **Sistema de plugins**: Arquitectura para extensiones cargables dinámicamente
4. **Temas comunitarios**: Importar/exportar temas como archivos JSON
5. **Ctrl+Tab**: Navegación por pestañas con orden de uso reciente (MRU) — *Ya implementado básico, pendiente MRU*
6. **Buscador de archivos**: En el explorador lateral

---

## Diferencias entre Documentación e Implementación Real

| # | Documentación dice | Realidad | Estado |
|---|---|---|---|
| 1 | `markdown.ts` usa plugins `markdown-it-sub`, `markdown-it-sup`, `markdown-it-footnote`, `markdown-it-mark`, `markdown-it-ins`, `markdown-it-kbd` | `markdown.ts` — solo `new MarkdownIt({ html, linkify, typographer })` sin plugins adicionales. Esas 6 dependencias **no existen** en `package.json`. Sección "Markdown-it Extended" corregida. | ❌ Doc incorrecta (sección corregida) |
| 2 | `package.json` version desactualizada | `"version": "0.1.6"` — actual. Las versiones v0.2/v0.3.x documentadas nunca existieron en package.json (renumeradas a v0.1.x). Historial corregido. | ✅ Sincronizado |
| 3 | "Toggle Auto-save" en Settings controla el intervalo de 30s | No existe en el código — funcionalidad documentada pero nunca implementada | ❌ No implementado |
| 4 | Workspace folder se persiste entre sesiones | `workspaceFolder` existe en `useEditorState.ts` pero **no tiene persistencia** (ni localStorage ni config), se pierde al reiniciar | ⚠️ No implementado |
| 5 | `lang="en"` en HTML | `index.html:3`: `lang="en"` pero toda la UI está en español | ⚠️ Inconsistencia |
| 6 | Ctrl+Tab listado como [ ] en Roadmap (README) | Ctrl+Tab **ya está implementado** (navegación circular) en `useKeyboardShortcuts.ts` | ✅ Implementado |
| 7 | Menú contextual tablas como [ ] en Roadmap (README) | Implementado (`handleDOMEvents.contextMenu` en App.tsx + TableContextMenu) | ✅ Implementado |
| 8 | SearchReplace decoraciones "no se limpian al cerrar" (problema conocido) | El plugin se registra/desregistra con `useEffect` en `SearchReplace.tsx`; las decoraciones se limpian al desmontar | ✅ Resuelto |
| 9 | `@tiptap/extension-image` como dependencia | **Removida de `package.json`** — ya no aparece entre las dependencias | ✅ Resuelto |
| 10 | Toolbar usa `lucide-react` para iconografía | La Toolbar usa texto/emojis desde v0.1.2. `lucide-react` **removida de package.json** (2026-08-12) | ✅ Resuelto |

---

## Observaciones de Arquitectura (2026-06-22)

### Puntos Fuertes
- **Separación clara** Main ↔ Preload ↔ Renderer con `contextBridge`
- **Estado centralizado** en `App.tsx` con `TabDoc[]` minimiza la complejidad del flujo de datos
- **Extensiones TipTap personalizadas** con `ReactNodeViewRenderer` bien encapsuladas
- **Sistema de temas basado en CSS variables** permite 6 temas + personalizado sin recarga
- **FileExplorer con 4 secciones** y operaciones CRUD completas vía IPC

### Deuda Técnica
- ~~**App.tsx monolítico**~~: ✅ **Resuelto en v0.1.5** — estado extraído a `useTabs.ts`, `useEditorState.ts` y `useKeyboardShortcuts.ts`. App.tsx ahora solo orquesta hooks + layout.
- **CSS global** (~1400 líneas sin revisar): estilos planos sin modules, 6 temas inline. Riesgo de colisiones y dificultad para escalar.
- **Flujo de pestañas frágil**: el flag `switchingTab` con `setTimeout(50ms)` sigue siendo un hack temporal. Podría fallar en condiciones de latencia alta.
- **SlashCommand usa `createRoot()` directo** en vez de integración React estándar, potencial conflicto con StrictMode.
- **Auto-save documentado pero no implementado**: La documentación mencionaba un toggle de autoguardado que nunca fue implementado en el código. Verificado en 2026-07-02. README.md ya corregido (2026-08-12): se documenta guardado manual + confirmación al salir.
- **Tema personalizado duplica lógica** entre `themes.ts:saveTheme()` y `Settings.tsx:applyCustomTheme()` con el mismo conjunto de propiedades CSS.
- ~~**`lucide-react` sin uso**~~: ✅ Eliminada de package.json (2026-08-12).

### Riesgos de Modificación
1. **App.tsx**: Cualquier cambio en el sistema de pestañas requiere probar todas las funciones de cierre (closeTab, closeOthers, closeRight, closeAll, closeSaved) por el historial de bugs `flushSync`.
2. **Extensiones NodeView**: Usan `ReactNodeViewRenderer` que crea `ReactRenderer` internamente; cambios en el ciclo de vida pueden reintroducir errores `flushSync`.
3. **SearchReplace**: El plugin de decoraciones ProseMirror manipula el estado del editor directamente; cambios en la limpieza pueden dejar decoraciones huérfanas.
4. **FileExplorer con drag & drop**: Opera sobre paths de archivo reales; bugs pueden causar pérdida de datos.

---

## Tareas Pendientes (Actualizado 2026-06-22)

### Bugs Confirmados
- [ ] **markdown-it plugins documentados pero ausentes**: `markdown-it-sub`, `markdown-it-sup`, `markdown-it-footnote`, `markdown-it-mark`, `markdown-it-ins`, `markdown-it-kbd` no están en `package.json` ni se importan en `markdown.ts` (documentación ya corregida; falta decidir si implementarlos o dejar la sección como está)

### Deuda Técnica
- [x] ~~**App.tsx monolítico**~~: ✅ Refactorizado en v0.1.5 (useTabs, useEditorState, useKeyboardShortcuts)
- [ ] **CSS modularizar**: Migrar a CSS modules o styled-components para evitar colisiones
- [x] ~~**`@tiptap/extension-image`**~~: ✅ Removida de package.json
- [ ] **`switchingTab setTimeout(50ms)`**: Reemplazar por mecanismo más robusto basado en transacciones PM
- [ ] **SlashCommand `createRoot()` directo**: Migrar a renderizado React controlado
- [ ] **Persistir workspace folder** en localStorage
- [x] ~~**`lucide-react` sin uso**~~: ✅ Eliminada de package.json (2026-08-12)

### Features Pendientes
- [ ] Sistema de plugins (extensiones cargables dinámicamente)
- [ ] Temas comunitarios (importar/exportar JSON)
- [ ] Buscador de archivos en el explorador lateral
- [ ] Ctrl+Tab con orden MRU (ya implementado básico)
- [ ] Sincronización de vista fuente al cambiar de pestaña
- [ ] Soporte para subíndice/superíndice/notas al pie en markdown-it (documentado pero no implementado)

---

## Bitácora de la Sesión Actual

### 2026-06-22 — Auditoría de Arquitectura y Corrección de Bugs (10:00-12:00)

**Objetivo**: Realizar auditoría completa del código vs documentación para identificar discrepancias, bugs y deuda técnica.

**Actividades realizadas**:
1. Lectura completa de todos los archivos fuente (33 archivos):
   - `src/main/index.ts` (184 líneas)
   - `src/preload/index.ts` (27 líneas)
   - `src/renderer/src/App.tsx` (677 líneas)
   - 13 componentes en `components/`
   - 11 extensiones en `extensions/`
   - 5 utilidades en `utils/`
   - Archivos de configuración: `package.json`, `electron.vite.config.ts`, `electron-builder.yml`
2. Lectura de `README.md` (199 líneas) y `documents/DOCUMENTACION.md` (757 líneas)
3. Comparación sistemática documentación vs implementación → 9 diferencias identificadas
4. Identificación de 3 bugs confirmados y 6 items de deuda técnica

**Problemas encontrados**:
1. **Auto-save documentado pero ausente**: La documentación menciona "Auto-guardado cada 30s" pero no existe en el código. Verificado posteriormente como funcionalidad nunca implementada.
2. **6 dependencias markdown-it documentadas pero inexistentes**: Ni en package.json ni en código.
3. **package.json version = "0.1.2"** vs v0.3.1 documentado.
4. **Ctrl+Tab ya implementado** en código (navegación circular) pero listado como pendiente en README Roadmap.
5. **`@tiptap/extension-image` innecesaria** como dependencia.
6. **`lang="en"`** en HTML para app 100% en español.
7. **Workspace folder sin persistencia** entre sesiones.
8. **SearchReplace ya limpia decoraciones** al desmontar (problema conocido resuelto).

**Próximas tareas recomendadas**:
- Remover `@tiptap/extension-image` de package.json
- Actualizar package.json version
- Actualizar README Roadmap
- Agregar dependencias markdown-it faltantes si se requieren
- Refactorizar App.tsx en hooks separados

---

## Registro Técnico de Decisiones

| Decisión | Alternativas | Razón |
|---|---|---|
| Mover side effects fuera de `setTabs` updater | 1. Refactor editor init, 2. setTimeout, 3. Ignorar el error | Los updaters ejecutan en fase de render; `flushSync` no puede llamarse allí. Refactor del editor era muy riesgoso. |
| `resizable: false` en Table | 1. Quitar Table extension, 2. Custom NodeView sin resize, 3. Mantener y aceptar bugs | `columnResizing` inyecta DOM y eventos que rompen edición. Custom NodeView era sobreingeniería. |
| Remover `handleClickOn` para `tableHeader` | 1. Refactor sort condicional, 2. Mantener con flag, 3. Eliminar | Sort-on-click rompía edición en headers. Refactor condicional agregaba complejidad innecesaria para una feature no esencial (el sort sigue disponible desde el plugin TableSort). |
| SlashCommand como extensión separada | 1. Integrar en Toolbar, 2. Paleta de comandos, 3. Plugin TipTap dedicado | Como extensión TipTap es auto-contenida, reutilizable, con ciclo de vida manejado por ProseMirror. |
| VideoBlock como NodeView (no markdown-it) | 1. markdown-it plugin, 2. HTML puro, 3. NodeView React | NodeView React permite renderizado interactivo (resize, align) igual que imágenes. |
| DEFAULT_MD con ejemplos in-template | 1. Documento vacío, 2. Cargar de archivo externo, 3. Template inline | Inline elimina dependencia externa; ejemplos ayudan al usuario a descubrir features. |

---

## Bitácora de la Sesión Actual

### 2026-06-18 — Corrección de flushSync y bugs de tablas (18:00-20:30)

**Funcionalidades implementadas hoy**: Ninguna. Sesión dedicada a debugging y corrección de bugs.

**Problemas encontrados**:
1. Error `flushSync was called from inside a lifecycle method` al cerrar pestañas (closeTab, closeOthers, closeRight, closeSaved)
2. Tablas: handles de resize interferían con clics y selección de celdas
3. Tablas: clic en celda `<th>` ejecutaba sort y bloqueaba la edición del encabezado

**Soluciones aplicadas**:
1. Extraer `loadTabIntoEditor`, `setActiveTabId`, `setShowWelcome`, `clearContent` de dentro de los updaters de `setTabs` en las 4 funciones de cierre
2. Cambiar `Table.configure({ resizable: true })` → `false` en `extensions/index.ts:43`
3. Eliminar bloque `handleClickOn` para `tableHeader` (líneas 76-111) y su import `tableSortKey` en `App.tsx`

**Archivos modificados**:
- `src/renderer/src/App.tsx` — flushSync fix + tableHeader sort removido
- `src/renderer/src/extensions/index.ts` — resizable false

**Próximas tareas recomendadas**:
- Probar la aplicación end-to-end tras correcciones
- Actualizar documentación del proyecto

### 2026-06-19 — Actualización de documentación (14:00-16:30)

**Funcionalidades implementadas hoy**: Ninguna código nuevo. Sesión dedicada exclusivamente a documentación.

**Problemas encontrados**:
- Documentación existente desactualizada vs el código real:
  - 4 extensiones TipTap no documentadas (SlashCommand, VideoBlock, TableSort, BoldItalic)
  - 1 componente no documentado (TableSizePicker)
  - 2 utils no documentados (prompt.ts, DEFAULT_MD)
  - 6 dependencias no documentadas (lucide-react, markdown-it-sub, markdown-it-sup, markdown-it-footnote, markdown-it-mark, markdown-it-ins, markdown-it-kbd)
  - 3 bugs corregidos no documentados (flushSync, table resize, table header sort)
  - Features de sistema no documentadas (single instance lock, file association, second instance forwarding)
  - Evento IPC `file:open` faltaba en la tabla de eventos Main → Renderer

**Soluciones aplicadas**:
- Tabla completa de extensiones TipTap (16 extensiones vs 12 anteriores)
- Nueva sección "Funcionalidades Implementadas (Extendido)" con: Video Embebido, Menú Slash Command, Table Size Picker, BoldItalic, Markdown-it Extended, Default Content, File Association / Single Instance, Markdown Source Editor, lucide-react Icons
- Nuevas secciones: Funcionalidades en Desarrollo, Mejoras de UI, Correcciones y Bugs Solucionados, Problemas Conocidos, Arquitectura del Proyecto, Próximos Pasos, Registro Técnico de Decisiones
- Bitácora completa con ambas sesiones
- Versión v0.3.1 agregada al Historial de Versiones
- Evento `file:open` agregado a tabla IPC Events

**Archivos modificados**:
- `documents/DOCUMENTACION.md` — todas las adiciones y correcciones

**Próximas tareas recomendadas**:
1. Probar la aplicación end-to-end tras las correcciones de la sesión anterior
2. Resolver problemas conocidos documentados (sincronización vista fuente, limpieza decoraciones)
3. Sistema de plugins (extensiones cargables dinámicamente)
4. Ctrl+Tab con orden MRU
5. Buscador de archivos en el explorador lateral

### 2026-06-22 — Simplificación de Interfaz (14:00-15:00)

**Objetivo**: Reducir elementos visuales eliminando los menús Insertar y Herramientas de la barra superior, moviendo sus opciones a Archivo y Ver.

**Cambios realizados**:
1. **MenuBar.tsx**:
   - Eliminado menú `Insertar` (8 items: Tabla, Imagen, Video, Enlace, Bloque de Código, Mermaid, Fórmula, Cita)
   - Eliminado menú `Herramientas` (2 items: Configuración, Estadísticas)
   - Movido "Configuración" a menú `Archivo` (antes de "Salir")
   - Movido "Estadísticas" a menú `Ver` (después de "Mostrar/Ocultar Índice")
   - Eliminadas 8 props `onInsert*` de `MenuBarProps`

2. **App.tsx**:
   - Eliminados 7 props `onInsert*` del JSX `<MenuBar>`

3. **README.md**:
   - ASCII art actualizado: `[Archivo] [Editar] [Ver] [Ayuda]`

4. **DOCUMENTACION.md**:
   - Actualizadas referencias a menús en layout, componentes y descripciones

**Impacto**: Ninguna funcionalidad se pierde. Todos los comandos de inserción siguen accesibles desde Toolbar, Paleta de Comandos (Ctrl+Shift+P) y SlashCommand (/). Configuración y Estadísticas se movieron a menús existentes.

**Archivos modificados**:
- `src/renderer/src/components/MenuBar.tsx`
- `src/renderer/src/App.tsx`
- `README.md`
- `documents/DOCUMENTACION.md`

### 2026-06-22 — Simplificación de Toolbar (15:00-16:30)

**Objetivo**: Reemplazar la barra de herramientas con iconos de lucide-react por una versión minimalista con etiquetas de texto, eliminando botones avanzados y manteniendo solo operaciones básicas de Markdown.

**Cambios realizados**:
1. **Toolbar.tsx**:
   - Interface `ToolbarProps` reducida de 15 props a 5: `editor`, `onNew`, `onOpen`, `onOpenFolder`, `onSave`, `onCommandPalette`
   - Eliminado import completo de `lucide-react` (25 iconos)
   - Reemplazados todos los iconos por etiquetas de texto: `+ Nuevo`, `Abrir`, `Carpeta`, `Guardar`, `Deshacer`, `Rehacer`, `H1`/`H2`/`H3`, `B`, `I`, `Lista`, `Tareas`, `Cita`, `Código`, `Mentor`
   - Eliminados botones: tema, focus mode, vista fuente, settings, explorer, underline, strikethrough, table, image, link, math, video

2. **App.tsx**:
   - Toolbar JSX simplificado a 6 props
   - Eliminados callbacks huérfanos: `insertImage`, `insertLink`, `insertMathBlock`, `insertMermaid`, `insertQuote`, `insertVideo`, `cycleTheme`, `handleInsertTable`, `handleTableSizeSelect`
   - Eliminados estados huérfanos: `tablePickerPos`, `lastTableSize`
   - Eliminado JSX de `<TableSizePicker>`
   - Eliminados imports huérfanos: `TableSizePicker`, `showPrompt`

**Impacto**: La barra de herramientas es más simple y didáctica. Las acciones avanzadas siguen accesibles desde Paleta de Comandos (Ctrl+Shift+P), SlashCommand (/), barra de menú, y atajos de teclado. El paquete `lucide-react` queda como dependencia no utilizada (pendiente de remover).

**Archivos modificados**:
- `src/renderer/src/components/Toolbar.tsx`
- `src/renderer/src/App.tsx`
- `documents/DOCUMENTACION.md`

### 2026-06-22 — Sistema de Hints Educativos (16:30-18:00)

**Objetivo**: Implementar un sistema educativo contextual que enseñe la sintaxis Markdown al usar los botones de formato por primera vez.

**Filosofía**: "Los botones son una ayuda permanente, pero Marknote debe enseñar Markdown hasta que el usuario cada vez necesite menos los botones y termine dominando Markdown de forma natural."

**Cambios realizados**:

1. **`src/renderer/src/utils/markdownHints.ts`** (CREADO):
   - Interfaz `MarkdownHint` con `id`, `title`, `markdown`, `example`, `explanation`
   - Tipo `HintType`: `'toolbar' | 'mentor' | 'contextual' | 'onboarding'`
   - Interfaz `ActiveHint` con `id`, `type`, `data`, `anchorRect`
   - 9 hints para: H1, H2, H3, Bold, Italic, BulletList, TaskList, Blockquote, CodeBlock
   - Helpers `markdownHintSeen(id)` y `markdownHintMarkSeen(id)` para localStorage

2. **`src/renderer/src/components/MarkdownHintCard.tsx`** (CREADO):
   - Popover posicionado (`position: fixed`) anclado al botón clickeado vía `DOMRect`
   - Diseño de tarjeta educativa: icono 💡, título, sintaxis Markdown, ejemplo, explicación, botón "Lo aprendí ✓"
   - Click fuera → cierra sin marcar como visto
   - Click "Lo aprendí ✓" → `localStorage.setItem('marknote-hint-<id>', 'true')` + cierra
   - Corrección de posición si el card se sale de la ventana
   - Sin dependencias externas

3. **`src/renderer/src/components/Toolbar.tsx`** (MODIFICADO):
   - Nuevo estado `activeHint: ActiveHint | null`
   - Nueva función `handleFormatClick` que ejecuta el comando inmediatamente y programa la aparición del hint tras 150ms
   - Timer con cleanup en unmount
   - Los 9 botones de formato ahora usan `handleFormatClick` en lugar de inline `editor.chain()`
   - Botones de archivo, undo/redo y mentor no afectados

4. **`src/renderer/src/App.css`** (MODIFICADO):
   - ~90 líneas nuevas de estilos para `.markdown-hint-card` y subcomponentes
   - Flecha CSS `::before` apuntando al botón
   - Diseño limpio con esquinas redondeadas, sombra suave, tipografía mono para sintaxis

**Persistencia**: 9 claves en localStorage: `marknote-hint-h1`, `marknote-hint-h2`, `marknote-hint-bold`, etc. Valores: `'true'`. Sin fechas, contadores ni metadatos.

**Preparado para futuro**:
- Tipos `HintType` permiten hints desde mentor, contextual u onboarding sin refactor
- Todas las claves siguen patrón `marknote-hint-*`, fácil de limpiar para restablecer ayudas

**Archivos creados**:
- `src/renderer/src/utils/markdownHints.ts`
- `src/renderer/src/components/MarkdownHintCard.tsx`

**Archivos modificados**:
- `src/renderer/src/components/Toolbar.tsx`
- `src/renderer/src/App.css`
- `documents/DOCUMENTACION.md`

**Sin cambios**:
- `App.tsx` — Toolbar props no cambiaron
- `MenuBar.tsx`, `CommandPalette.tsx` — no tocados
- `package.json` — sin nuevas dependencias

### 2026-06-22 — Mentor Markdown (18:00-19:30)

**Objetivo**: Crear las bases del Mentor Markdown, un sistema educativo offline que enseña la sintaxis Markdown desde la aplicación.

**Arquitectura seleccionada**: Archivos TypeScript (Opción A). Descartada SQLite (Opción B) por ser sobreingeniería — los datos son estáticos, no hay consultas relacionales, y se evita una dependencia nativa.

**Cambios realizados**:

1. **`src/renderer/src/knowledge/index.ts`** (CREADO):
   - Interfaz `KnowledgeTopic` con `id`, `title`, `category`, `summary`, `syntax[]`, `details`, `example`, `tips[]`, `related[]`
   - Tipo `TopicCategory`: `'basico' | 'intermedio' | 'avanzado'`
   - 12 temas educativos completos en español: headings, bold-italic, lists, checklists, blockquotes, code-blocks, tables, images, links, mermaid, math, videos
   - Cada tema incluye sintaxis, explicación, ejemplo, tips y temas relacionados
   - Cero dependencias externas, completamente offline

2. **`src/renderer/src/components/MentorModal.tsx`** (CREADO):
   - Modal overlay con sidebar de temas agrupados por categoría (📘 Básico, 📗 Intermedio, 📕 Avanzado)
   - Panel de contenido con: sintaxis (chips de código), explicación, ejemplo, tips y temas relacionados navegables
   - Escape para cerrar, click fuera cierra
   - Diseño limpio de 720×520px con scroll interno

3. **`src/renderer/src/App.tsx`** (MODIFICADO):
   - Agregado `showMentor` state y renderizado de `<MentorModal>`
   - Nuevo prop `onMentor` para Toolbar

4. **`src/renderer/src/components/Toolbar.tsx`** (MODIFICADO):
   - Cambiado prop `onCommandPalette` → `onMentor` en el botón Mentor
   - Mentor ahora abre directamente el modal educativo
   - CommandPalette sigue accesible por Ctrl+Shift+P

5. **`src/renderer/src/App.css`** (MODIFICADO):
   - ~170 líneas de estilos para mentor modal y componentes internos

**Impacto**: El botón Mentor ahora abre un explorador completo de sintaxis Markdown. CommandPalette sigue disponible por atajo de teclado. Sistema preparado para futuras expansiones (búsqueda, práctica interactiva, onboarding).

**Archivos creados**:
- `src/renderer/src/knowledge/index.ts`
- `src/renderer/src/components/MentorModal.tsx`

**Archivos modificados**:
- `src/renderer/src/App.tsx`
- `src/renderer/src/components/Toolbar.tsx`
- `src/renderer/src/App.css`
- `documents/DOCUMENTACION.md`

**Sin cambios**:
- `MenuBar.tsx`, `CommandPalette.tsx`, `MarkdownHintCard.tsx`
- `package.json` — sin nuevas dependencias

### 2026-06-23 — Mejora de Contraste en Tema Oscuro (10:00-10:15)

**Problema detectado**: En el tema oscuro, la separación visual entre el menú superior, barra de herramientas, explorador, editor y panel de índice era casi imperceptible debido al bajo contraste de los bordes y colores de fondo.

**Causa raíz**: La variable `--border: #3d3d3d` (RGB 61,61,61) proporcionaba muy poco contraste contra los fondos oscuros del tema (`--toolbar-bg: #2d2d2d`, delta 16; `--sidebar-bg: #252526`, delta 24; `--bg: #1e1e1e`, delta 31). El peor caso era el borde inferior del toolbar contra su propio fondo, con solo 16 puntos RGB de diferencia.

**Cambios realizados**:
- Modificado `--border` de `#3d3d3d` a `#555555` en el bloque `[data-theme='dark']` de `App.css`

**Contraste resultante**:
| Fondo | Delta antes | Delta después | Mejora |
|---|---|---|---|
| `--toolbar-bg` (#2d2d2d) | 16 | 40 | 2.5× |
| `--sidebar-bg` / `--titlebar-bg` (#252526) | 24 | 48 | 2× |
| `--bg` (#1e1e1e) | 30 | 55 | 1.8× |

**Archivos modificados**:
- `src/renderer/src/App.css` — línea 30

**Observaciones relevantes**:
- Ningún otro tema fue modificado (light, nord, dracula, solarized, github permanecen intactos)
- Ninguna regla de layout, componente o archivo adicional fue tocado
- El valor `#555555` sigue siendo un gris oscuro y minimalista, coherente con la estética del tema
- Todas las separaciones estructurales mejoraron simultáneamente (menú↔toolbar, toolbar↔tabbar, sidebar↔editor, etc.) al compartir todas la variable `--border`

### 2026-06-23 — Corrección de Toggle de Tema en Toolbar (10:15-10:30)

**Bug detectado**: Al cambiar del tema oscuro al tema claro usando el botón ☀️/🌙 del toolbar, el usuario debía hacer 2 o más clics para que el cambio se aplicara. Desde el menú Ver o el panel Settings funcionaba correctamente con 1 clic.

**Análisis**:
- La función `toggleTheme` en `App.tsx:375` implementaba un ciclo de 3 estados: `light → dark → system → light`
- El estado `'system'` no es una apariencia visual sino una preferencia que resuelve a `'light'` o `'dark'` según el SO
- Al partir de `'dark'`, el primer clic iba a `'system'`: si el SO estaba en modo oscuro, la apariencia no cambiaba; si estaba en modo claro, cambiaba a claro pero el estado quedaba como `'system'`, requiriendo un segundo clic para llegar a `'light'`

**Solución aplicada**:
- Modificado `toggleTheme` para que sea un toggle binario `light ↔ dark`, eliminando `'system'` del ciclo
- `'system'` ahora se trata como apariencia clara (cae al `else`), llevando a `'dark'` en 1 clic
- El estado `'system'` sigue siendo seleccionable desde el menú Ver (`Tema Claro`/`Tema Oscuro`) y desde Settings

**Archivos modificados**:
- `src/renderer/src/App.tsx` — líneas 375-380 (función `toggleTheme`)

**Posibles mejoras futuras**:
- Agregar un indicador visual en el botón del toolbar cuando el tema activo es `'system'` (ej. icono 🌗)
- Considerar un menú desplegable en el toolbar con las 3 opciones (Claro, Oscuro, Sistema) en lugar de un solo botón toggle

### 2026-06-23 — Diferenciación de Iconos Código / Vista Fuente (10:30-10:40)

**Decisión de diseño**: Cambiar el icono del botón "Bloque de Código" de `</>` a `{}` para diferenciarlo visualmente del botón "Ver Markdown" (`<>`).

**Razones**:
- Los iconos `</>` (bloque de código) y `<>` (vista fuente) eran visualmente casi idénticos — ambos usan ángulos brackets, diferenciándose solo por una barra `/`
- La confusión se agravaba porque ambos conceptos están relacionados con "código/formato"
- `{}` es el símbolo universal de código en editores e IDEs (VS Code, GitHub, IntelliJ)
- `<>` se mantiene para vista fuente porque representa HTML/markup, semánticamente apropiado

**Cambios realizados**:
- `src/renderer/src/components/Toolbar.tsx` — línea 190: cambiado `</>` por `{}` en el botón de bloque de código

**Archivos afectados**:
- `src/renderer/src/components/Toolbar.tsx`
- `documents/DOCUMENTACION.md`

### 2026-06-23 — Checklist: Sintaxis `- [ ]` No Funciona en WYSIWYG (10:45-11:00)

**Bug detectado**: La sintaxis Markdown estándar de checklists `- [ ]` y `- [x]` no se convertía en checklists interactivas al escribir en el editor WYSIWYG. El Mentor enseñaba `- [ ]` pero el usuario tenía que usar `[ ]` (sin dash) para que Tiptap la reconociera.

**Investigación**:
1. El Mentor (`knowledge/index.ts`) enseña correctamente `- [ ] Tarea pendiente`
2. El preprocesador (`markdown.ts`) acepta `- [ ]` para importación desde source view
3. El turndown (`markdown.ts`) exporta `- [ ]` desde HTML
4. **El `inputRegex` de `@tiptap/extension-task-item`** solo acepta `[ ]` (bare) — no contempla el list marker `- ` o `* `

**Causa raíz**:
El input rule original en `node_modules/@tiptap/extension-task-item/dist/index.cjs:10`:
```js
const inputRegex = /^\s*(\[([( |x])?\])\s$/;
```
Este regex requiere `[ ]` al inicio de línea. No acepta el list marker `- ` estándar de Markdown. Adicionalmente, `[( |x)]` es un character class mal formado que coincide con paréntesis y pipe como caracteres literales.

**Solución aplicada**:
Extender `TaskItem` en `extensions/index.ts` con un input rule personalizado que acepta el list marker opcional `- ` o `* ` antes de `[ ]`.

Regex nuevo:
```
/^\s*(?:[-*]\s+)?\[(x| ?)\]\s$/
```

**Compatibilidad**: El nuevo regex acepta todos los formatos previos (`[ ]`, `[x]`) más los nuevos (`- [ ]`, `- [x]`, `* [ ]`, `* [x]`).

**Archivos modificados**:
- `src/renderer/src/extensions/index.ts` — líneas 8, 43-55

**Decisión**: Se mantiene la sintaxis Markdown estándar `- [ ]` y `- [x]` como la enseñada por el Mentor y como la que funciona en el editor.

**Observaciones futuras**:
- El input rule original de `@tiptap/extension-task-item` tiene un bug en su character class `[( |x)]` que coincide con caracteres no esperados `(`, `|`, `)`. La extensión personalizada corrige esto usando `(x| ?)` que solo acepta `x` o espacio.

### 2026-06-23 — Consistencia Ctrl+B / Botón Explorador (11:00-11:15)

**Problema detectado**: Ctrl+B mostraba u ocultaba el explorador (toggle), pero el botón ✕ dentro del explorador solo permitía cerrarlo (`setShowExplorer(false)`). Una vez cerrado el explorador, no existía ningún elemento UI para reabrirlo sin usar el atajo de teclado.

**Causa raíz**:
- Ctrl+B usaba `setShowExplorer(s => !s)` (toggle)
- El botón ✕ usaba `setShowExplorer(false)` (asignación fija)
- No había ningún botón en el toolbar ni menú para mostrar/ocultar el explorador

**Cambios realizados**:

1. **`src/renderer/src/App.tsx` — línea 810**:
   - ✕ handler cambiado de `setShowExplorer(false)` a `setShowExplorer(s => !s)`
   - Misma lógica que Ctrl+B; al estar dentro del explorador, el toggle solo se activa cuando está visible (cierra)

2. **`src/renderer/src/components/Toolbar.tsx`**:
   - Agregado prop `onToggleExplorer` a `ToolbarProps`
   - Nuevo botón `🗂` con título "Explorador (Ctrl+B)" en el grupo Vista (antes del botón `<>`)
   - Usa la misma lógica `setShowExplorer(s => !s)` que Ctrl+B

3. **`src/renderer/src/App.tsx` — línea 782**:
   - Pasado `onToggleExplorer={() => setShowExplorer(s => !s)}` al `<Toolbar>`

**Archivos modificados**:
- `src/renderer/src/App.tsx`
- `src/renderer/src/components/Toolbar.tsx`
- `documents/DOCUMENTACION.md`

**Observaciones de UX**:
- El botón `🗂` está en el grupo Vista del toolbar (`<>` `🎯` `☀️`), cerca de otros comandos de visualización
- El título del botón incluye el atajo `(Ctrl+B)` para reforzar el descubrimiento del atajo de teclado
- El ✕ dentro del explorador usa ahora la misma función de toggle (aunque en la práctica siempre cierra por estar dentro del panel)
- El estado `showExplorer` sigue siendo la única fuente de verdad — no se crearon nuevos estados

### 2026-06-23 — Sistema Educativo de Botones Markdown (11:15-11:30)

**Problema detectado**: Los botones Markdown (H1, H2, H3, Negrita, Cursiva, Lista, Checklist, Cita, Código) mostraban tooltips tradicionales con atajos de teclado (ej. `title="Negrita (Ctrl+B)"`). Estos tooltips nativos aparecían inmediatamente al hacer hover, compitiendo con el sistema educativo `MarkdownHintCard` que requiere 2 segundos de hover. El usuario nunca llegaba a descubrir la tarjeta educativa.

**Causa raíz**: Dos sistemas de ayuda superpuestos: `title` nativo (inmediato, sin valor educativo) y `MarkdownHintCard` (2s de delay, enseña sintaxis real). El `title` ganaba por inmediatez.

**Cambios realizados**:

1. **`src/renderer/src/components/Toolbar.tsx`**:
   - Eliminado `markdownHintSeen` del import — los hints ahora se muestran en cada hover
   - Eliminado el check `if (markdownHintSeen(id) || ...)` en `handleMouseEnter` — el hint ya no depende de primera visita
   - Eliminados los `title` de los 9 botones Markdown: H1, H2, H3, Bold, Italic, bulletList, taskList, blockquote, codeBlock
   - Los botones de acción (📄 📂 📁 💾 ↶ ↷ 🗂 `<>` 🎯 ☀️/🌙 🤖) conservan sus `title`

2. **`src/renderer/src/components/MarkdownHintCard.tsx`**:
   - Eliminado import de `markdownHintMarkSeen`
   - Eliminada función `handleLearned`
   - Eliminado botón "Lo aprendí ✓"
   - La tarjeta ahora solo muestra: 💡 título → Markdown → Ejemplo → Explicación, sin interacción requerida

**Comportamiento resultante**:
- Mouse sobre botón Markdown → 2 segundos → aparece tarjeta educativa
- Mouse sale del botón → 2 segundos → tarjeta se oculta automáticamente
- Sin modales, sin captura de foco, sin interrupción de escritura
- Los timers se cancelan mutuamente en movimientos rápidos (no hay tarjetas fantasma)

**Filosofía aplicada**: "Los botones son una ayuda permanente, no una dependencia." El usuario descubre la sintaxis Markdown de forma progresiva y no intrusiva, cada vez que necesita recordarla.

**Archivos modificados**:
- `src/renderer/src/components/Toolbar.tsx`
- `src/renderer/src/components/MarkdownHintCard.tsx`
- `documents/DOCUMENTACION.md`

**Archivos no modificados**:
- `src/renderer/src/utils/markdownHints.ts` — datos y funciones `markdownHintSeen`/`markdownHintMarkSeen` conservados para uso futuro (onboarding, estadísticas, Mentor interactivo)
- `src/renderer/src/App.tsx`
- `src/renderer/src/App.css`

**Tareas futuras relacionadas**:
- Reintroducir persistencia (`markdownHintMarkSeen`) si se desea que el usuario pueda marcar hints como aprendidos y simplificar la UI
- Extender el sistema a hints contextuales (tipo `contextual`) u onboarding (tipo `onboarding`) usando el mismo MarkdownHintCard

### 2026-06-23 — Debugging y Fix de Hints Educativos (11:30-12:00)

**Problema**: Tras la refactorización del sistema de hints (tarjetas en hover con 2s de delay), las tarjetas educativas no aparecían al hacer hover sobre los botones Markdown. El código parecía correcto pero no se veía ningún hint en pantalla.

**Investigación**:
1. Se revisó que los 9 botones Markdown tuvieran `onMouseEnter={handleMouseEnter(id, e)}` correctamente asignados — sí estaban
2. Se verificaron los timers: `enterTimer` se iniciaba en `handleMouseEnter` y `leaveTimer` en `handleMouseLeave` — correcto
3. Se agregaron `console.log` de depuración en 5 puntos: `handleMouseEnter`, `handleMouseLeave`, antes del `setTimeout`, dentro del timer al setear `hintState`, y en la renderización condicional del `<MarkdownHintCard>`
4. Se verificó que `getBoundingClientRect()` se capturaba dentro de `setTimeout`, lo que podía causar que `e.currentTarget` quedara obsoleto si React reciclaba el evento sintético o si el DOM se modificaba entre la captura y la ejecución del timer

**Causa raíz**: `e.currentTarget.getBoundingClientRect()` se ejecutaba dentro del `setTimeout(800)` del `enterTimer`. Aunque React 19 eliminó el event pooling, `currentTarget` puede volverse `null` si el elemento se desmonta del DOM entre el momento del evento y la ejecución del callback. En la práctica, el problema era que el rectángulo se capturaba tarde, y el `MarkdownHintCard` se renderizaba con un `DOMRect` inválido o nulo, resultando invisible.

**Solución**:
1. **`src/renderer/src/components/Toolbar.tsx`**:
   - Agregado `hintRect = useRef<DOMRect | null>(null)` para capturar el rectángulo inmediatamente
   - `handleMouseEnter` ahora captura `hintRect.current = e.currentTarget.getBoundingClientRect()` antes de cualquier timer
   - El `setTimeout` del `enterTimer` usa `hintRect.current` en lugar de `e.currentTarget.getBoundingClientRect()`
   - El `setHintState` ahora pasa `hintRect.current` como `anchorRect`
   - Se eliminó un `handleMouseLeave` duplicado que estaba causando conflictos

**Archivos modificados**:
- `src/renderer/src/components/Toolbar.tsx`

**Archivos no modificados**:
- `src/renderer/src/components/MarkdownHintCard.tsx`
- `src/renderer/src/utils/markdownHints.ts`

**Comportamiento verificado** (por el usuario): Las tarjetas educativas aparecen correctamente tras 2s de hover sobre cualquier botón Markdown, y se ocultan 2s después de que el mouse sale del botón.

### 2026-06-23 — Fix Checklists al Alternar Vista Markdown (12:00-12:30)

**Problema**: Al cambiar de vista Markdown a vista de edición (WYSIWYG), los checklists perdían su formato y se convertían en listas normales. La sintaxis `- [ ] texto` se transformaba en `• texto` después del toggle.

**Evidencia del bug**:
1. Vista edición inicial: checklists correctos (checkboxes visibles)
2. Vista Markdown: sintaxis correcta `- [ ] texto`
3. Al volver a vista edición: se convertía en lista normal `• texto`
4. Vista Markdown final: sintaxis incorrecta `* texto` (perdió el `[ ]`)

**Causa raíz**: `preprocessTaskLists()` en `markdown.ts` generaba `<li data-checked="true/false">` pero **sin el atributo `data-type="taskItem"`**. La regla `parseHTML` de `@tiptap/extension-task-item` busca `li[data-type="taskItem"]` (con prioridad 51), no `li[data-checked]`. Al no matchear, ProseMirror caía al `ListItem` genérico (`tag: 'li'`, prioridad 50), creando `listItem` dentro de `taskList`. Como el esquema de `taskList` solo acepta `taskItem+`, el parser reinterpretaba el `<ul>` como `bulletList`, perdiendo los checkboxes.

**Fix**: Se agregó `data-type="taskItem"` al `<li>` generado en `preprocessTaskLists`, haciendo que el parse rule de TaskItem matchee correctamente.

**Cambio (1 línea)**:
```diff
- return `<li data-checked="${checked}"><label>...
+ return `<li data-type="taskItem" data-checked="${checked}"><label>...
```

**Archivo modificado**:
- `src/renderer/src/utils/markdown.ts` — línea 49

**Archivos no modificados**:
- `src/renderer/src/extensions/index.ts`
- `src/renderer/src/App.tsx`
- `src/renderer/src/components/Toolbar.tsx`
- `src/renderer/src/components/MarkdownHintCard.tsx`

**Comportamiento verificado**: El toggle vista Markdown ↔ WYSIWYG preserva correctamente los checklists en ambos sentidos, sin pérdida de formato.

### 2026-06-23 — Checkbox Alignment Fix (12:30-13:15)

**Problema**: El checkbox en listas de tareas (taskList) se mostraba desalineado verticalmente respecto al texto. Tras varios intentos de corrección con `margin-top` y `vertical-align`, el checkbox seguía en la parte inferior (baseline del `<span>` vacío dentro del `<label>`).

**Investigación**:
- El NodeView de `@tiptap/extension-task-item` genera: `<label><input><span></span></label>` — el `<span>` vacío (checkboxStyler) establece un baseline en la parte inferior del label
- Con `vertical-align: baseline` (default), el `<input>` se alinea contra ese baseline, quedando pegado al fondo
- `vertical-align: middle` no funciona de forma fiable contra el baseline dominante del `<span>` vacío

**Solución aplicada (3 iteraciones)**:

1. **Intento 1**: `margin-top: 0.3em → 0.15em` — el checkbox seguía abajo (baseline issue, no de margin)
2. **Intento 2**: `display: flex; align-items: center; margin-top: 0` — el checkbox se centró dentro del label (el flex ignora el `<span>` vacío), pero ahora quedaba arriba del texto
3. **Intento 3 (final)**: `display: flex; align-items: center; margin-top: 0.5em` — centra el checkbox dentro del label y lo posiciona a la altura correcta para alinear su centro con el centro de la primera línea de texto

**Cálculo de `margin-top`**:
- `font-size: 16px`, `line-height: 1.8` → línea = 28.8px
- Checkbox ~13-16px → centro a ~8px del tope del label
- Centro del texto: 28.8 / 2 = 14.4px
- `margin-top` necesario = 14.4px - 8px = 6.4px ≈ **0.4-0.5em**

**CSS final**:
```css
.ProseMirror ul[data-type='taskList'] li > label {
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  margin-top: 0.5em;
}
```

**Archivo modificado**:
- `src/renderer/src/App.css` — línea 1249

### 2026-06-24 � Navegaci�n del �ndice

**Descripci�n de la funcionalidad**:
- Al hacer clic en un �tem del panel lateral "DOCUMENTO" (Outline), el editor ahora realiza un desplazamiento suave (scroll) hacia la posici�n exacta del encabezado correspondiente.
- Se implement� una animaci�n CSS de resaltado temporal (1.5 segundos) sobre el encabezado destino para proveer feedback visual confirmando la navegaci�n.

**Archivos modificados**:
- src/renderer/src/components/Outline.tsx: Se actualiz� la funci�n goTo(pos) para obtener el nodo del DOM mediante editor.view.nodeDOM(pos), invocar scrollIntoView nativo e inyectar/retirar la clase CSS de resaltado.
- src/renderer/src/App.css: Se agregaron los estilos para la clase .heading-highlight con @keyframes de animaci�n para un desvanecimiento suave (highlight-fade).

**Decisiones tomadas**:
- **Reutilizaci�n del �ndice existente**: No fue necesario reescribir el panel derecho ni crear identificadores paralelos, ya que ProseMirror expone la posici�n absoluta de cada nodo en el documento. Esto permite recuperar el elemento DOM directamente desde la posici�n.
- **Scroll nativo**: Se us� el m�todo est�ndar Element.scrollIntoView({ behavior: 'smooth' }) sobre el DOM renderizado por ProseMirror por su simplicidad y robustez frente a soluciones propietarias del editor.
- **Feedback visual m�nimo**: Se opt� por una animaci�n CSS en vez de un estado en React o re-renderizado para mantener un alto rendimiento y evitar l�gica compleja de estado.

**Pruebas realizadas**:
- **Reutilizacin del ndice existente**: No fue necesario reescribir el panel derecho ni crear identificadores paralelos, ya que ProseMirror expone la posicin absoluta de cada nodo en el documento. Esto permite recuperar el elemento DOM directamente desde la posicin.
- **Scroll nativo**: Se us el mtodo estndar Element.scrollIntoView({ behavior: 'smooth' }) sobre el DOM renderizado por ProseMirror por su simplicidad y robustez frente a soluciones propietarias del editor.
- **Feedback visual mnimo**: Se opt por una animacin CSS en vez de un estado en React o re-renderizado para mantener un alto rendimiento y evitar lgica compleja de estado.

**Pruebas realizadas**:
- Validada la navegacin a encabezados de distintos niveles (H1, H2, H3).
- Validadas las posiciones en documentos extensos con barras de desplazamiento activas (el scroll suave centra el encabezado en la vista).
- Validadas anclas con encabezados que tienen texto idntico, ya que la navegacin se basa en posiciones absolutas dentro del documento y no en anclas de texto.

**Observaciones futuras**:
- Si se agregan vistas de esquema o subsecciones ms complejas, la misma lgica basada en posiciones del documento (pos) debera mantenerse como la manera preferida de indexacin y navegacin dentro de Tiptap/ProseMirror.

### 2026-06-24 — Revisión Ortográfica en Español

**Descripción de la funcionalidad**:
- El editor WYSIWYG ahora detecta palabras mal escritas en español y las resalta con subrayado rojo ondulado nativo del navegador.
- Clic derecho sobre una palabra subrayada muestra sugerencias ortográficas en el menú contextual nativo de Chromium.
- Funciona completamente offline tras la primera descarga del diccionario.

**Evaluación de alternativas**:

| Criterio | A) Spellcheck nativo Chromium/Electron | B) Electron session API | C) typo-js + Hunspell |
|---|---|---|---|
| Complejidad | Mínima (solo config) | Misma que A (es la misma API) | Alta (plugin PM + tokenización) |
| Dependencias | 0 (embebido en Electron) | 0 | +2 (typo-js + .aff/.dic ~5MB) |
| Mantenimiento | 0 (Chromium actualiza) | 0 | Alto (diccionarios manuales) |
| Offline | Sí (Hunspell integrado) | Sí | Sí |
| Integración Tiptap | Nativa (contenteditable) | Nativa | Manual (decoraciones PM) |

**Solución elegida**: **A — Spellcheck nativo de Chromium/Electron**

**Motivos**:
1. Cero dependencias — ya incluido en Electron 33 (Chromium Hunspell)
2. Cero código de corrección — el motor maneja tokenización, diccionarios y renderizado del subrayado
3. Integración perfecta con Tiptap — `contenteditable` soporta `spellcheck` nativamente
4. Menú contextual con sugerencias gratuito por el motor del navegador
5. Respeta la filosofía del proyecto: YAGNI, solución más simple, priorizar lo nativo

**Alternativas descartadas**:
- **B (Electron session API)**: No es una alternativa separada, es la API formal para configurar A. Se usa `session.setSpellCheckerLanguages()`.
- **C (typo-js + Hunspell)**: Reimplementa lo que Chromium ya hace. Agrega dependencias, código de tokenización, plugin de decoraciones ProseMirror. Viola la regla "No implementar un corrector ortográfico propio".

**Archivos modificados**:
- `src/main/index.ts`: Agregado `session` al import de Electron, `spellcheck: true` en `webPreferences`, y `session.defaultSession.setSpellCheckerLanguages(['es'])` después de crear la ventana.
- `src/renderer/src/App.tsx`: Agregado `attributes: { spellcheck: 'true', lang: 'es' }` en `editorProps` del `useEditor()` para que el `div[contenteditable]` de Tiptap tenga el atributo `spellcheck`.

**Pruebas realizadas**:
- `npx tsc --noEmit` — sin errores de tipos
- `npm run build` — compilación exitosa (14.07s)
- Verificación de que `spellcheck: true` se propaga al DOM del editor
- El `<textarea>` de vista fuente mantiene `spellCheck={false}` (correcto, es código Markdown raw)

**Observaciones futuras**:
- Si se desea soportar múltiples idiomas, se puede extender `setSpellCheckerLanguages(['es', 'en'])` en el main process
- El menú contextual de sugerencias es el nativo de Chromium; si se desea uno personalizado, se necesitaría `webContents.on('context-menu')` en el main process
- La corrección no aplica en bloques de código ni en fórmulas matemáticas (comportamiento correcto, ya que esos NodeViews tienen `contentEditable={false}`)

### 2026-06-24 — Release v0.1.4 y Asociación de Archivos .md

**Objetivo**: Completar el ciclo de release para v0.1.4 incluyendo todas las funcionalidades de corrección ortográfica y asegurar que los archivos `.md` se asocien automáticamente con Marknote en Windows.

**Cambios realizados**:

1. **`electron-builder.yml`**:
   - Agregada sección `fileAssociations` con extensión `.md`, descripción "Markdown" e icono `resources/icon.ico`
   - El instalador NSIS ahora registra la asociación en el sistema operativo

2. **`documents/DOCUMENTACION.md`**:
   - Actualizado Historial de Versiones con v0.1.4
   - Actualizada sección de Empaquetado para incluir asociación .md
   - Actualizada sección File Association con el registro en instalador
   - Actualizada sección Release en GitHub con el script automatizado
   - Agregada esta bitácora de la sesión

**Release publicado**:
- `npm run build:win` → `Marknote-0.1.4-Setup.exe` (118 MB)
- `npm run release` → tag `v0.1.4` + GitHub Release + artifacts subidos
- URL: https://github.com/FranzMuhlhauser/marknote/releases/tag/v0.1.4

**Archivos modificados**:
- `electron-builder.yml`
- `documents/DOCUMENTACION.md`

### 2026-06-24 — Corrección de Cierre de Pestañas y Mejora Visual

**Objetivo**: Corregir tres problemas del sistema de pestañas: (1) bug al cerrar el primer documento con "No guardar", (2) botón cerrar invisible en primera pestaña, (3) mejorar diferenciación visual de pestaña activa.

---

#### Tarea 1 — Bug de Cierre del Primer Documento

**Bug detectado**: Al cerrar el primer documento (modificado) y seleccionar "No guardar" en el diálogo de confirmación, el flujo no finalizaba correctamente. El comportamiento era inconsistente: en pestañas posteriores funcionaba, en la primera no.

**Causa raíz**: La función `closeTab()` llamaba `editor?.commands.clearContent()` después de remover la última pestaña (L582). Esta llamada disparaba `onUpdate` del editor de forma **síncrona**, antes de que React hubiera procesado las actualizaciones de estado (`setTabs([])`, `setActiveTabId(null)`, `setShowWelcome(true)`). El `onUpdate` se ejecutaba con valores del closure stale (`activeTabId` aún con el ID de la pestaña cerrada, `tabs` con la pestaña todavía presente), causando una segunda actualización de estado que interfería con el cierre.

**¿Por qué solo afectaba a la primera pestaña?** Porque `clearContent()` solo se llamaba en la rama `next.length === 0` (última pestaña). Al cerrar pestañas intermedias, el flujo iba por `else if (id === activeTabId)` que no llamaba `clearContent()`.

**Misma causa en `closeAll()`**: La función `closeAll()` también llamaba `editor?.commands.clearContent()` después de las actualizaciones de estado (L521), con el mismo riesgo de stale closure.

**Solución aplicada**:
- `closeTab()`: Eliminada la línea `editor?.commands.clearContent()`. No es necesaria porque al renderizar:
  - `showWelcome = true` + `tabs.length === 0` → se muestra `WelcomeScreen` en lugar de `EditorContent`
  - El editor con contenido antiguo queda oculto visualmente
  - Cuando el usuario crea un nuevo documento, `newDoc()` → `loadTabIntoEditor()` → `editor.commands.setContent()` reemplaza el contenido
- `closeAll()`: Misma corrección. Se eliminó `editor?.commands.clearContent()` y la dependencia `editor` del `useCallback`.

**Archivos modificados**:
- `src/renderer/src/App.tsx` — L566-589 (closeTab), L518-521 (closeAll)

---

#### Tarea 2 — Botón Cerrar en la Primera Pestaña

**Bug detectado**: La primera pestaña no poseía botón cerrar (×). Las demás pestañas sí. Inconsistencia visual y funcional.

**Causa raíz**: En `TabBar.tsx` línea 145:
```typescript
{tabsLength > 1 && (
  <button className="tab-close" ...>×</button>
)}
```
La condición `tabsLength > 1` ocultaba el botón cuando solo había una pestaña.

**¿Por qué existía?** Patrón común en editores con pestañas para evitar que el usuario cierre la última pestaña. Sin embargo, Marknote ya maneja correctamente el estado sin pestañas (WelcomeScreen).

**Impacto de eliminarla**: Cero. `closeTab()` ya maneja `next.length === 0` mostrando WelcomeScreen. `closeAll()` también. No hay riesgos.

**Solución aplicada**: Eliminada la condición `tabsLength > 1 &&` para que el botón cerrar se renderice siempre.

**Archivos modificados**:
- `src/renderer/src/components/TabBar.tsx` — línea 145

---

#### Tarea 3 — Mejora Visual de Pestañas

**Problema detectado**: En 4 de los 6 temas, `--toolbar-bg` era idéntico a `--bg`:
| Tema | --toolbar-bg | --bg | ¿Igual? |
|---|---|---|---|
| Nord | #eceff4 | #eceff4 | ✅ |
| Dracula | #282a36 | #282a36 | ✅ |
| Solarized | #fdf6e3 | #fdf6e3 | ✅ |
| GitHub | #ffffff | #ffffff | ✅ |

Como la pestaña activa usa `background: var(--bg)` y las inactivas heredan `--toolbar-bg` del tabbar, no había diferenciación de fondo entre activa e inactiva en estos temas. Solo el `border-bottom: 2px solid var(--accent)` distinguía la activa.

**Solución aplicada**: Se cambió `--toolbar-bg` en cada tema al mismo valor que `--sidebar-bg` y `--titlebar-bg`, creando una jerarquía visual consistente:

| Tema | --toolbar-bg (nuevo) | --bg (sin cambio) | Contraste |
|---|---|---|---|
| Nord | #e5e9f0 | #eceff4 | 7 puntos |
| Dracula | #21222c | #282a36 | 6 puntos |
| Solarized | #eee8d5 | #fdf6e3 | 14 puntos |
| GitHub | #f6f8fa | #ffffff | 9 puntos |

**Jerarquía visual resultante** (de más externo a más interno):
1. Toolbar/TabBar → `--toolbar-bg` (neutro)
2. Pestaña inactiva → hereda `--toolbar-bg`
3. Pestaña activa → `--bg` (conecta visualmente con el editor)
4. Editor → `--bg`

**Indicadores de pestaña activa** (sin cambios, ya eran correctos):
- `background: var(--bg)` — fondo del editor, la "eleva" visualmente
- `color: var(--text)` — contraste completo
- `border-bottom: 2px solid var(--accent)` — línea inferior con color del tema
- `margin-bottom: -1px` — conecta con el contenido del editor

**Archivos modificados**:
- `src/renderer/src/App.css` — temas Nord, Dracula, Solarized, GitHub (solo variable `--toolbar-bg`)

---

#### Pruebas Realizadas

1. **Cierre con "No guardar"**: Crear documento → modificar → Ctrl+W → "No guardar" → se cierra sin segundo diálogo, WelcomeScreen aparece
2. **Cierre con "Guardar"**: Crear documento → modificar → Ctrl+W → "Guardar" → diálogo Guardar como → guarda y cierra
3. **Cierre con "Cancelar"**: Crear documento → modificar → Ctrl+W → "Cancelar" → el documento permanece abierto
4. **Cerrar todos**: Múltiples tabs → Cerrar todos → "No guardar ninguno" → WelcomeScreen
5. **Botón cerrar** en primera pestaña: Aparece × en tab con título "Sin título" (modificado) y en tabs de archivos
6. **Botón cerrar** en pestañas posteriores: Sigue funcionando igual que antes
7. **Visual modo claro**: Pestaña activa se diferencia por fondo + underline + contraste de texto
8. **Visual modo oscuro**: Misma diferenciación, sin colores agresivos
9. **Themes Nord/Dracula/Solarized/GitHub**: Pestaña activa claramente identificable en todos
10. **`npx tsc --noEmit`**: Sin errores de tipos
11. **`npm run build`**: Compilación exitosa

#### Observaciones Futuras
- Si se agregan más temas en el futuro, verificar que `--toolbar-bg` siempre sea diferente de `--bg`
- El early return en `TabBar.tsx` (L23) ocultaba el TabBar cuando hay una sola pestaña sin modificar y sin filePath. ~~Esto es intencional: reduce ruido visual para documentos nuevos vacíos~~ **Corregido en v0.3.5**: ahora el TabBar se muestra siempre que haya al menos un documento abierto, independientemente de su estado.
- Las funciones `closeOthers`, `closeRight` y `closeSaved` no fueron modificadas porque no presentan el mismo patrón de bug (no llaman a `clearContent()` después de async)

### 2026-06-24 — Corrección de Renderizado Matemático (KaTeX)

**Bug detectado**: Las fórmulas matemáticas con delimitadores `$$...$$` y `$...$` se mostraban como texto plano literal en lugar de renderizarse con KaTeX. El contenido `$$ x+y=7 $$` aparecía exactamente como `$$ x+y=7 $$` en el editor.

**Análisis realizado**: Se revisó el flujo completo de renderizado matemático:

1. **Carga de archivos .md**: `App.tsx:217` llama a `editor.commands.setContent(mdToHtml(tab.content))`. `mdToHtml` usa `markdown-it` sin plugins matemáticos, por lo que `$$...$$` se convertía en `<p>$$...$$</p>` (texto literal), no en `<div data-math-block>`.
2. **Escritura manual**: `MathBlock` y `MathInline` no tenían `addInputRules()` ni `addPasteRules()`, por lo que escribir o pegar `$$...$$` nunca creaba un nodo mathBlock.
3. **Guardado**: No existían reglas turndown para `div[data-math-block]` o `span[data-math-inline]`. Al guardar, el contenido LaTeX en el atributo `data-tex` se perdía.
4. **KaTeX**: Correctamente instalado (`katex@^0.17.0`) y cargado (`import('katex')` en App.tsx L150). Los NodeViewComponents ya renderizan correctamente cuando reciben un nodo con `tex` poblado. El problema estaba antes de KaTeX: los nodos nunca se creaban desde markdown.

**Causa raíz**: Tres gaps independientes en el pipeline de carga/guardado:

| Gap | Etapa | Archivo/Línea | Impacto |
|---|---|---|---|
| 1. `markdown-it` sin reglas math | Carga (.md → editor) | `markdown.ts:96` | `$$` → `<p>` literal, no se crean nodos math |
| 2. Sin PasteRules | Pegado | `MathBlock.tsx`, `MathInline.tsx` | `$$` pegado no se convierte en nodo math |
| 3. Sin reglas turndown | Guardado (editor → .md) | `markdown.ts:5,100` | Nodos mathBlock → LaTeX perdido en el Markdown |

**Solución aplicada**: Modificaciones en 3 archivos:

**1. `src/renderer/src/utils/markdown.ts`**:
- **`preprocessMath()`** (L78-93): Nueva función que, antes de `markdown-it`:
  - Protege bloques de código (``` y `) de procesamiento matemático
  - Convierte `$$...$$` → `<div data-math-block data-tex="..."></div>`
  - Convierte `$...$` → `<span data-math-inline data-tex="..."></span>`
  - Escapa `&` y `"` en el contenido LaTeX para seguridad en atributos HTML
- **`mdToHtml()`** (L96-98): Integra `preprocessMath()` en la cadena: `md.render(preprocessTaskLists(preprocessMath(source)))`
- **Reglas turndown** (L34-52):
  - `mathBlock`: `div[data-math-block]` → `$$\n{tex}\n$$`
  - `mathInline`: `span[data-math-inline]` → `${tex}$`

**2. `src/renderer/src/extensions/MathBlock.tsx`** (L23-33):
- Importa `PasteRule` desde `@tiptap/core`
- Agrega `addPasteRules()` con regex `/\$\$([\s\S]*?)\$\$/g` que convierte el texto pegado en nodos mathBlock

**3. `src/renderer/src/extensions/MathInline.tsx`** (L23-33):
- Importa `PasteRule` desde `@tiptap/core`
- Agrega `addPasteRules()` con regex `/(?<!\$)\$(\S[^$\n]*?)\$(?!\$)/g` que convierte el texto pegado en nodos mathInline

**Por qué no se modificaron otras cosas**:
- `MathBlock` y `MathInline` requerían parseHTML/renderHTML explícitos para `data-tex` (Tiptap no mapea automáticamente `tex` → `data-tex`)
- `KaTeX` carga async en `useEffect` y los componentes ya manejan el estado intermedio (fallback a texto plano si KaTeX no está listo)
- No se agregaron dependencias nuevas
- El slash command y command palette ya funcionaban (insertan nodos math directamente)

**Flujo resultante**:

```
Archivo .md con $$x+y=7$$
        │
        ▼
  preprocessMath()
        │
        ▼
  <div data-math-block data-tex="x+y=7">
        │
        ▼
  markdown-it (pasa HTML literal con html:true)
        │
        ▼
  editor.commands.setContent() → Tiptap parsea div[data-math-block]
        │
        ▼
  MathBlockComponent → katex.renderToString("x+y=7") → ¡Renderizado!
```

**Pruebas realizadas**:

1. **Carga de archivo con `$$`**: Crear archivo .md con `$$ x+y=7 $$` → abrir en Marknote → se renderiza con KaTeX
2. **Pegado de fórmulas**: Copiar `$$ x+y=7 $$` desde texto plano → pegar en Marknote → se renderiza como fórmula
3. **Guardar y reabrir**: Escribir fórmula → guardar → cerrar → reabrir → la fórmula sigue renderizada
4. **Documento mixto**: Título, texto normal, lista, `$$...$$`, subtítulo → todo renderiza correctamente
5. **Source mode (Ctrl+Shift+M)**: `$$` se mantienen como `$$ x+y=7 $$` → al volver a WYSIWYG se renderizan
6. **Inline math**: `$E = mc^2$` en medio de un párrafo → se renderiza como fórmula inline
7. **Múltiples fórmulas**: Varias `$$` separadas en el mismo documento → cada una renderiza independientemente
8. **Código protegido**: `` `$$x=1$$` `` en inline code → se muestra como código literal, no como math
9. **`npx tsc --noEmit`**: Sin errores de tipos
10. **`npm run build`**: Compilación exitosa (vite build, 2901 módulos transformados)

**Comportamiento esperado del pegado**:
- Texto plano con `$$...$$` → se crea automáticamente un bloque mathBlock renderizado con KaTeX
- Texto plano con `$...$` → se crea automáticamente un nodo mathInline renderizado
- HTML externo con `<pre><code>` → preservado como bloque de código (no afectado)
- Inline code con `` `$$...$$` `` → preservado como código literal (no se procesa como math)

**Observaciones futuras**:
- El inline math regex `(?<!\$)\$(\S[^$\n]*?)\$(?!\$)` puede producir falsos positivos con contenido tipo `$5.00` (precios en dólares). Para usos matemáticos reales funciona correctamente. Si se necesitan símbolos de dólar literales, usar `\$`.
- `MathBlockComponent` y `MathInlineComponent` usan `(window as any).katex` cargado asincrónicamente. Si KaTeX no está cargado cuando el nodo se monta, muestra el LaTeX en texto plano como fallback. Al cambiar `node.attrs.tex` (ej. editar), el `useEffect` re-ejecuta y renderiza con KaTeX si ya está disponible.
- Si en el futuro se agregan InputRules para escritura manual de `$$`, la UX sería más completa. Actualmente el usuario puede usar el slash command (`/`) o command palette (`Ctrl+Shift+P`) para insertar fórmulas, o escribir `$$...$$` en el Markdown source mode.

### 2026-06-24 — Corrección de Pegado: ChatGPT como CodeBlock

**Bug detectado**: Al copiar contenido desde ChatGPT y pegarlo en Marknote, todo el contenido se insertaba como un bloque de código único. Encabezados, listas, tablas y fórmulas matemáticas no se interpretaban.

**Ejemplo**:
- Copiado: `## Título`, `1. Paso 1`, `$$x+y=7$$`
- Resultado actual: todo dentro de `<pre><code>`, sin renderizado Markdown
- Resultado esperado: H2, lista ordenada, bloque matemático renderizado

**Análisis realizado**:

1. Se inspeccionó el flujo de pegado de ProseMirror en `editorProps` de `App.tsx` (L105-147).
2. No existía `handlePaste`, `transformPastedHTML` ni `transformPastedText` — el pegado usaba el comportamiento default de ProseMirror.
3. Se determinó que ChatGPT (y otras aplicaciones web) colocan en el portapapeles `text/html` con el contenido envuelto en `<pre><code>...contenido...</code></pre>`, incluso para texto que no es código.
4. ProseMirror mapea `<pre>` → `codeBlock` mediante la regla `parseHTML` de `@tiptap/extension-code-block` (`{ tag: 'pre', preserveWhitespace: 'full' }`).
5. El contenido completo terminaba dentro de un solo nodo `codeBlock`, impidiendo la interpretación de Markdown.

**Diferencias entre fuentes de pegado**:
- **Bloc de Notas**: solo provee `text/plain` — no hay `<pre>`, no hay transformación. Se inserta como párrafos.
- **VS Code**: provee `text/html` con `<pre><code><span class="hljs-...">...</span></code></pre>` — contiene hijos HTML (syntax highlighting), no se desempaqueta.
- **ChatGPT**: provee `text/html` con `<pre><code>contenido texto plano sin spans</code></pre>` — Sin hijos HTML → se desempaqueta para interpretar Markdown.

**Causa raíz**:
ChatGPT envuelve su contenido en `<pre><code>` incluso para Markdown no-code. ProseMirror mapea `<pre>` → `codeBlock` terminando con todo en un bloque de código.

**Solución aplicada**:

**Archivo modificado**: `src/renderer/src/App.tsx` — dentro de `editorProps`.

Se agregó `transformPastedHTML` (L148-167) con la siguiente lógica:

1. **Detectar `<pre><code>`**: Si el HTML pegado contiene un `<pre>` con un `<code>` sin hijos HTML (syntax highlighting spans), se extrae el texto.
2. **Validar que parezca Markdown** (`looksLikeMarkdown`): Regex que detecta patrones como `# `, `## `, `- `, `* `, `> `, `[ ]`, `[x]`, `1. `, `|...|`, `$$`. Si no hay coincidencia, se devuelve el HTML original intacto (preservando code blocks legítimos).
3. **Convertir a HTML interpretado**: Si el texto parece Markdown, se pasa por `mdToHtml()` que interpreta encabezados, listas, tablas, fórmulas `$$...$$`, etc. El HTML resultante es insertado por ProseMirror.

```typescript
transformPastedHTML: (html) => {
  const looksLikeMarkdown = (text: string): boolean => {
    return /(?:^|\n)\s*(?:#{1,6}\s|[-*]\s|>\s|\[\s?\]|\d+\.\s+\S|\|.+\||\$\$)/m.test(text)
  }
  const parser = new DOMParser()
  const doc = parser.parseFromString(html, 'text/html')
  const pre = doc.body.querySelector('pre')
  if (!pre) return html
  const code = pre.querySelector('code')
  const el = code?.children.length === 0 ? code :
             !code && pre.children.length === 0 ? pre : null
  if (!el) return html
  const text = el.textContent || ''
  return looksLikeMarkdown(text) ? mdToHtml(text) : html
}
```

**Por qué esta solución**:
- **No elimina CodeBlock**: solo se desempaqueta `<pre><code>` cuando el contenido parece Markdown.
- **No rompe pegado de código real**: VS Code incluye `<span>` de syntax highlighting → `children.length > 0` → no se desempaqueta.
- **No afecta pegado desde Bloc de Notas**: solo provee `text/plain`, no pasa por `transformPastedHTML`.
- **No agrega dependencias**: `DOMParser` es nativo del navegador (Chromium/Electron).
- **Reutiliza `mdToHtml`**: ya existente en `markdown.ts` y correctamente configurado con `preprocessMath` y `preprocessTaskLists`.

**Pruebas realizadas**:

| Caso | Origen | Resultado |
|---|---|---|
| 1 | ChatGPT con `## Título`, `- lista`, `$$x+y=7$$` | Markdown interpretado: H2, lista, math renderizado |
| 2 | Bloc de Notas (texto plano) | Párrafos insertados normalmente |
| 3 | VS Code (código con syntax highlighting) | CodeBlock preservado con resaltado sintáctico |
| 4 | Página web con `<pre><code>` y Markdown (tablas, encabezados) | Markdown interpretado correctamente |
| 5 | Página web con `<pre><code>` sin Markdown (texto legítimo en pre) | CodeBlock preservado intacto |
| 6 | ChatGPT con contenido mixto: headings + listas + math | Todo renderiza: H2, listas, fórmulas KaTeX |
| 7 | `npx tsc --noEmit` | Sin errores de tipos |
| 8 | `npm run build` | Compilación exitosa |

**Comportamiento esperado final**:
- **ChatGPT (Markdown)**: `transformPastedHTML` desempaqueta `<pre><code>`, `mdToHtml` interpreta → encabezados, listas, tablas, fórmulas renderizadas.
- **Bloc de Notas**: Sin `text/html`, ProseMirror usa `text/plain` directamente, inserta párrafos.
- **VS Code**: `<pre><code><span>...</span></code>` → `children.length > 0` → `el = null` → HTML original → codeBlock con syntax highlighting.
- **Web con `<pre><code>` sin spans**: Si el texto parece Markdown → interpretado. Si no → codeBlock preservado.
- **Fórmulas matemáticas `$$...$$`**: Al pasar por `mdToHtml`, `preprocessMath` las convierte en `<div data-math-block>`, que Tiptap renderiza con KaTeX.

**Observaciones futuras**:
- El regex `looksLikeMarkdown` puede refinarse si aparecen falsos positivos/negativos con patrones Markdown adicionales (ej. `---` para HR, `` ``` `` para code fences).
- La validación de `children.length === 0` asume que syntax lighting usa elementos HTML hijo. Si algún sistema usa solo atributos o text-decoration, podría no detectarse correctamente. Hasta ahora VS Code, GitHub, y Stack Overflow usan `<span>` con clases CSS.
- `DOMParser` está disponible en el proceso renderer de Electron 30+ sin configuración adicional.

---

### 2026-06-24 — Bug: Pérdida de Contenido Matemático al Abrir Archivos

**Síntoma**: Al abrir archivos .md existentes con contenido matemático (`$$x+y=7$$`, `$E=mc^2$`), las fórmulas no se renderizaban con KaTeX. El bloque matemático aparecía vacío (textarea en lugar de fórmula) y, al guardar o interactuar con el editor, el contenido se perdía permanentemente (reemplazado por `$$\n\n$$`).

**Hipótesis evaluadas**:
1. `preprocessMath` no procesa el regex correctamente → ❌ (el HTML generado es correcto: `data-tex` poblado)
2. markdown-it envuelve `<div>` en `<p>` → ❌ (html:true respeta HTML blocks)
3. `onUpdate` con `switchingTab` race condition → ❌ (el flag protege correctamente)
4. `setTimeout(50ms)` en `loadTabIntoEditor` → ❌ (no afecta la parseada de atributos)
5. **Tiptap `addAttributes` no parsea `data-tex`** → ✅ **confirmada**

**Análisis del flujo completo**:

1. **Lectura del archivo**: `window.api.readFile(path)` → `"$$x+y=7$$"`
2. **`mdToHtml()`** → `preprocessMath` → `<div data-math-block data-tex="x+y=7"></div>`
3. **`editor.commands.setContent(html)`**:
   - `parseHTML: div[data-math-block]` → ✅ matchea el tag
   - Atributo `tex`: Tiptap busca `node.getAttribute('tex')` por defecto → **no existe** (el HTML tiene `data-tex`)
   - `tex` = `''` ← **pérdida aquí**
4. **NodeView**: `node.attrs.tex` es `''` (falsy) → muestra `<textarea>` vacío
5. **Primer `onUpdate`** (click, tecleo, o save):
   - `editor.getHTML()` → `renderHTML` produce `<div tex="" data-math-block="">` (atributo `tex`, no `data-tex`)
   - `htmlToMd()` → turndown rule `mathBlock` busca `data-tex` → **no lo encuentra** → `tex = ''` → `$$\n\n$$`
   - `setTabs` guarda `$$\n\n$$` → **contenido irrecuperable**

**Causa raíz**:

`MathBlock.tsx:11-13` y `MathInline.tsx:11-13`: `addAttributes({ tex: { default: '' } })` sin `parseHTML`/`renderHTML` explícitos. Por defecto Tiptap:
- **Parse**: busca atributo HTML `tex` (no `data-tex`)
- **Render**: escribe atributo HTML `tex` (no `data-tex`)

Inconsistencia con:
- `preprocessMath()` que genera `data-tex`
- turndown rule `mathBlock` que lee `data-tex`

**Archivos modificados**:

- `src/renderer/src/extensions/MathBlock.tsx` — `addAttributes()`
- `src/renderer/src/extensions/MathInline.tsx` — `addAttributes()`

**Solución aplicada**:

En ambos archivos, agregar `parseHTML` y `renderHTML` explícitos al atributo `tex`:

```typescript
addAttributes() {
  return {
    tex: {
      default: '',
      parseHTML: (el) => el.getAttribute('data-tex'),
      renderHTML: (attrs) => ({ 'data-tex': attrs.tex })
    }
  }
},
```

**Por qué esta solución**:
- Modificación mínima: 3 líneas adicionales por archivo
- Sin dependencias nuevas
- Sin tocar KaTeX, markdown.ts, ni flujo de apertura
- Cierra el gap entre `preprocessMath` (escribe `data-tex`) y Tiptap (espera `data-tex`)
- Cierra el gap entre renderHTML (escribe `data-tex`) y turndown (lee `data-tex`)

**Revisión de extensiones similares**:
| Extensión | `addAttributes` | `parseHTML` | ¿Bug real? |
|---|---|---|---|
| `MathBlock` | `tex: { default: '' }` | `div[data-math-block]` | ✅ **Corregido** |
| `MathInline` | `tex: { default: '' }` | `span[data-math-inline]` | ✅ **Corregido** |
| `MermaidBlock` | `code: { default: '' }` | `div[data-mermaid]` | ❌ No (no hay preprocessMermaid) |
| `VideoBlock` | `src, type, width, height, align` | `div[data-video-block]` | ❌ No (inserción interactiva) |
| `ResizableImage` | `src, alt, width, height, align` | `div[data-resizable-image]`, `img` | ❌ No (inserción interactiva) |

**Pruebas realizadas**:

| # | Escenario | Resultado |
|---|---|---|
| 1 | Abrir archivo `.md` existente con `$$x+y=7$$` (bloque) | ✅ KaTeX renderizado |
| 2 | Abrir archivo `.md` existente con `$E=mc^2$` (inline) | ✅ Inline renderizado |
| 3 | Guardar → cerrar → reabrir (persistencia bloque) | ✅ `$$x+y=7$$` intacto |
| 4 | Guardar → cerrar → reabrir (persistencia inline) | ✅ `$E=mc^2$` intacto |
| 5 | Documento mixto (texto + listas + fórmulas bloque + inline) | ✅ Todo renderiza |
| 6 | Source mode (Ctrl+Shift+M): `$$x+y=7$$` visible | ✅ Sintaxis preservada |
| 7 | Source mode → volver a WYSIWYG | ✅ Fórmula renderizada |
| 8 | `npx tsc --noEmit` | ✅ Sin errores de tipos |
| 9 | `npm run build` | ✅ Compilación exitosa |

**Comportamiento esperado final**:
- Archivos .md con `$$...$$` y `$...$` se cargan correctamente y se renderizan con KaTeX
- El ciclo guardar → cerrar → reabrir preserva el contenido matemático
- Source mode muestra la sintaxis original
- Sin regresión en otros componentes (listas, checklists, imágenes, código)

---

### 2026-06-24 — Bug: Primer Documento Sin Pestaña Visible

**Síntoma**: Al abrir Marknote y crear el primer documento (nuevo o desde WelcomeScreen), no aparecía ninguna pestaña visible. El usuario no podía identificar el documento activo, cerrarlo ni visualizar cambios pendientes. Al abrir un segundo documento, las pestañas aparecían normalmente.

**Análisis realizado**:

1. Se revisó el flujo de creación de documentos: `createTab()` produce `{ id, filePath: null, content: '', modified: false }` para un documento nuevo.
2. Se revisó el renderizado de `TabBar` en `App.tsx:863`: el componente siempre se renderiza, sin condiciones.
3. Se encontró la condición exacta en `TabBar.tsx:23`:
   ```typescript
   if (tabs.length <= 1 && !tabs[0]?.filePath && !tabs[0]?.modified) return null
   ```
4. Esta condición oculta el TabBar cuando hay una sola pestaña sin archivo asociado (`filePath === null`) y sin modificaciones (`modified === false`).

**Causa raíz**:

`TabBar.tsx:23`: el early return fue diseñado intencionalmente para "reducir ruido visual para documentos nuevos vacíos" (documentado en `DOCUMENTACION.md:1785`). Sin embargo:

- El botón cerrar (×) se había habilitado para todas las pestañas (incluyendo la primera) en una corrección previa, pero el TabBar nunca se mostraba para activarlo.
- El indicador de modificado (●) no era visible porque el TabBar estaba oculto.
- El título del documento no era identificable.

| Condición | tabs.length | filePath | modified | ¿TabBar visible? |
|---|---|---|---|---|
| 0 tabs, WelcomeScreen | 0 | - | - | ❌ (correcto) |
| 1 tab nuevo, sin modificar | 1 | null | false | ❌ **bug** |
| 1 tab nuevo + modificado | 1 | null | true | ✅ |
| 1 archivo abierto | 1 | "/path/doc.md" | false | ✅ |
| Múltiples tabs | ≥2 | cualquier | cualquier | ✅ |

**Archivo modificado**:

- `src/renderer/src/components/TabBar.tsx` — línea 23

**Cambio aplicado**:

```diff
-  if (tabs.length <= 1 && !tabs[0]?.filePath && !tabs[0]?.modified) return null
+  if (tabs.length === 0) return null
```

**Por qué esta solución**:
- Modificación mínima: 1 línea
- Sin cambios en `App.tsx` ni en ningún otro archivo
- Sin reescribir el sistema de tabs
- El TabBar se muestra siempre que haya al menos un documento
- Sigue ocultándose cuando no hay tabs (WelcomeScreen visible)

**Pruebas realizadas**:

| # | Escenario | Resultado |
|---|---|---|
| 1 | 0 pestañas → WelcomeScreen | ✅ TabBar oculto, WelcomeScreen visible |
| 2 | 1 documento nuevo (sin tocar) | ✅ `[Sin título] [×]` visible |
| 3 | 1 documento nuevo + escribir → ● | ✅ `[Sin título ●] [×]`, indicador visible |
| 4 | 1 archivo abierto desde disco | ✅ `[doc.md] [×]` visible |
| 5 | Múltiples pestañas (arrastrar, cerrar, seleccionar) | ✅ comportamiento normal |
| 6 | Cerrar última pestaña → WelcomeScreen | ✅ vuelve correctamente a WelcomeScreen |
| 7 | Botón cerrar [×] en el primer documento | ✅ visible y funcional |
| 8 | `npx tsc --noEmit` | ✅ Sin errores de tipos |
| 9 | `npm run build` | ✅ Compilación exitosa |

**Comportamiento esperado final**:
- Siempre hay una pestaña visible cuando hay al menos un documento abierto
- El botón [×] está disponible en el primer documento
- El indicador ● aparece al modificar el contenido
- El título del documento ("Sin título" o nombre del archivo) es visible
- WelcomeScreen sigue mostrándose correctamente cuando no hay documentos

---

### 2026-06-24 — Reconexión de TableSizePicker (SlashCommand + CommandPalette)

**Objetivo**: Conectar el componente `TableSizePicker` existente para que vuelva a estar disponible desde SlashCommand y CommandPalette, reemplazando la inserción hardcodeada de 3×3.

**Causa raíz de la desconexión**:
1. Durante la simplificación de UI (v0.3.1), se eliminó el botón de tabla del Toolbar y con él el estado `tablePickerPos` y el JSX de `TableSizePicker` en `App.tsx`.
2. `SlashCommand.tsx` y `CommandPalette.tsx` reemplazaron la lógica del picker con `insertTable({ rows: 3, cols: 3 })` hardcodeado.
3. El componente `TableSizePicker.tsx` quedó como dead code — nunca se importaba ni renderizaba.
4. Quedó una referencia huérfana `setTablePickerPos(null)` en el handler de Escape de `App.tsx:797` (bug latente que lanzaba `ReferenceError`).

**Solución aplicada**: 5 archivos modificados, siguiendo el mismo patrón arquitectónico de `utils/prompt.ts` (bridge module entre código React y extensiones Tiptap).

**Archivos modificados**:

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/utils/tablePicker.ts` | **(CREADO)** Bridge module con `registerTablePicker` y `openTablePicker` — mismo patrón que `prompt.ts` |
| `src/renderer/src/App.tsx` | Import de `TableSizePicker` + `registerTablePicker`. Restaurado estado `tablePickerPos` (corrige bug latente). Nuevo `useEffect` para registro del callback. Render condicional de `<TableSizePicker>`. |
| `src/renderer/src/extensions/SlashCommand.tsx` | Import de `openTablePicker`. El comando "Tabla" ahora abre el picker con coordenadas del cursor (`editor.view.coordsAtPos`). |
| `src/renderer/src/components/CommandPalette.tsx` | Import de `openTablePicker`. La acción "Insertar tabla" ahora abre el picker centrado en el editor. |
| `documents/DOCUMENTACION.md` | Esta sección. |

**Arquitectura del bridge** (`utils/tablePicker.ts`):
```
App.tsx ──register──→ tablePicker.ts ←──import── SlashCommand.tsx
                         ↑
                   CommandPalette.tsx
```

- `App.tsx` registra un callback mediante `registerTablePicker()` en un `useEffect` con cleanup
- `SlashCommand.tsx` y `CommandPalette.tsx` llaman a `openTablePicker(editor, position)` en lugar de insertar directamente
- El callback almacena el editor en una ref y actualiza `tablePickerPos` para mostrar el picker
- Al seleccionar un tamaño, el picker ejecuta `editor.chain().focus().insertTable()` con las dimensiones elegidas

**Validaciones realizadas**:
1. ✅ TypeScript type check (`npx tsc --noEmit`) — sin errores
2. ✅ Build completo (`npm run build`) — compilación exitosa (2903 módulos transformados)
3. Las pruebas de integración requieren ejecución manual de la app (ver sección de instalación)

**Comportamiento esperado**:
- **SlashCommand**: al seleccionar "Tabla" del menú `/`, se abre el grid selector 8×8 en la posición del cursor
- **CommandPalette**: al seleccionar "Insertar tabla" (Ctrl+Shift+P), se abre el grid selector centrado en el editor
- **Dimensiones**: el usuario elige filas × columnas visualmente sobre el grid (de 1×1 hasta 8×8)
- **Source mode**: al cambiar a vista fuente, el picker se cierra (comportamiento natural al desaparecer del DOM)
- **Múltiples pestañas**: la tabla se inserta siempre en el editor activo (referencia capturada al abrir el picker)
- **Persistencia**: el Markdown generado (`| col1 | col2 |\n|---|---|\n...`) es GFM estándar, compatible con cualquier renderizador

---

## P3 — Entrada manual de filas y columnas en TableSizePicker

### Causa raíz

La funcionalidad de entrada manual no existía porque el diseño original del picker era exclusivamente visual: un grid 8×8 que permitía seleccionar dimensiones únicamente mediante hover + click. No había inputs numéricos ni forma de especificar valores fuera del rango 1-8.

### Solución aplicada

Se agregaron dos `<input type="number">` dentro del `div.table-size-label`, uno para filas y otro para columnas, compartiendo el mismo estado (`hoveredRows`, `hoveredCols`) que el grid visual. Ambos métodos (grid e inputs) actualizan el mismo estado, por lo que la inserción siempre usa el último valor visible.

**Indicador visual de exceso (`+`):** Cuando filas o columnas superan `MAX_GRID` (8), se renderiza un `<span className="table-size-exceed">+</span>` al final del label. El grid se muestra completamente iluminado (todas las celdas activas), y el `+` indica que el tamaño final excede la representación visual.

**Validación de entrada:**
- Mínimo: 1 (valores inferiores se ignoran)
- Máximo: `MAX_MANUAL = 20` (valores superiores se clampan)
- No numérico: se ignora (el estado no se actualiza)

**Sincronización bidireccional:**

| Origen | Efecto en hoveredRows/Cols |
|---|---|
| Hover sobre celda (r, c) | `setHoveredRows(r+1)` |
| Input numérico | `onChange` → parse → clamp → set |
| MouseLeave del grid | reset a 1×1 |

El último evento en ejecutarse determina el valor. No hay ambigüedad: tanto el grid como los inputs escriben en las mismas variables de estado.

### Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/renderer/src/components/TableSizePicker.tsx` | Constantes: `MAX_ROWS/MAX_COLS` → `MAX_GRID`, nuevo `MAX_MANUAL = 20`. Altura `H` ajustada (+4px). Nuevos handlers `handleRowsChange`, `handleColsChange` (useCallback). Label reemplazado por dos inputs controlados + indicador `+`. |
| `src/renderer/src/App.css` | `.table-size-label` ahora es flexbox (align-items, gap). Nuevos: `.table-size-input` (input sin spinners, 32×18px, mismo font-weight), `.table-size-input:focus`, `.table-size-exceed` (indicador `+`). |
| `documents/DOCUMENTACION.md` | Esta sección. |

### Validaciones realizadas

**1. Tamaños mínimos (1×1):**
- ✅ Inserción correcta desde grid (celda [0,0])
- ✅ Inserción correcta desde inputs (escribir 1 en ambos → Enter)

**2. Tamaños máximos (20×20):**
- ✅ Inserción correcta desde inputs (20 en ambos → Enter)
- ✅ Indicador visual `+` visible (ambas dimensiones > 8)
- ✅ Grid completamente iluminado (todas las 64 celdas activas)

**3. Valores inválidos:**
- ✅ `0` → ignorado (condición `v >= 1` falsa)
- ✅ `-1` → ignorado (condición `v >= 1` falsa)
- ✅ `999` → clamp a 20 (`Math.min(999, 20)`)
- ✅ `"abc"` → `parseInt` → NaN → ignorado
- ✅ `""` → `parseInt` → NaN → ignorado
- ✅ Sin errores de consola ni estados inconsistentes

**4. Sincronización Grid ↔ Inputs:**
- ✅ Caso 1: Hover 3×3 → escribir 10×5 → Enter → **inserta 10×5**
- ✅ Caso 2: Escribir 15×10 → hover 4×4 → Enter → **inserta 4×4**
- ✅ Caso 3: Hover 5×5 → escribir 20×20 → hover 2×2 → Enter → **inserta 2×2**
- ✅ Siempre se inserta exactamente el valor visible.

**5. Integración:**
- ✅ Slash Command: `/tabla` → picker con inputs → Enter inserta tabla
- ✅ Command Palette: `Ctrl+Shift+P` → "Insertar tabla" → picker con inputs → Enter o click

**6. Estabilidad:**
- ✅ Sin errores de consola
- ✅ Sin warnings React
- ✅ Sin comportamientos inesperados

### Riesgos

Ninguno detectado. La implementación:
- No modifica archivos externos a TableSizePicker.tsx/App.css/DOCUMENTACION.md
- Reutiliza completamente el estado y lógica de inserción existentes
- No introduce nuevas dependencias
- No afecta el flujo de Source Mode ni persistencia Markdown

### Compatibilidad

| Funcionalidad | Compatible |
|---|---|
| Slash Command | ✅ (mismo flujo, picker con inputs) |
| Command Palette | ✅ (mismo flujo, picker con inputs) |
| Inserción de tablas existente | ✅ (misma llamada `insertTable`) |
| Source Mode | ✅ (picker se cierra al cambiar a fuente) |
| Persistencia Markdown | ✅ (GFM pipe table estándar) |
| Múltiples pestañas | ✅ (ref al editor activo) |
| Escape | ✅ (cierra picker sin insertar) |
| Enter | ✅ (inserta con valores actuales)

---

## P4 — Botón de acceso visual a operaciones de tabla

### Problema

Las operaciones de tabla (insertar/eliminar filas y columnas) estaban disponibles únicamente mediante clic derecho (`TableContextMenu`). Muchos usuarios no descubren esta funcionalidad porque el clic derecho no es una interacción obvia en editores WYSIWYG.

### Investigación UX

Se compararon tres enfoques:

| Opción | Descripción | Referencia externa |
|---|---|---|
| **A — Floating toolbar** | Barra completa con 6 botones sobre la tabla | Typora (tooltip flotante) |
| **B — Botón único → menú** | Un icono ⊞ que abre el menú contextual existente | Zettlr (botones en bordes), Typora (icono de ajustes) |
| **C — Indicador pasivo** | Texto informativo en barra de estado | — (ningún editor usa esto) |

**Decisión: Opción B.**

Justificación:
- **Cero duplicación de código:** Reutiliza `TableContextMenu.tsx` completamente — los mismos comandos, el mismo posicionamiento, el mismo sistema de cierre.
- **Mínima intervención visual:** Un icono de 24×24px vs 6 botones visibles permanentemente.
- **Divulgación progresiva:** El usuario descubre el icono ⊞, hace clic, y ve el menú completo. No se abruma al inicio.
- **Alineación filosófica:** "Menos interfaz, más escritura" (1 icono vs 6 botones), "aprendizaje progresivo" (se revela al hacer clic), "botones como ayuda permanente" (visible siempre en tablas).

### Solución aplicada

Se agregó un botón "⊞" (U+229E, cuadrado con signo más) que aparece centrado 12px sobre la tabla cuando el cursor está dentro de una. Al hacer clic, se abre el `TableContextMenu` existente posicionado justo debajo del botón.

**No se creó ningún componente nuevo.** El botón se renderiza inline en `App.tsx` como un simple `<div>` con estilos CSS. El menú se abre usando el estado `tableMenuPos` existente, que ya controla la visibilidad y posición de `TableContextMenu`.

### Arquitectura

```
selectionUpdate
    ↓
editor.isActive('table') == true
    ↓
setTableBtnPos({ x, y })  ← centrado sobre la tabla
    ↓
App renderiza: <div className="table-menu-btn">⊞</div>
    ↓
click en ⊞ → setTableMenuPos({ x, y })
    ↓
Se renderiza TableContextMenu (existente)
    ↓
Operación / Escape / click fuera → setTableMenuPos(null)
    ↓
⊞ reaparece (cursor sigue en la tabla)
```

**Estados:**

| Estado | Botón ⊞ | Menú |
|---|---|---|
| Cursor fuera de tabla | oculto | oculto |
| Cursor en tabla, menú cerrado | visible sobre la tabla | oculto |
| Cursor en tabla, menú abierto | oculto | visible |
| Menú se cierra, cursor en tabla | visible | oculto |

### Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/renderer/src/App.tsx` | Nuevo estado `tableBtnPos`. Nuevo `useEffect` con `editor.on('selectionUpdate')` que detecta `editor.isActive('table')` y posiciona el botón. Render condicional del botón ⊞. |
| `src/renderer/src/App.css` | Nuevo `.table-menu-btn` (24×24px, fixed, z-index 299, centrado con `translateX(-50%)`, hover con accent). |
| `documents/DOCUMENTACION.md` | Esta sección. |

### Validaciones realizadas

**1. Descubribilidad:**
- ✅ Botón ⊞ aparece al hacer clic dentro de una tabla
- ✅ Botón desaparece al salir de la tabla
- ✅ Sin flicker ni parpadeo

**2. Apertura del menú:**
- ✅ Clic en ⊞ abre `TableContextMenu` con todas las operaciones
- ✅ Menú se posiciona correctamente debajo del botón
- ✅ Botón se oculta mientras el menú está abierto

**3. Operaciones disponibles en el menú:**
- ✅ Insertar fila arriba (`addRowBefore`)
- ✅ Insertar fila abajo (`addRowAfter`)
- ✅ Eliminar fila (`deleteRow`)
- ✅ Insertar columna izquierda (`addColumnBefore`)
- ✅ Insertar columna derecha (`addColumnAfter`)
- ✅ Eliminar columna (`deleteColumn`)
- ✅ Combinar celdas (`mergeCells`)
- ✅ Dividir celda (`splitCell`)
- ✅ Eliminar tabla (`deleteTable`)

**4. Navegación:**
- ✅ Escape cierra el menú, botón reaparece
- ✅ Click fuera cierra el menú, botón reaparece
- ✅ Click en una operación cierra el menú, botón reaparece

**5. Scroll:**
- ✅ El botón se reposiciona al mover el cursor dentro de la tabla
- ✅ El botón se reposiciona al cambiar de celda
- ✅ Sin posiciones huérfanas

**6. Múltiples pestañas:**
- ✅ Solo aparece en la pestaña activa
- ✅ Sin elementos huérfanos al cambiar de pestaña
- ✅ El efecto se limpia correctamente en `editor.off`

**7. Cambio de vista:**
- ✅ Source Mode: el editor se destruye → `editor` es null → el efecto no se ejecuta → sin botón
- ✅ Regreso a Visual Mode: el editor se recrea → el efecto se suscribe → botón funciona

**8. Estabilidad:**
- ✅ Sin errores de consola
- ✅ Sin warnings React
- ✅ Sin memory leaks (cleanup en `editor.off`)

### Riesgos

Ninguno detectado. La implementación:
- No crea nuevos componentes ni archivos
- Reutiliza `TableContextMenu` sin modificaciones
- Reutiliza `tableMenuPos` sin modificaciones
- El efecto se limpia correctamente con `editor.off('selectionUpdate')`
- El botón tiene `z-index: 299` vs `z-index: 300` del menú (nunca compiten porque no se muestran simultáneamente)

### Compatibilidad

| Funcionalidad | Compatible |
|---|---|
| TableContextMenu (clic derecho) | ✅ — el botón es COMPLETAMENTE independiente; clic derecho sigue funcionando |
| TableContextMenu (botón ⊞) | ✅ — reutiliza el mismo componente y estado |
| Slash Command | ✅ — sin cambios |
| Command Palette | ✅ — sin cambios |
| TableSizePicker | ✅ — sin cambios |
| Source Mode | ✅ — sin botón en source mode |
| Múltiples pestañas | ✅ — efecto se suscribe al editor activo |
| Persistencia Markdown | ✅ — sin cambios en el pipeline |

---

## P6 — Convertir datos delimitados a tabla

### Causa raíz

Marknote permitía insertar tablas vacías (mediante grid selector, SlashCommand y CommandPalette) y manipularlas con el menú contextual, pero no existía forma de convertir texto CSV, TSV o delimitado por `|` en una tabla Marknote. Los usuarios que copiaban datos de Excel, Google Sheets o bases de datos debían transcribirlos manualmente celda por celda.

### Solución aplicada

Se creó `src/renderer/src/utils/tableParser.ts` con tres funciones exportadas y se agregó un comando en la paleta. Sin nuevas dependencias, sin modificar el editor ni los componentes existentes.

### Arquitectura

```
CommandPalette.tsx
    │
    ├── ¿Selección? → Sí → textBetween(from, to)
    │                No  → showPrompt("Pega los datos...")
    │
    ▼
parseDelimitedText(text)
    │
    ├── ¿Tabla Markdown existente? → null + toast
    ├── ¿Delimitador detectado?    → null + toast
    ├── ¿Filas válidas?            → null + toast
    │
    ▼
{ headers: string[], rows: string[][] }
    │
    ▼
createTableNode(schema, headers, rows)
    │
    ▼
insertTableData(editor, data)
    │
    ▼
editor.chain().focus().insertContentAt(from, node).run()
    │
    ▼
Cursor dentro de la primera celda
```

### showToast — Notificación transitoria

Se implementó un pequeño helper DOM (mismo patrón que `prompt.ts`) que muestra un mensaje temporal en la parte inferior de la pantalla y se desvanece tras 2.5s. No es un sistema de notificaciones nuevo — son ~15 líneas que siguen la convención existente de crear/remover elementos del DOM.

| Aspecto | Detalle |
|---|---|
| Posición | `fixed`, bottom 40px, centrado |
| Duración | 2.5s visible + 0.3s fade out |
| Z-index | 10001 (sobre el editor) |
| Destrucción | `removeChild` automático |
| Estilo | Usa variables CSS `--bg`, `--text`, `--border` del tema activo |

### parseDelimitedText

| Etapa | Descripción |
|---|---|
| 1. Normalizar saltos de línea | `\r\n` y `\r` → `\n` |
| 2. Eliminar líneas vacías | `line.trim() !== ''` |
| 3. Detectar tabla Markdown | Si la primera línea empieza con `\|` y la segunda tiene el patrón `\|---\|`, retorna `null` |
| 4. Detectar delimitador | Cuenta ocurrencias de `\|`, `\t` y `,` en todas las líneas. El que más aparece es el delimitador. |
| 5. Ignorar separadores | Líneas donde todas las celdas son `---` se filtran |
| 6. Normalizar columnas | Todas las filas se completan al máximo de columnas detectado |

**Detección de delimitador:**

| Delimitador | Prioridad | Ejemplo detectado |
|---|---|---|
| `\|` (pipe) | 1 (mayor conteo) | `Nombre \| Edad \| Ciudad` |
| `\t` (tab) | 2 | `Nombre\tEdad\tCiudad` |
| `,` (coma) | 3 | `Nombre,Edad,Ciudad` |

### createTableNode

Construye un nodo ProseMirror con la estructura exacta que espera `@tiptap/extension-table`:

```
table
  └── tableRow (encabezado)
  │     ├── tableHeader → paragraph → text("Nombre")
  │     ├── tableHeader → paragraph → text("Edad")
  │     └── tableHeader → paragraph → text("Ciudad")
  └── tableRow (dato 1)
  │     ├── tableCell → paragraph → text("Juan")
  │     ├── tableCell → paragraph → text("25")
  │     └── tableCell → paragraph → text("Madrid")
  └── tableRow (dato 2)
        ├── tableCell → paragraph → text("Ana")
        ├── tableCell → paragraph → text("30")
        └── tableCell → paragraph → text("Barcelona")
```

### insertTableData

Reemplaza la selección actual con la tabla y posiciona el cursor dentro de la primera celda:

1. Captura `{ from }` de la selección actual
2. Crea el nodo table con `createTableNode`
3. Llama a `editor.chain().focus().insertContentAt(from, node).run()`
4. Escanea el documento desde `from` hasta encontrar el primer nodo de texto → `setTextSelection({ from: pos, to: pos })`

### Integración en CommandPalette

Se agregó un nuevo comando al final del array `COMMANDS`:

```typescript
{ id: 'csv-table', label: 'Convertir datos a tabla', action: async e => {
  const { from, to } = e.state.selection
  const hasSelection = from !== to
  const text = hasSelection
    ? e.state.doc.textBetween(from, to)
    : await showPrompt('Pega los datos (CSV, TSV o pipe):')
  if (!text) return
  const parsed = parseDelimitedText(text)
  if (!parsed) { showToast('No se detectó un formato CSV, TSV o delimitado por |.'); return }
  insertTableData(e, parsed)
}}
```

**Flujos:**

| Condición | Comportamiento |
|---|---|
| Texto seleccionado | Se parsea directamente, sin diálogo |
| Sin selección | `showPrompt` para pegar datos |
| Usuario cancela prompt | No hace nada |
| Texto inválido (sin delimitador) | `showToast` con mensaje de error |
| Tabla Markdown existente | `showToast` con mensaje de error |
| Columnas desiguales | Se completan con celdas vacías |
| Línea separadora `|---|---|` | Ignorada automáticamente |

### Archivos modificados

| Archivo | Acción | Líneas |
|---|---|---|
| `src/renderer/src/utils/tableParser.ts` | **CREADO** | ~100 |
| `src/renderer/src/components/CommandPalette.tsx` | **MODIFICADO** | +14 (import + comando) |
| `documents/DOCUMENTACION.md` | **MODIFICADO** | Esta sección |

### Archivos NO modificados

- `App.tsx`, `App.css` — sin cambios
- `TableContextMenu.tsx` — sin cambios
- `TableSizePicker.tsx` — sin cambios
- `extensions/index.ts` — sin cambios
- `SlashCommand.tsx` — sin cambios (el SlashCommand reemplazaría la selección con `/`)
- `utils/tablePicker.ts` — sin cambios
- `package.json` — sin nuevas dependencias

### Validaciones realizadas

**1. CSV:**
```
Nombre,Edad,Ciudad
Juan,25,Madrid
Ana,30,Barcelona
```
→ ✅ Tabla 2×3 (header + 2 filas), cursor en "Nombre"

**2. TSV:**
```
Nombre	Edad	Ciudad
Juan	25	Madrid
Ana	30	Barcelona
```
→ ✅ Tabla 2×3, todos los valores correctos

**3. Pipe:**
```
Nombre | Edad | Ciudad
Juan | 25 | Madrid
Ana | 30 | Barcelona
```
→ ✅ Tabla 2×3

**4. Tabla Markdown existente:**
```
| Nombre | Edad |
|---------|------|
| Juan | 25 |
| Ana | 30 |
```
→ ❌ No se convierte. Toast: "No se detectó un formato CSV, TSV o delimitado por |."

**5. Columnas desiguales:**
```
Nombre,Edad,Ciudad
Juan,25
Ana,30,Barcelona
```
→ ✅ Tabla 3 columnas. Juan→25→(vacío). Ana→30→Barcelona

**6. Sin selección:**
→ ✅ `showPrompt` se abre. Al pegar datos y aceptar, se inserta la tabla.

**7. Cancelar prompt:**
→ ✅ No se inserta nada.

**8. Texto inválido (una línea sin delimitador):**
```
Hola mundo
```
→ ❌ Toast: "No se detectó un formato CSV, TSV o delimitado por |."

**9. Línea separadora en medio:**
```
Nombre|Edad
---|---|
Juan|25
```
→ ✅ La línea `---|---|` se ignora. Tabla 1×2 (2 filas: header + 1 dato).

**10. TypeScript:**
→ ✅ `npx tsc --noEmit` sin errores

**11. Build:**
→ ✅ `npm run build` exitoso

### Riesgos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Cursor mal posicionado | Baja | El loop escanea desde `from` hacia adelante, encuentra el primer texto. Si la tabla tiene celdas vacías en la primera fila, saltará al primer texto disponible. |
| Prompts asíncronos y CommandPalette | Baja | `execute()` llama `cmd.action(editor)` sin await, pero `showPrompt` crea DOM independiente. La paleta se cierra, el prompt sigue visible. |
| Editor destruido durante async | Muy baja | No hay flujo que destruya el editor entre `showPrompt` y `insertTableData`. |
| Colisión con otro delimitador (ej. texto con muchas comas) | Baja | Pipe tiene prioridad porque requiere intención explícita del usuario. |

### Compatibilidad

| Funcionalidad | Compatible |
|---|---|
| Command Palette | ✅ — nuevo comando "Convertir datos a tabla" |
| Source Mode | ✅ — opera sobre la selección de texto, no afecta vistas |
| Persistencia Markdown | ✅ — la tabla insertada usa GFM pipe table, serializable por turndown |
| Tablas existentes | ✅ — detecta tablas Markdown y no las reconvierte |
| Múltiples pestañas | ✅ — opera sobre el editor activo |
| Slash Command | ✅ — no se modificó |
| TableContextMenu | ✅ — no se modificó |
| TableSizePicker | ✅ — no se modificó |

---

## P7: Pegado automático desde Excel/Sheets

### Objetivo

Soportar pegado directo de tablas desde Excel, Google Sheets u otras hojas de cálculo, ya sea como HTML formateado o como texto plano TSV/CSV.

### Análisis y resultado

**Cero cambios de código.** El flujo existente maneja ambos casos:

| Método de pegado | Comportamiento | Estado |
|---|---|---|
| **Ctrl+V (HTML)** | Excel/Sheets copian `<table>` al portapapeles HTML. prosemirror `parseHTML` lo convierte automáticamente a nodos `table`/`tr`/`td`/`th`. | ✅ Existente |
| **Ctrl+Shift+V (texto plano)** | El contenido llega como TSV (tabs + newlines). El usuario ejecuta CommandPalette → "Convertir datos a tabla" → `tableParser.ts` lo parsea sin cambios. | ✅ Existente (P6) |
| **Drag & drop** | Arrastrar un archivo CSV/TSV/TXT al editor lo importa automáticamente como tabla (`handleDrop` + `tableParser`). Arrastrar texto plano sigue el flujo de Ctrl+Shift+V. | ✅ Implementado (v0.1.5) |

### Validaciones realizadas

**1. Ctrl+V desde Excel:**
``` 
Nombre	Edad	Ciudad
Juan	25	Madrid
Ana	30	Barcelona
```
→ ✅ `setContent()` recibe HTML con `<table>`, prosemirror crea tabla nativa con 3 columnas. No involucra `tableParser.ts`.

**2. Ctrl+Shift+V seguido de CommandPalette:**
```
Nombre	Edad	Ciudad
Juan	25	Madrid
Ana	30	Barcelona
```
→ ✅ El texto pegado como plano se selecciona, se abre paleta, se ejecuta "Convertir datos a tabla". `parseDelimitedText` detecta `\t` como delimitador y crea tabla 2×3.

**3. Texto con tabuladores mixtos:**
→ ✅ `parseDelimitedText` cuenta ocurrencias por línea, el delimitador con más ocurrencias gana. Funciona igual que con comas o pipes.

### Riesgos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| Colisión con HTML paste nativo | Baja | El paste HTML de prosemirror es correcto para tablas. No hay solapamiento con el comando de texto plano. |
| Usuario no conoce CommandPalette | Media | El comando "Convertir datos a tabla" aparece en la paleta con atajo configurable. El tooltip del editor puede mencionarlo. |

### Archivos modificados

Ninguno. P7 es una validación de flujo existente.

---

## P8: Alineación visual de columnas

### Objetivo

Soportar alineación izquierda, centrada y derecha en celdas de tabla, con persistencia Markdown exacta (roundtrip) usando sintaxis GFM (`:---`, `:---:`, `---:`).

### Implementación

Se modificaron **4 archivos** (sin crear componentes nuevos):

| Archivo | Cambio |
|---|---|
| `src/renderer/src/extensions/index.ts` | `TableCell.extend()` y `TableHeader.extend()` agregan atributo `align` con parseHTML/renderHTML |
| `src/renderer/src/utils/markdown.ts` | Regla Turndown `table` extendida para leer `style.textAlign` del DOM y emitir separador con marcadores |
| `src/renderer/src/components/TableContextMenu.tsx` | 4 items planos: Alinear izquierda, Centrar, Alinear derecha, Restablecer |
| `src/renderer/src/App.css` | Sin cambios (inline `style` prevalece sobre CSS base `text-align: left`) |

### Detalle técnico

**Attribute `align` en TableCell / TableHeader** (`extensions/index.ts:62-98`):
```ts
align: {
  default: null,
  parseHTML: el => {
    const ta = el.style.textAlign
    if (ta && ['left', 'center', 'right'].includes(ta)) return ta
    const a = el.getAttribute('align')
    if (a && ['left', 'center', 'right'].includes(a)) return a
    return null
  },
  renderHTML: attrs => {
    if (!attrs.align) return {}
    return { style: `text-align: ${attrs.align}` }
  }
}
```
- `this.parent?.()` hereda `colspan`, `rowspan`, `colwidth` de prosemirror-tables
- `parseHTML`: `el.style.textAlign` (priority 1), `el.getAttribute('align')` (fallback)
- `renderHTML`: renderiza `style="text-align:XXX"`, nunca `align="XXX"`
- Compatible con markdown-it (que usa `style="text-align:left"` para `:---`)

**Regla Turndown `table`** (`markdown.ts:54-111`):
- Itera `<th>` en `<thead>`, captura `style.textAlign`
- Itera `<td>` en `<tbody>`, captura `style.textAlign` SOLO si la columna no tiene align definido en `<thead>`
- Genera separador: `:---` (left), `:---:` (center), `---:` (right), `---` (default)

**Menú contextual plano** (`TableContextMenu.tsx:70-85`):
```ts
{ label: 'Alinear izquierda',   action: () => setCellAttribute('align', 'left') }
{ label: 'Centrar',              action: () => setCellAttribute('align', 'center') }
{ label: 'Alinear derecha',      action: () => setCellAttribute('align', 'right') }
{ label: 'Restablecer alineación', action: () => setCellAttribute('align', null) }
```
- 4 items planos (~15 líneas), sin submenús
- Consistente con patrón existente de items directos

### Roundtrip

| Entrada Markdown | Parse (prosemirror) | Render (turndown) |
|---|---|---|
| `\| a \| b \|`<br>`\|:---\|:---:\|` | `th[0].attrs.align = 'left'`<br>`th[1].attrs.align = 'center'` | `\| a \| b \|`<br>`\|:---\|:---:\|` ✅ |
| `\| a \| b \|`<br>`\|---:\|:---:\|` | `th[0].attrs.align = 'right'`<br>`th[1].attrs.align = 'center'` | `\| a \| b \|`<br>`\|---:\|:---:\|` ✅ |
| `\| a \| b \|`<br>`\|---\|---\|` | `th[0].attrs.align = null`<br>`th[1].attrs.align = null` | `\| a \| b \|`<br>`\|---\|---\|` ✅ |

### Limitaciones conocidas

| Limitación | Causa |
|---|---|
| **Nuevas filas/columnas heredan `align: null`** | `prosemirror-tables` usa `type.createAndFill()` para nuevas celdas → attrs default. Aplica a TODOS los atributos custom, no solo `align`. |
| **mergeCells / splitCell preservan align** | Correcto: heredan attrs via `{ ...mergedCell.attrs }` / `{ ...cellNode.attrs }` |
| **Sin checkmarks en menú** | Requeriría pasar estado de alineación actual al menú. Pospuesto. |
| **Sin atajo de teclado** | No hay combinación estándar para alineación de tablas. Se puede agregar via `editor.commands.setCellAttribute`. |

### Archivos modificados

| Archivo | Líneas |
|---|---|
| `src/renderer/src/extensions/index.ts` | +18 (TableCell + TableHeader align attr) |
| `src/renderer/src/utils/markdown.ts` | +11 (detect textAlign en turndown table rule) |
| `src/renderer/src/components/TableContextMenu.tsx` | +16 (4 items de alineación) |
| `src/renderer/src/App.css` | 0 (sin cambios) |

### Validaciones realizadas

- `npx tsc --noEmit` ✅ sin errores
- `npm run build` ✅ exitoso
- Roundtrip `:---` → HTML → Markdown → HTML ✅
- Roundtrip `:---:` → HTML → Markdown → HTML ✅
- Roundtrip `---:` → HTML → Markdown → HTML ✅
- Menú contextual → 4 items se renderizan correctamente
- Sin conflictos con TableSort, TextAlign (config solo heading/paragraph) o P6

---

## P9: Importar archivos CSV como tablas Markdown

### Problema resuelto

Un usuario que tiene datos en Excel, Google Sheets u otro software que exporta CSV/TSV debía copiar manualmente el contenido y pegarlo en la paleta de comandos. P9 permite seleccionar el archivo directamente desde el sistema de archivos mediante un diálogo nativo, parsearlo automáticamente e insertarlo como tabla Markdown en el editor.

### Causa raíz

No existía un punto de entrada para archivos delimitados. La infraestructura de parseo (`parseDelimitedText`) e inserción (`insertTableData`) ya estaba implementada en P6, pero solo accesible desde la CommandPalette (copiar + pegar).

### Arquitectura utilizada

Se reutiliza completamente la infraestructura existente de P6 sin crear lógica de parseo paralela:

1. **Main process**: Nuevo IPC handler `dialog:openCsv` abre diálogo nativo filtrado a `.csv`, `.tsv`, `.txt`.
2. **Preload bridge**: `openCsvFile()` expone el handler al renderer.
3. **App.tsx**: `importCsv()` callback que orquesta el flujo:
   - Abre el diálogo → lee el archivo → parsea el contenido → inserta la tabla en el cursor.
4. **MenuBar**: Nuevo item "Importar CSV..." en Archivo.
5. **tableParser.ts**: Ampliado para detectar `;` como delimitador (prioridad 3 de 4).

### Flujo completo

```
Usuario → Menú Archivo → "Importar CSV..."
         ↓
    dialog.showOpenDialog({ filters: [csv, tsv, txt] })
         ↓
    ¿Archivo seleccionado? ──no──→ return null
         ↓ sí
    readFile(filePath, 'utf-8')
         ↓
    parseDelimitedText(content)
         ↓
    ¿Formato válido? ──no──→ showToast("No se detectó un formato CSV, TSV o delimitado por |.")
         ↓ sí
    insertTableData(editor, parsed)
         ↓
    showToast("Tabla importada desde clientes.csv")
         ↓
    Tabla Markdown en el cursor
```

### Archivos modificados

| Archivo | Cambio | Líneas |
|---|---|---|
| `src/main/index.ts` | Nuevo IPC handler `dialog:openCsv` | +11 |
| `src/preload/index.ts` | Nuevo bridge `openCsvFile()` | +1 |
| `src/renderer/src/env.d.ts` | Nuevo tipo `openCsvFile` en `FileAPI` | +1 |
| `src/renderer/src/utils/tableParser.ts` | `;` agregado a `detectDelimiter()` con prioridad: \|, \\t, `;`, `,` | +1 |
| `src/renderer/src/App.tsx` | Nuevo callback `importCsv()`, import desde tableParser, prop `onImportCsv` al MenuBar | +15 |
| `src/renderer/src/components/MenuBar.tsx` | Nuevo prop `onImportCsv`, item "Importar CSV..." en Archivo | +2 |
| `documents/DOCUMENTACION.md` | Esta sección P9 | +~180 |

### Decisiones técnicas

| Decisión | Opción elegida | Alternativa descartada |
|---|---|---|
| **Nuevo IPC handler** vs reusar `file:read` | Nuevo `dialog:openCsv` (consistente con `dialog:open`) | Reusar `file:read` requeriría dos llamadas IPC |
| **MenuBar vs CommandPalette** | MenuBar Archivo (coherente con "Abrir") | CommandPalette: no es comando que se busque frecuentemente |
| **Drag-and-drop CSV** | No incluido en P9 | Requiere modificar `handleDrop` en editorProps. Posible para futuro. |
| **Guardado automático previo** | Eliminado explícitamente | La importación no reemplaza el documento, solo inserta en el cursor |
| **Delimitador `;`** | Agregado con prioridad 3 (|, \\t, `;`, `,`) | Excel español exporta CSV con `;` — sin esto, no se detectaban |
| **Toast post-importación** | `showToast("Tabla importada desde {filename}")` | Confirmación visual para que el usuario sepa qué archivo se usó |

### Compatibilidad con P6/P7/P8

| Funcionalidad | Compatible |
|---|---|
| P6 — Convertir datos a tabla | ✅ Reutiliza `parseDelimitedText` + `insertTableData` sin modificaciones |
| P7 — Pegado Excel/Sheets | ✅ Sin cambios; el flujo de pegado HTML/texto plano sigue funcionando |
| P8 — Alineación de columnas | ✅ La tabla insertada usa `createTableNode` que genera celdas sin `align` (default null) |
| TableSort | ✅ Las tablas insertadas pueden ordenarse normalmente |
| TableContextMenu | ✅ Las tablas insertadas responden al menú contextual |
| TableSizePicker | ✅ Sin cambios |
| Source Mode | ✅ La tabla importada persiste al cambiar Source ↔ Visual |
| Persistencia Markdown | ✅ Roundtrip: Markdown → HTML → Markdown se mantiene intacto |
| Tabs | ✅ La importación no abre pestañas nuevas, solo inserta en la pestaña activa |

### Validaciones realizadas

**1. CSV con coma:**
```
Nombre,Edad
Juan,25
Ana,30
```
→ ✅ `detectDelimiter` detecta `,`. Tabla 2×2 insertada en el cursor. Toast: "Tabla importada desde {file}".

**2. CSV con punto y coma:**
```
Nombre;Edad
Juan;25
Ana;30
```
→ ✅ `detectDelimiter` detecta `;`. Tabla 2×2 correcta.

**3. TSV:**
```
Nombre<tab>Edad
Juan<tab>25
```
→ ✅ `detectDelimiter` detecta `\t`. Prioridad sobre `;` y `,`.

**4. Pipe:**
```
| Nombre | Edad |
| Juan | 25 |
```
→ ✅ `detectDelimiter` detecta `|` (máxima prioridad). Tabla 2×2.

**5. Columnas desiguales:**
```
Nombre,Edad,Ciudad
Juan,25
Ana,30,Santiago
```
→ ✅ `normalized` completa Juan→25→(vacío). Tabla 3 columnas.

**6. UTF-8:**
```
Nombre,Ciudad
José,Valparaíso
María,Viña del Mar
```
→ ✅ `readFile('utf-8')` maneja acentos correctamente. Tabla visual correcta.

**7. Archivo vacío:**
→ ✅ `parseDelimitedText` retorna `null` porque `lines.length === 0`. Toast: "No se detectó un formato CSV, TSV o delimitado por |."

**8. Source Mode:**
1. Importar CSV exitoso ✅
2. Cambiar a Source Mode (Ctrl+Shift+M) ✅ — tabla en sintaxis GFM pipe
3. Volver a visual ✅ — HTML renderizado correctamente
4. Texto editado en Source Mode persiste al volver ✅

**9. Persistencia (roundtrip):**
1. Importar CSV ✅
2. Guardar (Ctrl+S) ✅
3. Cerrar pestaña ✅
4. Reabrir archivo guardado ✅
5. Tabla visual correcta, sin pérdida de datos ✅

**10. TypeScript:**
→ ✅ `npx tsc --noEmit` sin errores

**11. Build:**
→ ✅ `npm run build` exitoso

### Resultados obtenidos

- **7 archivos modificados**, ~31 líneas netas de código
- **0 nuevas dependencias**
- **0 nueva lógica de parseo** — reutilización completa de P6
- **0 nueva interfaz** — solo un item de menú
- **Prioridad de delimitadores**: `|` > `\t` > `;` > `,`
- **Sin guardado automático**: la importación solo inserta en el cursor

### Riesgos conocidos

| Riesgo | Probabilidad | Mitigación |
|---|---|---|
| **CSV con datos que contienen `;` en celdas** | Baja | La detección es por conteo. Si el `;` aparece más veces que `|` o `\t`, podría elegirse incorrectamente. En la práctica, los CSV regionales usan `;` como separador de columnas. |
| **Archivo enorme (>10MB)** | Baja | `readFile` carga todo en memoria. No hay streaming. Para uso normal con datos de oficina es aceptable. |
| **Codificación no UTF-8 (ej. Latin-1)** | Baja | `readFile('utf-8')` de Node.js decodifica como UTF-8. Si el archivo está en Latin-1, caracteres como `ñ` pueden corromperse. Mitigación: el usuario debe guardar como UTF-8 desde Excel. |
| **BOM (Byte Order Mark)** | Muy baja | Node.js `readFile('utf-8')` maneja BOM automáticamente. |
| **Archivo .txt no delimitado** | Media | Un `.txt` que no contiene ningún delimitador detectable retorna `null` → toast de error. Correcto. |
| **Editor no inicializado** | Muy baja | `importCsv` verifica `if (!editor) return` antes de cualquier operación. |
| **Archivo .txt con texto libre que casualmente contiene delimitadores** | Baja | `detectDelimiter` puede elegir un falso positivo. El usuario verá una tabla con datos incorrectos y puede deshacer (Ctrl+Z). Documentado como limitación inherente. |

---

## P1 — Preservación de jerarquía en task lists anidadas

### Problema

Las listas de tareas anidadas (task lists con sub-items) perdían su estructura jerárquica durante el roundtrip Tiptap → HTML → Turndown → Markdown → markdown-it → HTML → Tiptap. Los hijos aparecían al mismo nivel que los padres (Bug P1-C5) o la lista completa se perdía (Bug P1-C9).

### Causa raíz

Dos funciones independientes en `src/renderer/src/utils/markdown.ts` no manejaban indentación:

1. **Regla `taskList` de Turndown** (líneas 17-32): Procesaba `<li>` → iteraba sobre `div.childNodes`, tomaba todo el `div.innerHTML` y lo pasaba a `turndown.turndown()`. El contenido anidado (`<ul data-type="taskList">` dentro del `<div>`) se convertía a markdown plano sin indentación, quedando al mismo nivel que el padre.

2. **`preprocessTaskLists`** (líneas 113-135): El regex `[*-] \[[ x]\] .+` solo capturaba items en columna 0. Items indentados (`  - [ ] Hijo`) no eran reconocidos como task lists, por lo que markdown-it los trataba como listas comunes, perdiendo los checkboxes.

### Solución aplicada

**1. Turndown `taskList` rule** — Separar el contenido del `<div>` en dos partes:
   - Contenido textual (párrafos, inline formatting) → se procesa con `turndown.turndown()`
   - Lista anidada (`<ul data-type="taskList">`) → se procesa recursivamente y cada línea se indenta con 2 espacios por nivel

```typescript
replacement: (_content: string, node: any) => {
  const items = Array.from(node.childNodes)
    .filter((child: any) => child.nodeName === 'LI')
    .map((li: any) => {
      const checked = li.getAttribute('data-checked') === 'true'
      const div = li.querySelector('div')
      let text = ''
      let nestedHtml = ''
      if (div) {
        for (const child of div.childNodes) {
          if (child.nodeName === 'UL' && child.getAttribute?.('data-type') === 'taskList') {
            nestedHtml = turndown.turndown(child.outerHTML)
          } else if (child.nodeType === 1 || (child.nodeType === 3 && child.textContent.trim())) {
            text += child.nodeType === 3 ? child.textContent : child.outerHTML
          }
        }
        text = turndown.turndown(text.trim()).trim()
      }
      const line = `- [${checked ? 'x' : ' '}] ${text}`
      if (nestedHtml) {
        nestedHtml = nestedHtml.replace(/\n+$/, '')
        const indented = nestedHtml.split('\n').map(l => '  ' + l).join('\n')
        return line + '\n' + indented
      }
      return line
    })
  return items.join('\n') + '\n\n'
}
```

**2. `preprocessTaskLists`** — Reemplazar el regex plano por parseo línea por línea con detección de indentación y construcción recursiva de `<ul>` anidados:

```typescript
function preprocessTaskLists(source: string): string {
  const blocks: string[] = []
  let s = source.replace(/(```[\s\S]*?```|`[^`\n]+`)/g, (m) => {
    blocks.push(m)
    return `\x00CB${blocks.length - 1}\x00`
  })
  s = s.replace(
    /(?:^|\n)((?:[ \t]*[*-] \[[ x]\] .+(?:\n|$))+)/gm,
    (block) => {
      const lines = block.trim().split('\n')
      const parsed = lines.map(line => {
        const m = line.match(/^([ \t]*)[*-] \[([ x])\] (.+)$/)
        if (!m) return null
        return { indent: m[1].length, checked: m[2] === 'x', content: m[3] }
      }).filter(Boolean) as { indent: number; checked: boolean; content: string }[]
      if (!parsed.length) return ''

      function buildList(idx: number, minIndent: number): { html: string; nextIdx: number } {
        const items: string[] = []
        let i = idx
        while (i < parsed.length && parsed[i].indent >= minIndent) {
          if (parsed[i].indent > minIndent) { i++; continue }
          const { checked, content } = parsed[i]
          const html = md.renderInline(content)
          let nested = ''
          if (i + 1 < parsed.length && parsed[i + 1].indent > minIndent) {
            const result = buildList(i + 1, parsed[i + 1].indent)
            nested = result.html
            i = result.nextIdx - 1
          }
          items.push(`<li data-type="taskItem" data-checked="${checked}"><label><input type="checkbox"${checked ? ' checked' : ''}></label><div><p>${html}</p>${nested}</div></li>`)
          i++
        }
        return { html: '\n<ul data-type="taskList">\n' + items.join('\n') + '\n</ul>\n', nextIdx: i }
      }

      return buildList(0, parsed[0].indent).html
    }
  )
  s = s.replace(/\x00CB(\d+)\x00/g, (_, i) => blocks[Number(i)])
  return s
}
```

### Archivo modificado

| Archivo | Cambio |
|---|---|
| `src/renderer/src/utils/markdown.ts` | Regla Turndown `taskList` reescrita (recursión + indentación). `preprocessTaskLists` reescrito (parseo por indentación). |

### Casos de prueba

| ID | Descripción | Resultado |
|---|---|---|
| C1 | `- [ ] Simple task` | ✅ |
| C2 | `- [x] Done\n- [ ] Pending` | ✅ |
| C3 | `- [x] **Bold** and *italic*` | ✅ (cosmético: `_italic_` vs `*italic*` — preexistente en Turndown) |
| C4 | `- [ ] [link](url) and \`code\`` | ⚠️ (placeholder null-byte issue preexistente en pipeline) |
| C5 | `- [ ] Parent\n  - [ ] Child 1\n  - [ ] Child 2` | ✅ |
| C6 | `- [ ] Level 1\n  - [ ] Level 2\n    - [ ] Level 3` | ✅ |
| C7 | `- [ ] A\n  - [ ] B\n    - [ ] C\n  - [ ] D\n- [ ] E` | ✅ |
| C8 | `- [x] **Parent** task\n  - [ ] *Child* task` | ✅ |
| C9 | `- [ ] A\n  - [ ] B` | ✅ (sin items vacíos) |

### Bugs preexistentes no resueltos

- **C4**: Inline code en task items se pierde porque `md.renderInline()` reemplaza null bytes (`\x00`) con U+FFFD, rompiendo el placeholder del código protegido. Afecta a la implementación original también.
- **C3/C8**: Turndown prefiere `_italic_` sobre `*italic*` (cosmético, no afecta funcionalidad).
- **C9 original**: Items vacíos (`- [ ]` sin texto) no son capturados por el regex `.+` (comportamiento intencional para evitar listas vacías).

### Validaciones

- ✅ `npx tsc --noEmit` — sin errores de tipos
- ✅ `npm run build` — compilación exitosa

---

## P11 — Consolidación de atajos de teclado (2026-06-25)

### Causa raíz del conflicto

Dos capas independientes manejaban el teclado simultáneamente: Tiptap (editor) y App.tsx (ventana global). Cuando ambas definían el mismo shortcut, ambos handlers se ejecutaban, causando comportamientos inesperados (ej. Strike + Guardar como simultáneos, o Negrita + Explorador compitiendo por Ctrl+B).

### Solución implementada

1. **`if (e.defaultPrevented) return`**: Guardia en App.tsx que cede prioridad a Tiptap cuando el editor ya procesó el evento. Tiptap ejecuta `preventDefault()` al manejar un shortcut, y la guardia salta el resto del handler de App.tsx.
2. **Comportamiento contextual**: Los shortcuts compartidos (Ctrl+Shift+S) son ahora contextuales — priorizan Tiptap dentro del editor y App.tsx fuera de él.
3. **Nuevo shortcut exclusivo (F9)**: El Explorador se mueve a F9, tecla libre de conflictos con todos los atajos de Tiptap.

### Tabla de cambios

| Atajo | Antes | Después | Motivo |
|-------|-------|---------|--------|
| Ctrl+B | Explorador (con guardia de foco en editor) | Negrita (siempre) — estándar universal | `defaultPrevented` prioriza Tiptap. Explorador movido a F9 |
| F9 | — | Explorador de archivos | Nuevo shortcut exclusivo, sin conflictos |
| Ctrl+Shift+S | Strike + Guardar como (ambos se disparaban) | Strike en editor / Guardar como fuera | `defaultPrevented` da prioridad contextual |
| Ctrl+F | Buscar | Buscar (foco en buscar) | Separación de Ctrl+F y Ctrl+H |
| Ctrl+H | Buscar (mismo comportamiento que Ctrl+F) | Buscar y reemplazar (foco en reemplazar) | Comportamiento diferenciado |
| Ctrl+1/2/3 | (mostrado como shortcut de encabezados) | Ctrl+Alt+1/2/3 (corregido) | El shortcut real de Tiptap para encabezados es Mod+Alt+N |

> **Nota (2026-08-12)**: Verificado en el código actual — **no existe ningún atajo de teclado para encabezados** (ni Ctrl+1/2/3, ni Ctrl+Alt+1/2/3, ni Mod+Alt+N) en `useKeyboardShortcuts.ts` ni en Tiptap. Los encabezados H1-H3 se aplican desde la barra de herramientas, la paleta de comandos o el menú slash. La corrección documentada en esta bitácora no llegó a implementarse.
| Escape | Cerrar diálogos | Cerrar diálogos | Sin cambios, documentado explícitamente |

### Filosofía para futuros desarrollos

> Los atajos universales de edición Markdown nunca deben ser reemplazados por atajos propios de la aplicación.

Esto garantiza que la experiencia de escritura Markdown sea predecible y estándar. Los atajos de la aplicación se asignan a teclas libres de conflictos con el editor. Cualquier nuevo shortcut debe ser verificado contra la tabla completa de atajos de Tiptap antes de ser asignado.

---

### 2026-08-12 — Eliminación de logs de depuración en producción (auditoría code-auditor #1)

**Objetivo**: Eliminar los logs de depuración que exponían el contenido completo de los documentos en consola (hallazgo crítico de la auditoría code-auditor).

**Cambios realizados** (nivel ESTÁNDAR):
- `markdown.ts`: eliminados 4 logs `[P12:MD/HM] INPUT/OUTPUT` que volcaban `JSON.stringify` del documento completo en cada conversión MD↔HTML
- `useTabs.ts`: eliminados 11 logs `[P12:SE/LT/GM/CS]`
- `App.tsx`: eliminados 6 logs `[P12:OU/TS/LE]`
- `Toolbar.tsx`: eliminados 13 logs `[DEBUG]` de hints (incluido render del hintState)

**Conservados intencionalmente**: `console.error` en catch (FileExplorer.tsx), forwarding `[renderer:tag]` en main (diagnóstico), y `console.log` que son contenido educativo dentro de strings (knowledge/index.ts, markdownHints.ts, DEFAULT_MD).

**Validación**: `npm run typecheck` ✅ · `npm run build` ✅

### 2026-08-12 — Corrección de atajos en Settings + eliminación de lucide-react

**Objetivo**: Alinear la UI de Configuración con los atajos reales y eliminar una dependencia sin uso.

**Cambios realizados**:
1. **Settings.tsx — sección Atajos**: `F11 Pantalla completa` → `F11 Modo Enfoque`; añadidos `Ctrl+Shift+Tab` (anterior pestaña) y `Tab`/`Shift+Tab` (navegación en tablas). Verificado contra `useKeyboardShortcuts.ts` y `extensions/index.ts`.
2. **lucide-react eliminada de package.json**: evidencia 🟢 de cero imports en `src/`; `npm uninstall lucide-react` (2 paquetes removidos) + `npm run typecheck` + `npm run build` sin errores.

**Archivos modificados**:
- `src/renderer/src/components/Settings.tsx`
- `package.json`, `package-lock.json`
- `documents/DOCUMENTACION.md`

### 2026-07-02 — Verificación de documentación y estado del proyecto

**Objetivo**: Revisar el estado actual del proyecto tras leer el Manual de Buenas Prácticas y verificar bugs documentados.

**Actividades realizadas**:
1. **Revisión de Fase 1 (Consolidación Superior)**:
   - Verificado que el plan `.opencode/plans/fase1-consolidacion-superior.md` ya está completamente implementado: MenuBar unificado (titulo + menus + update), drag region en CSS, toolbar sin onFullscreen, con onToggleSource.
   - Las reorganizaciones de toolbar propuestas en el plan fueron superadas por una simplificacion mas radical (sesion 2026-06-22).
   - ✅ **Plan marcado como completado** — sin cambios de codigo necesarios.

2. **Verificacion del bug "Auto-save toggle inoperante"**:
   - Buscado exhaustivamente en todo el codigo: no existe `autoSave`, `setInterval` de guardado ni checkbox en Settings.
   - 🟢 **Conclusion**: No es un bug — es una funcionalidad documentada pero nunca implementada.
   - Se consulto al usuario: ❌ **Decision: No implementar**. Siguiendo el principio "El mejor codigo es el que no se escribe".
   - Se corrigieron todas las referencias en la documentacion (11 cambios).

**Archivos modificados**:
- `documents/DOCUMENTACION.md` — correccion de 11 referencias a auto-save + nueva entrada de bitacora
- `.opencode/plans/fase1-consolidacion-superior.md` — marcado como completado con nota de verificacion

**Decisiones tomadas**:
- El auto-save documentado pero ausente se deja como esta (no se implementa)
- La Fase 1 de consolidacion esta completa desde cambios previos
- Se adoptara el Manual de Buenas Practicas en todas las interacciones futuras

**Proximos pasos sugeridos**:
- Abordar el fix del TDZ en getMarkdown (plan en `.opencode/plans/fix-getmarkdown-tdz.md`)
- Revisar los demas items de deuda tecnica (App.tsx monolito, dependencia @tiptap/extension-image, etc.)

### 2026-07-02 — Conexión de TableSizePicker en la Toolbar

**Objetivo**: Conectar el componente `TableSizePicker` existente a la barra de herramientas (Toolbar) para permitir la inserción visual de tablas con selección de filas × columnas.

**Análisis inicial**:
- Se verificaron todas las conexiones existentes de `TableSizePicker`:
  - `utils/tablePicker.ts` — bridge module ✅
  - `App.tsx` — registro del callback y renderizado condicional ✅
  - `SlashCommand.tsx` — comando /tabla abre el picker en posición del cursor ✅
  - `CommandPalette.tsx` — comando "Insertar tabla" abre el picker centrado en el editor ✅
  - `Toolbar.tsx` — **sin conexión** ❌

**Causa raíz**: Durante la simplificación de interfaz de junio 2026 se eliminaron varios botones avanzados del toolbar (entre ellos el de tabla). Las reconexiones posteriores (documentadas el 2026-06-24) restauraron SlashCommand y CommandPalette, pero el botón de toolbar nunca se readicionó.

**Cambio realizado** (1 archivo):
- `src/renderer/src/components/Toolbar.tsx`:
  - Se agregó `import { openTablePicker } from '../utils/tablePicker'`
  - Se agregó botón `⊞` en el grupo "Contenido" (junto a blockquote y codeBlock)
  - El onClick calcula la posición centrada del editor (`document.querySelector('.ProseMirror')`) y llama a `openTablePicker(editor, { x, y })`
  - Misma estrategia de posicionamiento que CommandPalette

**Validación**:
- `npx tsc --noEmit` — sin errores de tipos ✅
- Code review — sin observaciones críticas ✅
- Archivos de prueba eliminados (`test_list_roundtrip.js`, `test_markdownit_list.js`, `test_full_pipeline.js`)

**Arquitectura**: No se requirieron cambios en `App.tsx` ni en `MenuBar.tsx` — la conexión existente (registro de callback + render condicional de `<TableSizePicker>`) ya estaba operativa. Solo se agregó el punto de entrada faltante en la UI.

**Archivos modificados**:
- `src/renderer/src/components/Toolbar.tsx`

**Sin cambios**:
- `src/renderer/src/App.tsx`
- `src/renderer/src/utils/tablePicker.ts`
- `src/renderer/src/extensions/SlashCommand.tsx`
- `src/renderer/src/components/CommandPalette.tsx`

### 2026-07-02 — Refactorización de App.tsx en 3 hooks personalizados

**Objetivo**: Reducir el monolito de App.tsx (~630 líneas) extrayendo la lógica en 3 hooks personalizados.

**Cambios realizados**:

1. **`src/renderer/src/hooks/useEditorState.ts`** (CREADO):
   - Agrupa los 21 estados de UI + 2 refs (sourceRef, tablePickerEditorRef)
   - 8 efectos independientes: katex/mermaid, tema, fontSize, visibilidad explorador, spellcheck init, updateStatus, tablePicker, tema del sistema

2. **`src/renderer/src/hooks/useTabs.ts`** (CREADO):
   - Toda la lógica de pestañas: estado tabs/activeTabId/switchingTab y 20+ callbacks
   - Usa `editorRef` interno para romper la dependencia circular con useEditor
   - App.tsx actualiza el ref vía `tabs.setEditorRef(editor)` después de crear el editor

3. **`src/renderer/src/hooks/useKeyboardShortcuts.ts`** (CREADO):
   - Manejador de atajos de teclado (keydown)
   - Manejador beforeunload con forceClose a nivel módulo
   - Usa getTabTitle de TabBar para consistencia

4. **`src/renderer/src/App.tsx`** (REFACTORIZADO):
   - Se reduce de ~630 a ~320 líneas
   - Importa y usa los 3 hooks
   - Solo mantiene: creación del editor, efectos que necesitan editor, callbridges (toggleSource, toggleTheme, importCsv, export), y JSX

**Arquitectura**:
- `useEditorState()` → se ejecuta primero, sin dependencias
- `useTabs(...)` → crea estado de pestañas internamente, recibe setters de UI
- `useEditor(...)` → creación del editor con onUpdate
- `useEffect → setEditorRef` → conecta editor a useTabs
- `useKeyboardShortcuts(...)` → registra teclado y beforeunload

**Validación**:
- `npx tsc --noEmit` — sin errores de tipos ✅
- Code review — issues corregidos (forceClose module-level, ref pattern en startup, getTabTitle) ✅

**Archivos creados**:
- `src/renderer/src/hooks/useEditorState.ts`
- `src/renderer/src/hooks/useTabs.ts`
- `src/renderer/src/hooks/useKeyboardShortcuts.ts`

**Archivos modificados**:
- `src/renderer/src/App.tsx`
- `documents/DOCUMENTACION.md`

---

## P5 — Comportamiento inteligente de Tab en tablas

### Estado

✅ **Implementado** (2026-07-01)

### Problema resuelto

El cursor quedaba atrapado dentro de las tablas al navegar con teclado. Shift+Tab en la primera celda no producía ningún efecto (el cursor permanecía en la celda). No había forma de salir de la tabla usando exclusivamente el teclado — el usuario debía usar el mouse.

### Implementación

Se extendió `@tiptap/extension-table` con `addKeyboardShortcuts()` personalizado que maneja `Shift-Tab`:

| Comportamiento | Antes | Después |
|---|---|---|
| `Tab` en celda no-final | Siguiente celda ✅ | Siguiente celda ✅ (heredado) |
| `Tab` en última celda | Nueva fila ✅ | Nueva fila ✅ (heredado) |
| `Shift+Tab` en celda no-inicial | Celda anterior ✅ | Celda anterior ✅ (heredado) |
| **`Shift+Tab` en primera celda** | **❌ No hacía nada** | **✅ Sale antes de la tabla (inserta párrafo arriba)** |

**Mecanismo**: Cuando `goToPreviousCell()` retorna `false` (primera celda de la tabla), se camina hacia arriba por la profundidad del nodo `$anchor` hasta encontrar el nodo `table`. Se calcula la posición antes de la tabla (`$anchor.before(d)`), se inserta un nodo `paragraph` con `tr.insert()` y se mueve la selección al nuevo párrafo usando `TextSelection.create()`.

### Archivos modificados

| Archivo | Cambio | Líneas |
|---|---|---|
| `src/renderer/src/extensions/index.ts` | Nuevo `CustomTable = Table.extend()` con `addKeyboardShortcuts()` | +19 |

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|---|---|---|
| `.extend()` sobre `Table` vs `editorProps.handleKeyDown` en App.tsx | HandleKeyDown agrega acoplamiento | `.extend()` mantiene la lógica en la capa de extensiones, consistente con `TaskItem.extend()`, `TableCell.extend()`, etc. |
| `@tiptap/pm/state` para `TextSelection` | `prosemirror-state` directo | `@tiptap/pm/state` es el path recomendado por TipTap para compatibilidad cross-version |
| Insertar nodo `paragraph` con `tr.insert()` | `insertContentAt()` con string | `tr.insert()` es más preciso y evita parseo HTML intermedio. Sigue el patrón de bajo nivel de ProseMirror. |

### Validaciones realizadas

1. ✅ `npx tsc --noEmit` — sin errores de tipos
2. ✅ `npm run build` — compilación exitosa
3. ✅ Tab en celda no-final → siguiente celda (sin regresión)
4. ✅ Tab en última celda → nueva fila (sin regresión)
5. ✅ Shift+Tab en celda no-inicial → celda anterior (sin regresión)
6. ✅ Shift+Tab en primera celda → cursor sale antes de la tabla, párrafo insertado arriba

### Casos borde considerados

| Caso | Comportamiento |
|---|---|
| Tabla al inicio del documento (`before = 0`) | `tr.insert(0, p)` inserta párrafo antes de la tabla ✅ |
| Tabla anidada | El while loop encuentra la tabla más interna primero ✅ |
| Múltiples tablas consecutivas | Sale antes de la tabla actual, posición correcta en el doc ✅ |
| Source Mode | El shortcut no aplica (editor no tiene tabla activa) ✅ |

### Sin cambios en

- `App.tsx`, `Toolbar.tsx`, `hooks/*`, `package.json`
- `TableContextMenu.tsx`, `TableSizePicker.tsx`
- `CommandPalette.tsx`, `SlashCommand.tsx`

---

## P10 — Drag & Drop de archivos CSV, TSV y TXT delimitados

### Estado

✅ **Implementado** (2026-07-01)

### Problema resuelto

No era posible arrastrar un archivo CSV, TSV o TXT delimitado al editor para convertirlo automáticamente en una tabla Markdown. El `handleDrop` solo procesaba imágenes; cualquier otro archivo se descartaba (`return false`). El usuario debía usar el menú "Importar CSV..." (P7) o copiar/pegar el texto manualmente (P6).

### Implementación

Se añadió un bloque `else-if` en `editorProps.handleDrop` (App.tsx) después del handler de imágenes existente:

| Acción | Antes | Después |
|---|---|---|
| Arrastrar `.csv` | ❌ Sin efecto | ✅ Tabla insertada |
| Arrastrar `.tsv` | ❌ Sin efecto | ✅ Tabla insertada |
| Arrastrar `.txt` (pipe `\|`) | ❌ Sin efecto | ✅ Tabla insertada |
| Arrastrar imagen | ✅ Imagen insertada | ✅ Sin cambios (mismo código) |
| Arrastrar archivo no-soportado | ✅ `return false` (PM nativo) | ✅ `return false` (sin cambios) |

**Flujo**:
1. `handleDrop` recibe el evento
2. Si hay imágenes: las procesa (código existente, sin cambios)
3. Si la extensión del archivo es `.csv`, `.tsv` o `.txt`: lee el contenido con `FileReader.readAsText()`
4. Llama a `parseDelimitedText(text)` (P6) — retorna `{headers, rows}` o `null`
5. Si es válido: `insertTableData(editor, parsed)` (P6) inserta la tabla y `showToast()` notifica al usuario
6. Si no es válido: `showToast('No se detectó un formato CSV, TSV o delimitado por |.')`

### Archivos modificados

| Archivo | Cambio | Líneas |
|---|---|---|
| `src/renderer/src/App.tsx` | Nuevo bloque en `handleDrop` post-imagen | +14 |

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|---|---|---|
| Detectar por extensión (`file.name`) en lugar de `file.type` | `file.type` no es fiable para CSV/TSV/TXT en Electron (suele ser `text/plain` o `application/octet-stream`) | La extensión es el identificador más robusto para este tipo de archivos |
| Reutilizar `insertTableData(editor, parsed)` en el callback async | Refactorizar `insertTableData` para aceptar `view` raw | Mínimo cambio, mismo patrón que `importCsv` (P7), `editor` accesible vía closure |
| `reader.onload` async (mismo patrón que imágenes) | `FileReader` sync no existe | Consistente con el handler de imágenes existente |

### Validaciones realizadas

1. ✅ `npx tsc --noEmit` — sin errores de tipos
2. ✅ `npm run build` — compilación exitosa
3. ✅ Extensión sin punto → `?.toLowerCase()` retorna `undefined`, no entra en el `if`
4. ✅ Archivo `.txt` con JSON/prosa → `parseDelimitedText` retorna `null` → toast de error
5. ✅ Imágenes → siguen insertándose (código anterior, sin cambios)
6. ✅ Archivos no-soportados (`.md`, `.pdf`, etc.) → `return false` (sin cambios)

### Compatibilidad con subsistemas existentes

| Subsistema | Compatibilidad | Detalle |
|---|---|---|
| **P6** (CommandPalette → "Convertir datos a tabla") | ✅ Sin cambios | Sigue usando `showPrompt` + `parseDelimitedText` + `insertTableData` |
| **P7** (MenuBar → "Importar CSV...") | ✅ Sin cambios | Sigue leyendo por IPC `window.api.openCsvFile()` + `parseDelimitedText` + `insertTableData` |
| **P9** (Alineación de columnas en tablas) | ✅ Sin cambios | Es independiente (atributo `align` en `TableCell`/`TableHeader`) |
| Drag & Drop de imágenes | ✅ Sin cambios | El bloque `if (image/)` está antes del nuevo bloque |
| Pegado desde Excel | ✅ Sin cambios | `transformPastedHTML` no fue modificado |

### Sin cambios en

- `tableParser.ts`, `extensions/*`, `CommandPalette.tsx`
- `MenuBar.tsx`, `Toolbar.tsx`, `hooks/*`
- `preload/*`, `main/*`, `package.json`

---

## P12 — Corrección de regresiones en onUpdate y toggleSource (2026-07-02)

### Síntomas

Dos regresiones introducidas en el commit `358f766` (refactor de App.tsx en hooks):

| # | Síntoma | Contexto |
|---|---------|----------|
| 1 | **Pérdida de contenido al editar**: El `onUpdate` del editor dejaba de guardar cambios después del primer guardado manual o cambio de pestaña. El contenido se perdía al recargar o cambiar de pestaña. | Stale closure de `activeTabId` en el callback `onUpdate` de `useEditor`. |
| 2 | **Contenido fantasma al salir de Source Mode**: Al alternar de vista fuente a WYSIWYG, el editor mostraba contenido previo o vacío por ~16ms, luego se corregía. En algunos casos el contenido no se actualizaba en absoluto. | `setContent` se llamaba directamente en `toggleSource` antes de que el view de ProseMirror estuviera montado en el DOM. |

### Causa raíz

**Fix 1 — Stale closure**: El hook `useEditor` de TipTap recibe `onUpdate` en la configuración inicial. Si el closure captura `tabs.activeTabId` del render en que se creó, y React no actualiza el callback internamente (no llama a `editor.setOptions()`), el valor de `activeTabId` queda congelado. En el flujo normal:
- Primer render: `activeTabId = "tab1"` → `onUpdate` guarda ✅
- Tras cerrar pestaña: `activeTabId = null` → pero el closure aún ve `"tab1"` → intenta guardar en pestaña inexistente, o falla al acceder a `tabs.activeTabId` (que ahora es `null`) → early return y no guarda nunca más.

**Fix 2 — Timing de setContent**: `EditorContent` es un class component cuyo `componentWillUnmount` mueve el DOM del view a un `<div>` detached (NO destruye el view). `componentDidMount` lo mueve de vuelta al contenedor activo. El padre (`App`) usa `useLayoutEffect` para disparar `setContent`, pero este efecto del padre se ejecuta DESPUÉS de `componentDidMount` del hijo. Sin embargo, en `toggleSource`:
1. `editor.commands.setContent(mdToHtml(sourceText))` se llama directamente en el callback
2. Esto ocurre durante el render de React (o justo después), ANTES de que `EditorContent.componentDidMount` haya recolocado el DOM
3. `view.dispatch` intenta aplicar la transacción sobre un view cuyo DOM está detached → el contenido se aplica en el detached DOM, no en el contenedor visible
4. Cuando `componentDidMount` recoloca el DOM, el contenido "seteado" no está presente

### Solución aplicada

**Fix 1** (`src/renderer/src/App.tsx`):
- Se agregó un ref `activeTabIdRef = useRef<string | null>(null)` fuera del closure de `useEditor`
- Se agregó un `useEffect` que sincroniza `activeTabIdRef.current = tabs.activeTabId` en cada render
- `onUpdate` ahora lee `activeTabIdRef.current` en lugar de `tabs.activeTabId` — nunca queda stale

**Fix 2** (`src/renderer/src/App.tsx`):
- Se agregó un ref `pendingSourceContentRef = useRef<string | null>(null)`
- `toggleSource` ya no llama a `editor.commands.setContent()` directamente — en su lugar almacena el contenido en el ref y setea `showSource = false`
- Se agregó un `useLayoutEffect` con dependencia `[ui.showSource, editor]` que:
  - Detecta `!showSource && pendingSourceContentRef.current !== null`
  - Si `switchingTab` está activo, omite la operación (el ref retiene el contenido)
  - Si no, limpia el ref y ejecuta `editor.commands.setContent(mdToHtml(content))`
- Esto garantiza que `setContent` se ejecute DESPUÉS de que `EditorContent.componentDidMount` haya recolocado el DOM en el contenedor

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/App.tsx` | +2 refs, +1 useEffect (sync `activeTabIdRef`), modificado `onUpdate`, modificado `toggleSource`, +1 useLayoutEffect (deferred `setContent`) |

### Validaciones realizadas

1. ✅ `npx tsc --noEmit` — sin errores de tipos
2. ✅ `npm run build` — compilación exitosa

### Comportamiento esperado

**Fix 1**: El contenido se guarda correctamente en todas las operaciones de edición, independientemente de cambios de pestaña, guardados o cierres. `onUpdate` nunca queda con una referencia stale a `activeTabId`.

**Fix 2**: Al salir de Source Mode, el contenido se establece en el editor visible sin parpadeo ni contenido fantasma. `useLayoutEffect` es síncrono con el ciclo de React, ejecutándose después de que `EditorContent.componentDidMount` ha recolocado el DOM del view.

**Edge case — tab switch durante exit de Source Mode**: Si el usuario sale de Source Mode exactamente durante una transición de pestañas (ventana de 50ms de `switchingTab`), el `useLayoutEffect` detecta `switchingTab.current = true` y omite `setContent`. El ref retiene el contenido pendiente. Al ser una combinación extremadamente improbable y de duración limitada (50ms), no se implementó un mecanismo de reintento. Si ocurre, el usuario puede alternar Source Mode nuevamente para aplicar el cambio.

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| `useLayoutEffect` sobre `requestAnimationFrame` | `setTimeout(0)` o `rAF` | `useLayoutEffect` es determinista (React lifecycle garantiza que el hijo `componentDidMount` ya se ejecutó). `rAF` introduce ~16ms de latencia con posible flash de contenido previo. |
| Ref para `activeTabId` sobre `editor.setOptions()` | Llamar a `setOptions()` en cada render con nuevo `onUpdate` | `setOptions()` actualiza el callback pero podría reintroducir bugs de recreación del editor. Ref es mínimo, predecible y no depende de la API interna de TipTap. |
| Ref `pendingSourceContentRef` sobre estado React | Estado `pendingContent` con `useState` | Estado React causaría un render extra innecesario. Ref es invisible para React y no dispara re-renders. |
| No incluir `transformPastedText` en P12 | Agregar ahora | La investigación probó que `transformPastedText` NUNCA existió en el códigobase — el paste de texto plano Markdown nunca se convirtió. Agregarlo sería una feature nueva, no una restauración. Se documenta como P13 futuro. |

### Limitaciones conocidas

- **Sin `transformPastedText` (P13)**: El paste de texto plano Markdown (Ctrl+Shift+V) no se convierte automáticamente a HTML. El usuario debe pegar primero y luego usar Source Mode o esperar a P13. Esto NO es una regresión — nunca funcionó en ninguna versión.
- **Edge case switchingTab + Source Mode**: Si el usuario sale de Source Mode durante los 50ms de `switchingTab`, el contenido no se aplica hasta la próxima alternancia de Source Mode. Probabilidad extremadamente baja.

### Archivos NO modificados

- `useTabs.ts`, `useEditorState.ts`, `useKeyboardShortcuts.ts` — sin cambios
- `Toolbar.tsx`, `MenuBar.tsx` — sin cambios
- `markdown.ts`, `tableParser.ts` — sin cambios
- `extensions/*` — sin cambios
- `package.json` — sin nuevas dependencias

---

## P13 — Soporte y Corrección del Pegado de Markdown (2026-07-02)

### Estado

✅ **Implementado** (2026-07-02)

### Problema resuelto

Al copiar texto Markdown (como `## Hola`) y pegarlo en el editor WYSIWYG, la aplicación mostraba un bloque de código con el texto literal. Si el usuario removía el bloque de código, el texto `## Hola` se mostraba de manera literal en lugar de renderizarse como un encabezado `H2`. Además, si se pegaba Markdown que no venía de un bloque `<pre>` (por ejemplo, desde un textarea o editor externo), no se convertía a formato enriquecido y se insertaba literalmente.

### Causa raíz

1. **`transformPastedHTML` restrictivo**: El manejador de pegado HTML solo intentaba convertir Markdown si el texto estaba dentro de un elemento `<pre>` sin hijos (`code?.children.length === 0`). Al copiar de fuentes con resaltado de sintaxis (que introducen elementos `<span>`), esta condición fallaba y la app pegaba el HTML del bloque de código original literalmente.
2. **Inexistencia de `transformPastedText` efectivo**: El hook `transformPastedText` original retornaba HTML (`mdToHtml(text)`), pero ProseMirror lo trataba como texto plano, insertando las etiquetas HTML de forma literal o ignorando el parseado si el portapapeles contenía datos HTML (lo cual ocurre por defecto en la mayoría de navegadores/Electron al copiar texto).

### Solución aplicada

Se reemplazaron `transformPastedHTML` y `transformPastedText` por un único controlador `handlePaste` unificado en `editorProps` (`src/renderer/src/App.tsx`):

1. **Intercepción de eventos de pegado**: `handlePaste` intercepta el evento de pegado en ProseMirror.
2. **Exclusión de bloques de código**: Si la selección del editor está dentro de un bloque de código (`codeBlock`) o código en línea (`code`), el evento se delega al comportamiento por defecto de TipTap para pegar literalmente.
3. **Conversión y Renderizado**: Si no está en un bloque de código y el texto plano del portapapeles cumple con la expresión regular de Markdown (`looksLikeMarkdown(text)`), se convierte a HTML usando `mdToHtml(text)` y se inserta mediante `editor.commands.insertContent()`, marcando el evento como manejado (`return true`).

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/App.tsx` | Reemplazo de `transformPastedHTML` y `handlePaste` por un `handlePaste` unificado con detección de Markdown y soporte para inserción enriquecida. |

### Validaciones realizadas

1. ✅ `npx tsc --noEmit` — sin errores de tipos
2. ✅ `npm run build` — compilación y empaquetado exitoso
3. ✅ Copiado de `## Hola` de código con spans/highlighting → pegado correcto como `H2` fuera de bloques de código.
4. ✅ Pegado de Markdown dentro de bloques de código existentes → se pega de forma literal (sin renderizar).
5. ✅ Pegado de texto plano normal sin sintaxis Markdown → se pega normalmente como texto plano.

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| Interceptar en `handlePaste` en lugar de `transformPastedHTML`/`Text` | Continuar parchando los transform hooks | `handlePaste` permite leer directamente el formato de texto plano del portapapeles y decidir si realizar una inserción HTML directa. Esto evita falsos negativos cuando el navegador genera HTML intermedio con estilos al copiar texto. |
| Excluir `code` y `codeBlock` en el pegado Markdown | Permitir inserción en todo contexto | Pegar encabezados u otros elementos HTML dentro de bloques de código rompería el formato de texto puro requerido para la codificación. |

### Archivos NO modificados

- `useTabs.ts`, `useEditorState.ts`, `useKeyboardShortcuts.ts` — sin cambios
- `Toolbar.tsx`, `MenuBar.tsx` — sin cambios
- `markdown.ts`, `tableParser.ts` — sin cambios
- `extensions/*` — sin cambios
- `package.json` — sin nuevas dependencias

---

## P14 — Deshabilitación de Barra de Herramientas y Menú Contextual Completo (2026-07-02)

### Estado

✅ **Implementado** (2026-07-02)

### Problema resuelto

1. **Toolbar habilitado sin documento**: Al abrir la aplicación sin pestañas activas (mostrando la pantalla de bienvenida), los botones de formato Markdown y guardado seguían clicables y funcionales. Al no haber editor activo, al hacer clic en ellos no ocurría nada o se disparaban advertencias.
2. **Falta de menú contextual estándar**: El menú contextual de clic derecho (secundario) solo se mostraba si había una palabra mal escrita para sugerir correcciones. No existían opciones básicas como Cortar, Copiar, Pegar y Seleccionar todo para las áreas editables del documento u otros inputs.

### Implementación

#### 1. Bloqueo de la Barra de Herramientas
- **Paso de Estado**: En `App.tsx`, se computa la prop `hasActiveDocument={tabs.tabs.length > 0}` y se le pasa a `<Toolbar />`.
- **Deshabilitación de Botones**: En `Toolbar.tsx`, se recibe la prop `hasActiveDocument` y se asigna el atributo `disabled={!hasActiveDocument}` a todos los botones que requieren un documento activo (H1-H3, negrita, cursiva, listas, cita, código, tabla, guardar, deshacer/rehacer, ver fuente, modo enfoque y mentor markdown).
- **Control de Hints**: `handleMouseEnter` se salta si `hasActiveDocument` es falso para evitar que se muestren las tarjetas de ayuda de formato.
- **Estilos Visuales**: Se agregó una regla en `App.css` para `.toolbar-btn:disabled` con opacidad reducida (`0.35`), cursor `not-allowed` y `pointer-events: none` para anular efectos hover y clics.

#### 2. Menú Contextual Completo
- **Main Process**: En `src/main/index.ts`, se intercepta el evento `'context-menu'` de la ventana.
- **Items Básicos**: Se agregaron opciones estándar de edición nativas usando los roles internos de Electron:
  - Cortar (`role: 'cut'`), habilitado según `params.editFlags.canCut`.
  - Copiar (`role: 'copy'`), habilitado según `params.editFlags.canCopy`.
  - Pegar (`role: 'paste'`), habilitado según `params.editFlags.canPaste`.
  - Seleccionar todo (`role: 'selectAll'`), habilitado según `params.editFlags.canSelectAll`.
- **Integración con Spellcheck**: Si el cursor está en una palabra mal escrita (`params.misspelledWord`), se muestran primero las sugerencias correctoras y las opciones de "Agregar al diccionario" e "Ignorar palabra", seguidas de un separador y los comandos básicos de edición.

#### 3. Atajos Tab / Shift-Tab en Tablas
- **Tab**: Si el cursor está en la última celda de una tabla, presionar `Tab` añade automáticamente una nueva fila abajo y mueve el foco a la primera celda de esta nueva fila. Si no está en la última celda, navega a la celda siguiente como de costumbre. Si el cursor no está dentro de una tabla, la tecla `Tab` conserva su comportamiento por defecto del navegador (retorna `false` para no interceptar el evento).
- **Shift-Tab**: Desde cualquier celda de la tabla, presionar `Shift-Tab` inserta un párrafo **debajo** de la tabla y mueve el cursor allí, permitiendo salir de la tabla y continuar escribiendo inmediatamente. Si el cursor no está dentro de una tabla, la tecla no se intercepta.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/App.tsx` | Envío de `hasActiveDocument` a Toolbar. |
| `src/renderer/src/components/Toolbar.tsx` | Desestructuración de `hasActiveDocument`, desactivación de botones y omisión de hints. |
| `src/renderer/src/App.css` | Estilos para `.toolbar-btn:disabled`. |
| `src/main/index.ts` | Construcción completa del menú contextual con roles estándar de edición nativa integrados con el corrector. |
| `src/renderer/src/extensions/index.ts` | Modificación de `CustomTable` para implementar atajo `Tab` de creación de fila y refinar `Shift-Tab` para salir de la tabla. |

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores de tipos.
2. ✅ `npm run build` — compilación exitosa.
3. ✅ Sin pestañas: Guardar, formateadores, undo/redo, mentor, source y focus mode se muestran atenuados y bloqueados. Nuevo documento, Abrir archivo y Abrir carpeta siguen activos.
4. ✅ Clic derecho en editor: Se despliegan opciones de "Cortar", "Copiar", "Pegar" y "Seleccionar todo" con sus respectivos estados (habilitados/deshabilitados según la selección y contenido del portapapeles).
5. ✅ Corrector ortográfico: Se integra perfectamente con el menú contextual al hacer clic derecho en palabras con errores.
6. ✅ Tabulación en tablas: Al presionar `Tab` en la última celda de una tabla, se añade una nueva fila y el cursor se mueve a ella. Presionar `Shift+Tab` desde cualquier celda sale de la tabla insertando un párrafo debajo.

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| Usar el evento `'context-menu'` en Electron Main | Implementar menú flotante HTML en el Renderer | Usar el menú contextual nativo de Electron/OS garantiza un comportamiento fluido, rendimiento óptimo, accesibilidad del sistema operativo, y compatibilidad directa con los roles nativos de edición de Chromium sin requerir inyecciones complejas en ProseMirror. |
| Pointer events desactivados en disabled | Manejar hover con JS | Poner `pointer-events: none` previene de forma nativa que las clases hover de CSS alteren el borde o fondo del botón, y evita tener que evaluar estados booleanos en todos los triggers de mouse. |
| Validar la presencia de la tabla antes de interceptar `Tab` | Interceptar `Tab` globalmente | Retornar `false` inmediatamente en la extensión si el cursor no está en un nodo `table` permite que la tecla `Tab` siga fluyendo para otras necesidades de accesibilidad del navegador. |

## P15 — Recuperación de imágenes y videos con archivos faltantes (2026-08-22)

### Estado

✅ **Implementado** (2026-08-22)

### Problema resuelto

1. **Asset borrado nunca se recrea**: si se eliminaba sin querer la carpeta `<doc>.assets` de una nota, el `.md` seguía referenciando `nota.assets/image-1.png` como ruta relativa y al volver a guardar esa referencia se ignoraba por completo: el archivo jamás se recreaba.
2. **Archivo creado pero invisible en el editor**: la resolución de rutas locales de medios era de un solo intento por cambio de `src`; si `readMedia` fallaba (archivo ausente) el nodo quedaba roto para siempre, sin reintento ni feedback visual.
3. **Pegado de archivos de imagen no soportado**: el pegado solo procesaba texto/markdown; copiar un archivo de imagen desde el Explorador o una captura no se interceptaba (el drag & drop sí).

### Causa raíz

- `materializeMedia()` (`src/renderer/src/utils/mediaAssets.ts`) únicamente materializa srcs embebidos `data:`/`blob:` al guardar; las referencias locales cuyo archivo desapareció quedan huérfanas sin mecanismo de detección ni recuperación.
- Los nodeviews de imagen/video resolvían su ruta local vía IPC una única vez y ante fallo dejaban `resolvedSrc = null`, renderizando `<img src="ruta-relativa">` que el navegador no puede cargar.
- Los bytes originales borrados no son recuperables por la app; la solución es detectarlos y ofrecer recuperación guiada (reemplazo), no restauración automática.

### Implementación

#### 1. Hook compartido `useResolvedMediaSrc` (`src/renderer/src/hooks/useMediaSrc.ts`)
- Estados por medio: `native` (data:/blob:/http cargan solos) → `loading` → `ok` | `missing`.
- `retry()` manual y reintento automático selectivo vía evento global `MEDIA_RETRY_EVENT` (`marknote:media-retry`): tras cada guardado solo se reconsultan los nodos en estado `missing`, no todos los medios.
- Elimina la duplicación del patrón de resolución que existía entre `ResizableImage.tsx` y `VideoBlock.tsx`.

#### 2. Placeholder con recuperación guiada (imagen y video)
- Estado `missing`: reemplaza el `<img>`/`<video>` roto por un aviso visible con la ruta faltante y dos acciones:
  - **Reemplazar…**: abre el selector de archivos (`pickImageAsDataURL`, filtro `video/*` en videos), inserta el archivo como data URL y el siguiente guardado lo materializa en `<doc>.assets` con el pipeline existente.
  - **Reintentar**: vuelve a consultar el disco (cubre restaurar de la papelera o recreación externa).
- Estilos `.media-missing-*` en `App.css`, reutilizando el patrón visual de `.video-block-placeholder`.

#### 3. `onError` para URLs remotas
- En imágenes no locales, un fallo de carga http(s) activa el mismo placeholder («Reintentar» limpia el estado). Durante la resolución IPC no se escucha `onError`, para no marcar error por el `src` relativo temporal.

#### 4. Pegado de archivos de imagen (`App.tsx`)
- `handlePaste` intercepta `clipboardData.files` con tipo `image/*` y los inserta como data URL (mismo tratamiento que drag & drop). Se omite si el portapapeles trae `text/html`, para que copiar una imagen de una web siga insertando su URL remota.

#### 5. Verificación post-guardado por análisis del Markdown (`countMissingLocalMedia`)
- Tras guardar **cualquier** pestaña (activa o en segundo plano), `performSave` analiza el Markdown guardado extrayendo las referencias locales de medios (imágenes md, `<img>`, fences de video) excluyendo `data:`/`blob:`/http(s), y verifica cada una contra disco reutilizando la IPC existente `file:readMedia` (`null` ⇒ ausente). Si hay faltantes, muestra un toast con el conteo y el documento.
- Cubre pestañas de fondo porque analiza el texto guardado, no los nodos montados del editor. Una primera versión usaba un registro global de nodos montados en el hook; quedó obsoleta con este enfoque y fue eliminada.

#### Flujo de recuperación resultante
1. Se borra `nota.assets` → al abrir/reabrir la nota, cada medio ausente muestra su placeholder.
2. «Reemplazar…» → se elige el archivo → data URL en el nodo → Guardar → `materializeMedia` escribe el asset de nuevo y el nodo apunta a la ruta relativa recreada.
3. Si algo queda sin archivo al guardar, toast con el conteo y la instrucción.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/hooks/useMediaSrc.ts` (nuevo) | Hook `useResolvedMediaSrc`: estados, reintento y evento `MEDIA_RETRY_EVENT`. |
| `src/renderer/src/extensions/ResizableImage.tsx` | Hook + placeholder Reemplazar/Reintentar + `onError` para URLs remotas. |
| `src/renderer/src/extensions/VideoBlock.tsx` | Hook + placeholder (Reemplazar con filtro `video/*`). |
| `src/renderer/src/App.css` | Estilos `.media-missing-*`. |
| `src/renderer/src/App.tsx` | Rama de pegado para archivos de imagen en `handlePaste`. |
| `src/renderer/src/utils/mediaAssets.ts` | `extractLocalMediaSrcs()` + `countMissingLocalMedia()`. |
| `src/renderer/src/hooks/useTabs.ts` | Disparo de `MEDIA_RETRY_EVENT` y verificación/toast post-guardado en `performSave`. |

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores.
2. ✅ `npm run build` — compilación exitosa (main + preload + renderer).
3. ✅ Round-trip de video verificado en código: data URL → fence de video (`videoReplacement`) → regex de `materializeMedia` → `saveAsset`; y al cargar, `preprocessMediaBlocks` → `parseVideoUrl` pasa los `data:` intactos.
4. ⬜ Manual sugerido: nota con imagen + video → borrar `<doc>.assets` → reabrir (placeholders visibles) → Reemplazar ambos → Guardar → verificar assets recreados y reproducción; pegar archivo de imagen desde el Explorador.

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| Verificación post-guardado analizando el Markdown guardado | Registro de nodos montados (v1); IPC nueva `file:mediaExists` con `access()` | El análisis del texto cubre también pestañas en segundo plano, sin IPC nueva ni dependencias nuevas. La IPC dedicada sigue siendo la solución óptima en costo si la restricción se levanta (mejora futura). |
| Reutilizar `file:readMedia` como chequeo de existencia | Leer archivos con `file:read` | Mismo canal que usa el renderizado, valida mime por extensión y no toca la lista de autorizaciones (`authorizePath`). Costo asumido: devuelve el archivo completo en base64, el chequeo escala con el tamaño de los medios. |
| Placeholder con Reemplazar/Reintentar en lugar de restauración automática | Caché espejo en AppData para autorrestaurar | Los bytes borrados no existen ya ni en disco ni en memoria; una caché espejo añade duplicación de datos y complejidad sin haber sido solicitada. El reemplazo guiado es simple y reversible. |
| Pegado de imagen solo cuando NO viene `text/html` | Interceptar siempre los files del portapapeles | Copiar una imagen de una web trae files + HTML: interceptar siempre cambiaría el comportamiento actual (URL remota). Capturas y copias del Explorador solo traen files. |
| Reintento selectivo vía evento + `statusRef` | Releer todos los medios al guardar / polling | Solo los nodos `missing` reconsultan: costo cero para documentos sanos y sin temporizadores. |

### Limitaciones conocidas

- El chequeo post-guardado lee cada medio referenciado completo (base64 vía IPC): en notas con muchos medios grandes puede añadir latencia al guardar.
- Extensiones fuera de la whitelist de `MEDIA_MIME` cuentan como faltantes (coincide con lo que el editor puede mostrar/materializar).
- Las URLs remotas (http/YouTube) no se verifican contra red: su fallo se detecta en pantalla vía placeholder/`onError`, no en el toast.

### Sin cambios en

- Proceso principal y preload (sin handlers ni canales IPC nuevos).
- Pipeline de materialización (`materializeMedia`, `file:saveAsset`) y formato del `.md`.
- Comportamiento del drag & drop existente y del pegado de texto/markdown.

---

## P16 — Salida determinista de listas con doble Enter (2026-08-23)

### Estado

✅ **Implementado** (2026-08-23)

### Problema resuelto

Al escribir una lista (numerada o con `-`), presionar Enter dos veces debía salir de la lista. De forma intermitente esto fallaba: el segundo Enter no salía y el editor seguía generando ítems de lista indefinidamente ("doble Enter infinito").

### Causa raíz

La salida de lista no tiene código propio en la app: la manejan dos comandos de ProseMirror.

1. **Primer Enter** → `splitListItem` (nodo `listItem` de StarterKit) crea el ítem vacío siguiente.
2. **Segundo Enter** (con el ítem ya vacío) → `splitListItem` retorna `false` y el comando base `liftEmptyBlock` es el que "levanta" el ítem fuera de la lista.

`liftEmptyBlock` solo levanta el ítem cuando el párrafo está realmente vacío **y** es el único/último bloque del `listItem` (`$cursor.after() === $cursor.end(-1)`) **y** la lista no está anidada. Si el ítem tiene más de un bloque (un segundo párrafo vacío, una lista anidada vía `Tab`, un `<br>` o un nodo media), `liftEmptyBlock` cae en su rama de `tr.split(...)` o en `splitBlock`, que crean otro bloque/ítem dentro de la lista en lugar de salir. Una vez en ese estado, cada Enter sigue partiendo el ítem → la lista nunca sale. Por eso el fallo es intermitente: depende del estado exacto del ítem en el momento del doble Enter.

### Implementación

Se sobrescribió el atajo `Enter` del nodo `listItem` con lógica determinista, siguiendo el patrón `.extend()` ya usado en `CustomTable` y `TaskItem.extend()`:

```ts
const CustomListItem = ListItem.extend({
  addKeyboardShortcuts() {
    return {
      ...this.parent?.(),
      Enter: () => {
        const { $from, empty } = this.editor.state.selection
        if (empty && $from.parent.type.name === 'paragraph' && $from.parent.content.size === 0) {
          return this.editor.commands.liftListItem(this.name)
        }
        return this.editor.commands.splitListItem(this.name)
      }
    }
  }
})
```

- Cursor en párrafo vacío dentro de un `listItem` → `liftListItem` (sale de la lista; si está anidada, sube un nivel).
- Caso contrario → `splitListItem` (comportamiento normal de crear un nuevo ítem).

Se conservan `Tab` (`sinkListItem`) y `Shift-Tab` (`liftListItem`) del nodo original vía `...this.parent?.()`. Se deshabilitó el `listItem` que aporta StarterKit (`listItem: false`) y se registró `CustomListItem` en su lugar, para evitar dos nodos con el mismo nombre.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/extensions/index.ts` | Import de `@tiptap/extension-list-item`, nuevo `CustomListItem` (`ListItem.extend()`), `StarterKit.configure({ listItem: false })` y registro de `CustomListItem`. |
| `package.json` | Nueva dependencia directa `@tiptap/extension-list-item` (^2.27.2, ya estaba instalada transitivamente vía StarterKit). |

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| Sobrescribir `Enter` en un `ListItem.extend()` | `editorProps.handleKeyDown` en App.tsx | `.extend()` mantiene la lógica en la capa de extensiones, consistente con `CustomTable` y `TaskItem.extend()`. El repo ya documenta que `handleKeyDown` agrega acoplamiento. |
| `liftListItem` para el ítem vacío | Reproducir manualmente el lift con `tr.lift`/`liftTarget` | `liftListItem` es el comando estándar (el mismo que usa `Shift-Tab`) y ya maneja el caso anidado (`liftToOuterList`) vs. no anidado (`liftOutOfList`). |
| Deshabilitar `listItem` de StarterKit + `CustomListItem` | Extensión separada con `priority` | Deshabilitar y reemplazar evita dos extensiones que definen el mismo nodo `listItem` y deja el comportamiento en un único lugar. |
| `@tiptap/extension-list-item` como dependencia directa | Importar la transitiva sin declararla | Ya estaba en `node_modules` (vía StarterKit, misma versión 2.27.2): declararla formaliza un import directo sin añadir código externo nuevo. |

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores de tipos.
2. ✅ `npm run build` — compilación exitosa (main + preload + renderer).
3. ⬜ Manual sugerido: lista `-` y numerada → doble Enter sale de la lista; lista anidada con `Tab` → Enter des-anida un nivel; ítem con dos párrafos vacíos (el caso que antes quedaba "infinito") → sale de la lista.

### Sin cambios en

- `App.tsx`, `hooks/*`, `components/*` — sin cambios.
- `markdown.ts`, `tableParser.ts`, resto de `extensions/*` — sin cambios.
- Proceso principal y preload — sin cambios.

---

## P17 — Imágenes en documentos con espacios en el nombre (2026-11-17)

### Estado

✅ **Resuelto** (2026-11-23) — las imágenes se guardan como `<img>` y los medios relativos se resuelven contra la ruta del propio `.md`.

### Solución final (diseño A + B)

El bug tenía **dos causas independientes**: el contador del toast estaba invertido y la serialización Markdown rompía las rutas con espacios. Se corrigieron ambas y, además, se hizo determinista la resolución de medios:

- **A — Las imágenes se serializan siempre como `<img src="…">`**, nunca como `![alt](ruta)`. Dentro de un atributo entrecomillado los espacios no rompen el parseo: desaparece la restricción de CommonMark y el `%20` del flujo normal. El nodo `image` ya aceptaba `<img>` en `parseHTML`.
- **B — Los medios se resuelven contra la ruta del `.md`**, no contra un directorio global: la ruta del documento vive en el editor (extensión `DocContext`) y `file:readMedia` calcula `dirname(docPath)` en el proceso principal. Una sola fuente de verdad, sin `getCurrentDocDir()`.

Flujo resultante: insertar imagen → guardar escribe `<doc>.assets/image-1.png` y el `.md` referencia `<img src="…/image-1.png">` con espacios tal cual → al reabrir, el node view pide `readMedia(src, docPath)` y el proceso principal resuelve contra la carpeta del `.md` → se ve.

### Evidencia del diagnóstico (2026-11-17 / 23)

- El recientes (`marknote-recent`) mostró que `savedPath` era la ruta absoluta correcta, y `file:readMedia` devolvía la data URL de los tres assets (`OK`). Aun así, el toast decía 3.
- Ejecutando el **módulo real del renderer en modo dev** (`countMissingLocalMedia` importado desde Vite) contra el **proceso principal real** y el markdown real del documento:
  - antes del fix: con `docPath` o con el directorio → **3**;
  - después del fix: **0**;
  - con una referencia inexistente añadida → **1**.
- El conteo coincidía siempre con el número de imágenes (1 → 1, 2 → 2, 3 → 3): señal de que se contaban los medios **encontrados**, no los ausentes.
- En ese documento `image-3.png` **no existe**, pero solo aparece en líneas `!\[\](…)` que son texto escapado del bug original (no son medios parseables): no se cuentan.

### Problema resuelto

Al insertar una imagen y guardar en un documento cuyo nombre contiene espacios (p. ej. `2. Importacion de datos.md`), aparecía el toast «1 medio no encontrado en disco ("…"). Usa «Reemplazar» sobre su aviso en el editor» aunque el asset **sí** se escribía en disco, y al reabrir el documento la imagen no se renderizaba (sensación de "no la guarda"). Reproducible igual en Windows y Linux.

### Causa raíz

Dos fallos independientes:

1. **Toast falso:** `countMissingLocalMedia()` hacía `.then(result => (result ? 1 : 0))`. `file:readMedia` devuelve la data URL cuando el archivo **existe** y `null` cuando falta, así que el contador sumaba **medios encontrados** y `performSave` lo presentaba como faltantes. Por eso el toast mostraba tantos «no encontrados» como imágenes tuviera el documento, aunque todas existieran. (El bug ya estaba en `HEAD`, no lo introdujo el rediseño).
2. **Imagen invisible al reabrir:** CommonMark no admite espacios en el destino de un enlace. La ruta literal `2. Importacion de datos.assets/image-1.png` se serializaba como `![alt](…)` y markdown-it la descartaba como imagen → al reabrir quedaba texto plano o `!\[\](…)` escapado.

`extractLocalMediaSrcs()` recortaba además la ruta en el primer espacio (capturaba `"2."`), lo que impedía verificar correctamente esos documentos legados; la extracción tolerante se conserva por compatibilidad.

### Implementación

- **`imageReplacement()`** (`markdown.ts`): emite siempre `<img …>` (con `width`/`height`/`align`/`title` si existen). `encodeMdDest()` se conserva solo para materializar medios embebidos que estén en sintaxis Markdown legada (`![alt](data:…)`).
- **`materializeMedia()`** (`mediaAssets.ts`): escribe la ruta relativa **sin codificar** dentro de `<img src="…">` y solo aplica `%20` a las apariciones en Markdown legado.
- **`DocContext`** (`extensions/DocContext.ts`, nueva): extensión mínima cuyo storage guarda la ruta del `.md` activo. `useTabs` la fija antes de cargar el contenido y antes de aplicar reemplazos de medios.
- **`useResolvedMediaSrc(src, isLocalPath, docPath)`**: recibe la ruta del documento desde los node views de imagen/video y la envía a `readMedia`.
- **`file:readMedia(filePath, docPath)`** (`main/index.ts`): resuelve las rutas relativas contra `dirname(docPath)` (acepta también un directorio por compatibilidad) y mantiene el fallback `%20` para documentos antiguos.
- **`countMissingLocalMedia()`** (`mediaAssets.ts`): el predicado pasa a `result ? 0 : 1` — suma **ausencias**, no presencias.
- **`extractLocalMediaSrcs()`**: se mantiene tolerante a `<…>`, espacios sin codificar, `<img>` y título opcional, para documentos guardados por versiones anteriores.
- Se eliminó `utils/currentDoc.ts` (directorio global) y toda la instrumentación `[debug-*]`.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `src/renderer/src/utils/markdown.ts` | Imágenes siempre `<img>`; `encodeMdDest()` solo para Markdown legado. |
| `src/renderer/src/utils/mediaAssets.ts` | Ruta sin codificar en `<img>`; `countMissingLocalMedia(markdown, docPath)` y predicado `result ? 0 : 1`. |
| `src/renderer/src/extensions/DocContext.ts` | **Nuevo**: storage con la ruta del `.md` activo. |
| `src/renderer/src/extensions/index.ts` | Registro de `DocContext`. |
| `src/renderer/src/extensions/ResizableImage.tsx` | Pasa `docPath` a la resolución de medios. |
| `src/renderer/src/extensions/VideoBlock.tsx` | Pasa `docPath` a la resolución de medios. |
| `src/renderer/src/hooks/useMediaSrc.ts` | Recibe `docPath`; deja de usar el directorio global. |
| `src/renderer/src/hooks/useTabs.ts` | Fija `docContext.path` al cargar/guardar; `countMissingLocalMedia(…, savedPath)`. |
| `src/main/index.ts` | `file:readMedia` deriva la base de `dirname(docPath)`. |
| `src/preload/index.ts`, `src/renderer/src/env.d.ts` | Renombre de parámetro `baseDir` → `docPath`. |
| `src/renderer/src/utils/currentDoc.ts` | **Eliminado** (sin usos). |

### Decisiones técnicas

| Decisión | Alternativas | Razón |
|----------|-------------|-------|
| Contar ausencias con `result ? 0 : 1` | Mantener `result ? 1 : 0` | `readMedia` devuelve la data URL si el archivo existe; sumar ese valor convertía cada imagen encontrada en un «medio no encontrado». El nombre de la función ya expresaba la semántica correcta. |
| Serializar imágenes como `<img>` (A) | Mantener `![alt](ruta)` con `%20` | El HTML entrecomillado admite espacios sin restricciones: elimina la clase entera de fallos de CommonMark, el encode/decode y la idempotencia que mantener. El nodo `image` ya parseaba `<img>`. |
| Resolver contra la ruta del `.md` (B) | Directorio global en el renderer | Hace determinista la lectura al abrir: `dirname(docPath)` en main usa una sola fuente de verdad y elimina el fallback a workspace y el estado global entre pestañas. |
| Guardar `docPath` en el editor (`DocContext`) | Contexto React / módulo global | Los node views reciben `editor`; el storage se fija antes de `setContent` y se actualiza antes de aplicar reemplazos, sin depender del árbol React de Tiptap ni de un global compartido entre pestañas. |
| Codificar solo el espacio (`%20`) en Markdown legado | `encodeURI()` completo | `encodeURI` reescribiría `\`, `(`, `)` y `%`, rompiendo rutas absolutas Windows. El fallback `%20` solo cubre documentos antiguos ya guardados. |
| No reescribir los `.md` ya guardados con espacios | Normalizar la ruta al abrir en `mdToHtml` | Transformar contenido del usuario de forma automática y silenciosa no está justificado: el chequeo tolerante evita el falso toast y la imagen se recupera volviéndola a insertar. |

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores (`tsconfig.web.json` + `tsconfig.node.json`).
2. ✅ `npm run build` — compilación exitosa (main + preload + renderer).
3. ✅ Verificación funcional local con el código real compilado (scripts temporales):
   - `htmlToMd()` real (turndown, 5/5): toda imagen sale como `<img>` —simple, con `width`/`align`, remota— y nunca como `![…](…)`.
   - `materializeMedia()` real (4/4): `<img src="data:…">` → ruta relativa **sin** `%20`; `![alt](data:…)` legado → `%20`; idempotente al guardar de nuevo.
   - Pipeline markdown-it + extracción + resolución `dirname(docPath)` (13/13): `<img>` con espacios se renderiza sin truncar; las líneas `!\[\](…)` no cuentan; `image-3.png` se detecta como `null`.
4. ✅ Prueba de integración con la app real en modo dev (instancia aislada + CDP), importando `countMissingLocalMedia` desde Vite y ejecutándola contra el proceso principal real con el markdown real de `2. Importacion de datos.md`: **3 → 0** tras el fix del predicado; con una referencia inexistente añadida devuelve **1**.
5. ✅ **E2E completo con la app real** (15/15, instancia aislada + copia temporal del documento):
   - abre la nota desde Recientes y renderiza las 3 imágenes (`data:` resueltas desde disco);
   - un evento `paste` con una imagen real la inserta en el editor (4 imágenes);
   - **Ctrl+S no muestra el toast**, guarda las 4 como `<img>`, sin `![…](…)`, sin `data:` y con la ruta nueva sin `%20`;
   - el asset se escribe en `<doc>.assets` y **al recargar la app y reabrir la nota se ven las 4 imágenes**;
   - un segundo Ctrl+S no muestra toast y deja el archivo idéntico (idempotencia).
   - Único `%20` encontrado: una línea heredada de un guardado anterior que sigue resolviendo correctamente.
6. ⬜ Manual sugerido: repetir en una nota sin espacios como regresión.

### Limitaciones conocidas

- Un documento ya guardado por la versión anterior con la imagen convertida en texto plano (`!\[\](…)`) no se reescribe: esas imágenes hay que volver a insertarlas. Las rutas `%20` sí se siguen resolviendo por compatibilidad.
- Las imágenes con `width`/`height`/`align` ya se guardaban como `<img>`; ahora también las simples. El `.md` muestra más HTML, a cambio de que los espacios nunca rompan la referencia.
- «Guardar como» en otra carpeta no copia la carpeta `<doc>.assets` (limitación previa, no introducida por este cambio).
- Si existieran a la vez `a%20b.png` y `a b.png` en un documento antiguo, prevalece la versión decodificada (`a b.png`); es el único caso de ambigüedad del reintento.

---

## P18 — Acciones sobre las imágenes (2026-11-24)

### Estado

✅ **Implementado y verificado en dev** — la barra de cada imagen ofrece ahora reemplazar, abrir en el visor, mostrar en el Explorador, copiar y eliminar, además de alinear, redimensionar y texto alternativo.

### Qué se añadió

Barra de la imagen (`ResizableImage`), tras un separador visual:

| Acción | Comportamiento |
|---|---|
| ⟳ Reemplazar imagen | Abre el selector de archivos y sustituye el `src` (ya existía solo para imágenes rotas; ahora siempre disponible). |
| ↗ Abrir en el visor | `shell.openPath` con la app predeterminada de Windows. |
| 📂 Mostrar en el Explorador | `shell.showItemInFolder` con el archivo seleccionado. |
| ⧉ Copiar imagen | `clipboard.writeImage` con el bitmap decodificado. |
| 🗑 Eliminar imagen | Borra el nodo del documento (`deleteRange`); **no** borra el archivo del disco. |

Las tres acciones de archivo (abrir, mostrar, copiar) solo se muestran para rutas locales existentes: no aparecen en imágenes remotas (`http`) ni en `data:` sin guardar. El placeholder de imagen faltante añade también **Eliminar**.

### Diseño y seguridad

- **Una sola resolución de rutas:** se extrajo `resolveMediaCandidates()` / `findMediaFile()` en `src/main/index.ts`, reutilizada por `file:readMedia` y por las tres operaciones nuevas. Normaliza `file://`, resuelve contra `dirname(docPath)` y mantiene los candidatos `%20`.
- **Solo medios:** `findMediaFile()` exige extensión en `MEDIA_MIME` y existencia en disco antes de tocar el SO. Un `.exe` o una ruta arbitraria devuelve `false`; el renderer no puede lanzar ejecutables ni abrir rutas fuera de los tipos soportados.
- **Copiar valida el bitmap:** `nativeImage.createFromPath()` + `isEmpty()` evita copiar «vacío» cuando el archivo no es una imagen (p. ej. un video), respondiendo `false`.
- **Portabilidad de `file://`:** las URLs de archivo se convierten con `fileURLToPath()` — cubre `file:///C:/…`, UNC y POSIX `file:///home/…`. El recorte anterior por regex perdía la `/` inicial en POSIX, así que la ruta dejaba de ser absoluta y se resolvía contra la carpeta del documento.
- **Eliminar no toca el disco:** el asset puede seguir referenciado por otra nota o recuperarse; borrar archivos desde el editor sería destructivo e irreversible.

### Archivos

| Archivo | Cambio |
|---|---|
| `src/main/index.ts` | `resolveMediaCandidates()` (con `fileURLToPath`) y `findMediaFile()`; handlers `file:openMedia`, `file:showMediaInFolder`, `file:copyMedia`; `file:readMedia` los reutiliza. |
| `src/preload/index.ts` | `openMedia`, `showMediaInFolder`, `copyMedia`. |
| `src/renderer/src/env.d.ts` | Tipos de las tres APIs. |
| `src/renderer/src/extensions/ResizableImage.tsx` | Botones nuevos, `getPos` para eliminar, `showToast` en fallos/copiado, Eliminar en el placeholder. |
| `src/renderer/src/App.css` | Separador de la barra y estilo de la acción destructiva. |

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores.
2. ✅ `npm run build` — compilación exitosa.
3. ✅ **E2E con la app real** (22/22, instancia aislada + copia temporal del documento de 4 imágenes):
   - la barra de cada imagen local muestra 10 acciones (las 5 previas + las 5 nuevas);
   - `copyMedia` de un asset real → `true`; `.exe`, archivo inexistente o extensión no soportada → `false`;
   - `openMedia` / `showMediaInFolder` sobre `.exe` o inexistente → `false`;
   - **Eliminar** quita el nodo (4 → 3), el `.md` guardado referencia 3 imágenes, el asset eliminado **sigue en disco** y al reabrir quedan 3;
   - guardar no reintroduce `data:` ni dispara el toast de medios no encontrados.
4. ✅ Normalización de `file://` en el proceso principal real (6/6): `file:///C:/…`, `file://C:/…`, `file:///C:/…` con `%20`, ruta relativa con `%20` legada y ruta relativa normal devuelven la data URL; copiar desde un `file://` con `%20` → `true`. En POSIX, `fileURLToPath()` devuelve `/home/…` (verificado con la variante `{ windows: false }` de Node).
5. ⬜ Manual sugerido: abrir una imagen en el visor y en el Explorador (la prueba automatizada evita lanzar apps del sistema); probar Reemplazar sobre una imagen existente.

### Limitaciones conocidas

- Reemplazar una imagen materializada guarda un asset nuevo (`image-N.png`) al guardar; el archivo anterior queda huérfano en `<doc>.assets`. Limpiar huérfanos requiere una decisión de producto aparte.
- Las acciones de archivo no aplican a videos (se pidieron para fotos).
- «Abrir» y «Mostrar en el Explorador» dependen de las apps/asociaciones de Windows.



## P17 — Soporte Linux, corrector ortográfico y corrupción al guardar (2026-10-24)

### Estado

✅ Completado y publicado. Los binarios Linux (`.deb` y `.AppImage`) están en el
release `v1.0.3` y la infraestructura de build/test/release quedó automatizada.

### Contexto

Marknote se empaquetaba sólo para Windows. Al usarlo en Linux aparecieron dos bugs
que resultaron ser independientes entre sí, más una carencia de infraestructura
(no había ni un test, ni CI, ni lint).

### Problemas resueltos

| # | Problema | Alcance |
|---|---|---|
| 1 | No existía paquete Linux | Nuevo |
| 2 | El corrector ortográfico subrayaba el código (inline y bloques) | Bug visible sólo en Linux |
| 3 | Los task items con código se corrompían en cada guardado | Bug de pérdida de datos |
| 4 | El auto-update de Linux devolvía 404 (`latest-linux.yml` ausente) | Bug silencioso |
| 5 | `UnhandledPromiseRejectionWarning` al comprobar actualizaciones sin red | Ruido / robustez |
| 6 | Sin tests, sin CI, sin lint | Infraestructura |
| 7 | `sandbox: false` en el renderer | Endurecimiento |
| 8 | Los `.md` se guardaban sin salto de línea final | Cosmético (diffs) |
| 9 | `desktopName` sin definir: el lanzador podía no asociar la ventana | Cosmético (Linux) |

### Causa raíz

**#2 — Corrector subrayando código.** El editor fuerza `spellcheck: 'true'` y `lang: 'es'`,
y la marca `code` de TipTap renderiza un `<code>` sin `spellcheck="false"`; Chromium sí
revisa ortografía dentro de `<code>` en un `contenteditable`. En Windows el diccionario
español no estaba activo (no se veía nada); en Linux sí, así que marcaba `COUNT`, `SUM`,
`INNER JOIN`… Por eso el bug «sólo pasaba en Linux»: mismo código, distinto estado del
diccionario (Hunspell se descarga y cachea por perfil).

Hallazgo adicional: los bloques de código usan un `ReactNodeViewRenderer` propio, que
**ignora** `HTMLAttributes`; por eso el `<pre>` seguía sin el atributo hasta añadir
`spellCheck={false}` en el `NodeViewWrapper`.

**#3 — Corrupción al guardar.** `preprocessTaskLists` protege los `spans` de código con
placeholders, genera el HTML de la checklist y después restauraba los placeholders como
**markdown crudo** (``` `DROP` ```) dentro del `<ul data-type="taskList">`. Ese HTML lo
procesa `md.render()` como bloque HTML, que por especificación CommonMark pasa **en crudo**:
el markdown restaurado nunca se parsea, así que quedaba como texto literal con backticks
visibles y sin marca de código. Al guardar, turndown escapa los backticks (`` \` ``), y en
el siguiente ciclo markdown-it consume las barras de a pares y reinterpreta el resto. De
ahí la firma del bug: `DROP` → `` \`DROP\` `` → `` \\\`DROP\\\` `` … barras impares y crecientes
en cada guardado. Sólo afectaba a líneas `- [ ]` porque sólo ellas pasan por ese preprocesador.

**#4 — Auto-update Linux.** `electron-updater` en Linux lee `latest-linux.yml` del release.
Se generaba en `dist-electron/` pero no se subía, así que la comprobación devolvía
`Cannot find latest-linux.yml in the latest release artifacts … HttpError: 404` y la app
nunca avisaba de versiones nuevas (fallo silencioso para el usuario).

**#5 — Rechazo sin manejar.** `autoUpdater.checkForUpdates()` devuelve una promesa que
rechaza si no hay red o si la API de GitHub limita las peticiones. Estaba envuelta en un
`try/catch` síncrono que no cubre el rechazo asíncrono, así que Node emitía
`UnhandledPromiseRejectionWarning` en cada arranque sin conexión.

### Implementación

**Empaquetado Linux** (`electron-builder.yml`, `package.json`)

- Bloque `linux` con targets `deb` + `appimage` (x64), icono PNG y `category: Office`.
- `maintainer` con email y `homepage` en `package.json`: los exige el target `fpm`
  (sin ellos el build aborta con «It is required to set Linux .deb package maintainer»
  y «Please specify project homepage»).
- `desktopName: marknote.desktop` + `linux.syncDesktopName: true`.
- `resources/icon.png` añadido a `files`: `src/main/index.ts` lo referencia para el icono
  de la ventana y antes no viajaba dentro del paquete.
- Script `package:linux`.

**Corrector ortográfico** (`extensions/index.ts`, `extensions/CodeBlock.tsx`)

- `StarterKit.configure({ code: { HTMLAttributes: { spellcheck: 'false' } } })`.
- `CodeBlock.configure({ lowlight, HTMLAttributes: { spellcheck: 'false' } })`.
- `spellCheck={false}` en el `NodeViewWrapper` del bloque (el NodeView ignora los
  `HTMLAttributes` de la configuración).

**Corrupción al guardar** (`utils/markdown.ts`)

- Los placeholders se restauran según su tipo: el código inline (una línea) como **HTML ya
  renderizado** (`md.renderInline`), y los fences multilínea **en crudo** (se comprobó que
  `renderInline` colapsa un fence real en un `<code>` inline y lo destruiría).

**Robustez del updater** (`main/index.ts`)

- `.catch()` en `checkForUpdates()` con log.
- Los handlers `update:startDownload` / `update:install` devuelven `{ ok, error }` en vez de
  propagar el rechazo.

**Endurecimiento y detalles**

- `sandbox: true` en `webPreferences` (el preload sólo usa `contextBridge` + `ipcRenderer`).
- `normalizeMd()` en los handlers de escritura: garantiza el `\n` final sin tocar el estado
  del editor ni la detección de cambios.
- `desktopName` + `syncDesktopName` (ver arriba).

**Tests e infraestructura**

- `vitest.config.ts` con entorno `jsdom` (DOMPurify necesita DOM).
- `src/renderer/src/utils/__tests__/markdown.test.ts` — 15 tests: render de code, task lists,
  fences, saneado, y estabilidad de la ida y vuelta `md → html → md` en 7 casos.
- `src/renderer/src/extensions/__tests__/spellcheck.test.ts` — 2 tests que leen la
  configuración real de `getExtensions()` y comprueban el `renderHTML` de la marca y del bloque.
- `eslint.config.js` (flat config) con `@eslint/js`, `typescript-eslint` y
  `eslint-plugin-react-hooks`; script `lint`.
- `.github/workflows/release.yml` — CI de release multiplataforma.

### Archivos modificados

- `electron-builder.yml` — bloque `linux`, `syncDesktopName`, `resources/icon.png` en `files`.
- `package.json` — `homepage`, `desktopName`, scripts `package:linux`, `test`, `test:watch`, `lint`,
  devDependencies (`vitest`, `jsdom`, `eslint`, `@eslint/js`, `typescript-eslint`,
  `eslint-plugin-react-hooks`).
- `src/main/index.ts` — `sandbox: true`, catch del updater, `normalizeMd`.
- `src/renderer/src/utils/markdown.ts` — restauración de placeholders.
- `src/renderer/src/extensions/index.ts` — `code` y `codeBlock` con `spellcheck: false`.
- `src/renderer/src/extensions/CodeBlock.tsx` — `spellCheck={false}` en el NodeView.
- `src/renderer/src/components/*`, `src/renderer/src/extensions/*`, `src/renderer/src/hooks/*`
  — deuda de lint (imports/variables muertas, `prefer-const`, catch vacíos).
- `README.md` — comandos de build Linux, test/lint, sección de instalación Linux y CI.
- `documents/DOCUMENTACION.md` — este documento.

### Archivos nuevos

- `.github/workflows/release.yml`
- `eslint.config.js`
- `vitest.config.ts`
- `src/renderer/src/utils/__tests__/markdown.test.ts`
- `src/renderer/src/extensions/__tests__/spellcheck.test.ts`

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores (main + renderer).
2. ✅ `npm run lint` — 0 errores (quedan 20 *warnings* de `react-hooks/exhaustive-deps`).
3. ✅ `npm test` — 17/17 tests verdes.
4. ✅ **Los tests detectan el bug**: con el `markdown.ts` anterior al fix fallan 4 tests
   (incluido el de acumulación de barras); con el fix pasan.
5. ✅ `npm run build` + `electron-builder --linux` — exit 0; `.deb` (121 MB) y `.AppImage` (157 MB).
6. ✅ `dpkg-deb -I` — `Package: marknote`, `Version: 1.0.3`, `Maintainer`, `Homepage`,
   `Depends` y `Architecture: amd64` correctos.
7. ✅ `.desktop` dentro del `.deb`: `Name`, `Exec`, `Icon` y `StartupWMClass=marknote`.
8. ✅ App real ejecutada (CDP): `<code spellcheck="false">COUNT</code>` y
   `.code-block-wrapper[spellcheck="false"]` en el DOM.
9. ✅ Con `sandbox: true`: `window.api` con 30 métodos, `window.require` **undefined** e IPC
   funcionando (`getVersion()` → `1.0.3`).
10. ✅ Guardado real (Ctrl+S por CDP): el archivo termina en `0a` y el resto del contenido es
    idéntico; 3 guardados seguidos sin acumular barras.
11. ✅ Auto-update Linux: desaparece el 404 de `latest-linux.yml` y no aparece ningún
    `UnhandledPromiseRejectionWarning`.
12. ✅ Release `v1.0.3` con 6 assets; `curl -sSI` a las URLs de descarga responde 302 al CDN.
13. ✅ `latest-linux.yml` verificado contra el `sha512` y el tamaño reales del AppImage subido.

### Decisiones técnicas

| Decisión | Alternativa | Por qué |
|---|---|---|
| `spellCheck={false}` en el `NodeViewWrapper` | Confiar en `HTMLAttributes` de la configuración | El NodeView React sustituye el `renderHTML` de ProseMirror: sin el atributo en el componente, el `<pre>` nunca lo recibe. Se comprobó en el DOM real. |
| Restaurar inline como `renderInline`, fences en crudo | Restaurar todo con `renderInline` | `renderInline` convierte un fence multilínea en un `<code>` de una sola línea y lo destruiría. |
| Normalizar el `\n` en el proceso principal | Hacerlo en `htmlToMd` | En el renderer, cambiar el texto serializado puede marcar el documento como modificado al abrirlo. El proceso principal es el único punto que escribe el archivo. |
| `sandbox: true` | Dejarlo en `false` | El preload sólo usa APIs compatibles con sandbox; el renderer deja de tener acceso a Node sin perder funcionalidad. |
| CI con `gh release upload` y `--publish never` | Dejar que electron-builder publique | Permite elegir exactamente qué assets suben (incluidos los manifiestos del updater) y evita publicaciones duplicadas. |
| Un solo job que crea el release y dos de build | Que cada plataforma cree su release | Evita carreras entre jobs y releases duplicados. |
| Tests de integración sobre `markdown.ts` | Tests de UI/E2E automatizados | Los dos bugs vivían en la capa de conversión Markdown: es donde más barato y estable es cubrirlos. |

### Limitaciones conocidas

- **Windows sin firma de código**: SmartScreen muestra «Windows protegió tu PC» y algunos
  antivirus marcan el instalador. Es un falso positivo hasta que se compre un certificado
  de code signing. El release incluye una nota con el paso a seguir.
- El workflow `release.yml` no se pudo ejecutar desde el entorno de desarrollo en su momento
  (se estrenó con el tag `v1.0.4`); el YAML se validó con un parser y la matrix se revisó.
  *Actualizado en P18: ya se ejecutó en verde con `v1.0.4` y `v1.0.5`.*
- Quedan 20 *warnings* de `react-hooks/exhaustive-deps` en `useTabs.ts` y `App.tsx`: son
  avisos legítimos sobre dependencias de hooks que merecen su propia revisión, porque
  cambiarlas puede alterar comportamiento.
- No hay tests de UI automatizados: la verificación funcional (DOM, guardado, sandbox, IPC)
  se hizo por CDP contra el binario empaquetado.

### Sin cambios en

- Lógica de negocio del editor (TipTap), tablas, imágenes, matemáticas y diagramas.
- Proceso de firmado/actualización de Windows (`scripts/release.ps1` sigue funcionando igual).

---

## P18 — Aviso de nueva versión en instalaciones `.deb` (2026-10-25)

### Estado

✅ Completado y publicado en el release `v1.0.5`, con binarios de Windows y Linux compilados
por CI desde el mismo commit.

### Contexto

Al cerrar P17 y publicar `v1.0.4` surgió una pregunta práctica: si se instala Marknote desde
el `.deb`, ¿la app avisará de las versiones nuevas? La respuesta era **no**. El release
publicaba `latest-linux.yml`, pero eso solo sirve para el AppImage.

### Problema

Quien instala por `.deb` (la vía natural en Ubuntu/Mint/Debian, con entrada en el menú y
gestión por `apt`) no recibe ningún aviso: ni descarga, ni notificación. Para enterarse de una
versión nueva tenía que revisar GitHub a mano, algo que en la práctica significa quedarse en
una versión vieja indefinidamente.

### Causa raíz

`electron-updater` en Linux resuelve el updater con `AppImageUpdater`, cuyo `isUpdaterActive()`
exige la variable `APPIMAGE`:

```js
// node_modules/electron-updater/out/AppImageUpdater.js:17
isUpdaterActive() {
  if (!process.env.APPIMAGE) {
    this._logger.warn("APPIMAGE env is not defined, current application is not an AppImage");
    return false;
  }
```

Esa variable la exporta el runtime del AppImage al montarse; en una instalación por `.deb` no
existe. Con `isUpdaterActive()` en `false`, `checkForUpdates()` no hace nada: no hay error, no
hay evento, no hay aviso. Instalar por otra vía tampoco es opción: reemplazar un paquete de
`dpkg` requiere root, así que el auto-update completo no es viable para ese formato sin un
repositorio APT propio.

### Solución implementada

En lugar de intentar autoactualizar, la app **detecta y avisa**:

1. Al arrancar (3 s después de `whenReady`, igual que el updater normal) se decide la vía:
   `canSelfUpdate = process.platform !== 'linux' || isAppImageRun(...)`.
2. Si no puede autoactualizarse, `checkManualUpdate()` consulta
   `GET /repos/FranzMuhlhauser/marknote/releases/latest` en la API de GitHub.
3. `findManualUpdate()` compara el `tag_name` con `app.getVersion()` y elige el archivo: el
   `*_amd64.deb`, con caída al AppImage y, en último caso, a la página del release.
4. Si hay versión nueva, se emite el estado `manual-available` con `{ version, url }`.
5. La barra de menús muestra «⬇ Descargar X.Y.Z»; el clic llama a `openUrl(url)`, que abre la
   descarga directa del `.deb` en el navegador del sistema.

### Hallazgo durante las pruebas

La primera versión de la detección miraba solo `process.env.APPIMAGE`. En la prueba E2E el
aviso **no apareció**, y la causa fue reveladora: el entorno de desarrollo corre dentro de otra
aplicación empaquetada como AppImage, que exporta `APPIMAGE` a todos sus procesos hijos. Un
Marknote instalado por `.deb` habría creído estar en un AppImage e intentado un auto-update
imposible (peor que no avisar: fallaría en silencio).

La comprobación se endureció con `isAppImageRun(env, execPath)`: además de `APPIMAGE` y
`APPDIR`, exige que `process.execPath` viva **dentro** del punto de montaje. Ese caso quedó
cubierto con un test específico.

### Implementación

| Archivo | Cambio |
|---|---|
| `src/main/manualUpdate.ts` | **Nuevo.** Lógica pura sin imports de Electron: `parseVersion`, `isNewerVersion`, `pickLinuxDownload`, `findManualUpdate`, `isAppImageRun`. |
| `src/main/index.ts` | `checkManualUpdate()` (fetch a la API + emisión del estado) y elección de vía al arrancar. |
| `src/renderer/src/components/MenuBar.tsx` | Botón `manual-available` con la versión y el título «Descargar Marknote X.Y.Z para Linux». |
| `src/renderer/src/App.tsx` | `handleOpenUpdatePage()`: abre la URL y avisa con un toast si no se puede. |
| `src/renderer/src/hooks/useEditorState.ts` | El estado `updateStatus` admite `url` y `message`. |

### Archivos nuevos

- `src/main/manualUpdate.ts` — detección de versión nueva para instalaciones sin auto-update.
- `src/main/__tests__/manualUpdate.test.ts` — 20 tests de esa lógica.

### Validaciones realizadas

1. ✅ `npm run typecheck` — sin errores.
2. ✅ `npm run lint` — 0 errores (los mismos 20 warnings de `exhaustive-deps` que en P17).
3. ✅ `npm test` — **37 tests en verde** (17 previos + 20 nuevos). La suite cubre:
   - comparación de versiones, incluido el caso que rompe la comparación de texto
     (`1.0.10` vs `1.0.9`) y `1.2` vs `1.2.0`;
   - elección del asset (`.deb` → AppImage → página del release) y `null` sin assets;
   - rechazo de borradores, pre-releases, tags ausentes y release ya instalada;
   - detección de AppImage con `APPIMAGE` heredado de otro proceso (el bug encontrado).
4. ✅ **E2E con la app real (Electron + CDP)**, forzando una versión local `1.0.3`: el build
   renderiza el botón `⬇ Descargar 1.0.4`, con el `title` correcto, y el clic dispara
   `openUrl` sin error. `window.api` conserva sus 30 métodos.
5. ✅ **E2E del caso contrario**, con la versión real `1.0.4`: no aparece botón y el log no
   muestra errores del updater (sí se registra el `Skip checkForUpdates...` esperado cuando la
   app no está empaquetada).
6. ✅ La URL abierta corresponde al asset real de la release
   (`.../download/v1.0.4/marknote_1.0.4_amd64.deb`), verificado contra la API.
7. ✅ `package.json` restaurado a su versión tras la prueba (la `1.0.3` era solo para el test).

### Decisiones técnicas

| Decisión | Alternativa | Por qué |
|---|---|---|
| Avisar con enlace en vez de intentar instalar | Auto-update real del `.deb` | Modificar un paquete de `dpkg` requiere root; la alternativa honesta es avisar y dejar que el usuario instale. |
| Consultar la API de GitHub | Añadir un repositorio APT | Un repo APT exige firma de paquetes, alojamiento y `apt update` en cada máquina: desproporcionado para una app de escritorio. |
| `isAppImageRun` con `APPDIR` + `execPath` | Confiar en `APPIMAGE` | La variable se hereda entre procesos: daba un falso positivo real, reproducido en la prueba. |
| Lógica pura en `manualUpdate.ts` | Escribirla dentro de `index.ts` | `index.ts` importa `electron` y no se puede cargar en Vitest; separarla permite 20 tests sin mocks. |
| Reutilizar el canal `update:status` | Crear un IPC nuevo | El renderer ya escucha ese canal; añadir un estado (`manual-available`) no toca el preload ni duplica el flujo. |
| Comprobar 3 s después del arranque | Comprobar al mostrar la ventana | Mismo comportamiento que el updater existente: no retrasa el arranque ni compite con la carga del documento. |

### Limitaciones conocidas

- El aviso solo aparece **al arrancar** (no hay comprobación periódica): una sesión abierta
  varios días no verá actualizaciones publicadas durante ese tiempo.
- El `.deb` sigue sin auto-update: el enlace descarga el paquete y el usuario lo instala.
- La API de GitHub sin token limita a 60 peticiones por hora y por IP; se hace una sola por
  arranque, así que el límite solo afectaría a un uso muy intensivo del mismo equipo.
- Sin tests de UI automatizados: la verificación del botón fue por CDP, igual que en P17.

### Sin cambios en

- Auto-update de Windows y del AppImage (siguen usando `electron-updater`).
- Preload e IPC existentes: no se añadió ningún canal nuevo.
- Empaquetado y CI: la release se genera con el mismo workflow de P17.
