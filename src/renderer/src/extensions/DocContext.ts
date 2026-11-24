import { Extension } from '@tiptap/core'

// Ruta del .md activo, accesible desde los node views de medios (imagen y
// video) para resolver sus rutas relativas contra la carpeta del propio
// documento. Vive en el editor y no en un módulo global: al cambiar de
// pestaña se actualiza antes de cargar el contenido, sin desincronizaciones.
export const DocContext = Extension.create({
  name: 'docContext',
  addStorage() {
    return { path: null as string | null }
  }
})
