import { app, BrowserWindow, ipcMain, dialog, Menu, session, shell, clipboard, nativeImage } from 'electron'
import { join, basename, extname, dirname, isAbsolute, resolve } from 'path'
import { fileURLToPath } from 'url'
import { readFile, writeFile, readdir, mkdir, rename, copyFile, unlink, access } from 'fs/promises'
import { constants as fsConstants, existsSync } from 'fs'
import { autoUpdater } from 'electron-updater'
import { findManualUpdate, isAppImageRun, type GitHubRelease } from './manualUpdate'
import { authorizePath, assertFileAllowed, getWorkspaceFolder, isMarkdownPath, isMoveAllowed, isSafeName, isValidPathInput, setWorkspaceFolder } from './paths'

let mainWindow: BrowserWindow | null = null
let startupFilePath: string | null = null

function send(channel: string, ...args: any[]) {
  mainWindow?.webContents.send(channel, ...args)
}

// Esquemas que se pueden entregar al SO con shell.openExternal. Se excluyen a
// propósito file: y los esquemas personalizados: si el renderer llegara a
// ejecutar código no confiable, no debe poder lanzar manejadores de protocolo
// arbitrarios registrados en el sistema.
const EXTERNAL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:'])

// Devuelve true solo si la URL es aceptable y se entregó al SO, para que el
// renderer pueda avisar cuando el enlace no se puede abrir.
function openExternalUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return false
  }
  if (!EXTERNAL_PROTOCOLS.has(parsed.protocol)) return false
  shell.openExternal(parsed.href).catch(err => console.error('[openUrl]', err))
  return true
}

function dispatchOpenFile(filePath: string) {
  startupFilePath = filePath
  authorizePath(filePath)
  if (!mainWindow) return

  const sendFile = () => send('file:open', filePath)
  if (mainWindow.webContents.isLoadingMainFrame()) {
    mainWindow.webContents.once('did-finish-load', sendFile)
  } else {
    sendFile()
  }
}

function createWindow(): void {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 600,
    minHeight: 400,
    titleBarStyle: 'hiddenInset',
    icon: join(__dirname, '../../resources/icon.png'),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      // El preload sólo usa contextBridge + ipcRenderer (API compatible con
      // sandbox), así que se puede activar el sandbox del renderer sin perder
      // funcionalidad y con una vía de escape menos si un documento es hostil.
      sandbox: true,
      spellcheck: true
    }
  })

  mainWindow.webContents.on('console-message', (_event, level, message) => {
    const tag = ['verbose', 'info', 'warn', 'error'][level] || 'log'
    console.log(`[renderer:${tag}] ${message}`)
  })

  session.defaultSession.setSpellCheckerLanguages(['es'])

  // CSP estricta solo en producción: el dev server de Vite requiere scripts
  // inline (react-refresh) y websockets de HMR que esta política bloquearía.
  if (!process.env.ELECTRON_RENDERER_URL) {
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          'Content-Security-Policy': [
            "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' file: data: blob: https:; font-src 'self' data:; connect-src 'self'; media-src 'self' file: data: blob: https:; frame-src 'self' https:"
          ]
        }
      })
    })
  }

  mainWindow.webContents.on('context-menu', (event, params) => {
    event.preventDefault()

    const items: Electron.MenuItemConstructorOptions[] = []

    if (params.misspelledWord) {
      for (const suggestion of params.dictionarySuggestions.slice(0, 5)) {
        items.push({
          label: suggestion,
          click: () => {
            mainWindow?.webContents.send('spellcheck:replace-word', suggestion, params.misspelledWord)
          }
        })
      }

      if (params.dictionarySuggestions.length > 0) {
        items.push({ type: 'separator' })
      }

      items.push({
        label: 'Agregar al diccionario',
        click: () => {
          mainWindow?.webContents.send('spellcheck:add-word', params.misspelledWord)
          session.defaultSession.addWordToSpellCheckerDictionary(params.misspelledWord)
        }
      })

      items.push({
        label: 'Ignorar palabra',
        click: () => {
          session.defaultSession.addWordToSpellCheckerDictionary(params.misspelledWord)
        }
      })

      items.push({ type: 'separator' })
    }

    items.push({
      label: 'Cortar',
      role: 'cut',
      enabled: params.editFlags.canCut
    })
    items.push({
      label: 'Copiar',
      role: 'copy',
      enabled: params.editFlags.canCopy
    })
    items.push({
      label: 'Pegar',
      role: 'paste',
      enabled: params.editFlags.canPaste
    })
    items.push({ type: 'separator' })
    items.push({
      label: 'Seleccionar todo',
      role: 'selectAll',
      enabled: params.editFlags.canSelectAll
    })

    const menu = Menu.buildFromTemplate(items)
    menu.popup({ window: mainWindow ?? undefined })
  })

  // La ventana de la app nunca navega fuera de sí misma: los enlaces externos
  // se abren en el navegador del sistema (ver app:openUrl). Sin estas guardas,
  // seguir un <a> dentro del editor reemplazaría la interfaz de Marknote.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    openExternalUrl(url)
    return { action: 'deny' }
  })

  mainWindow.webContents.on('will-navigate', (event, url) => {
    // Solo se permite recargar el propio documento (HMR en desarrollo).
    if (url !== mainWindow?.webContents.getURL()) event.preventDefault()
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

autoUpdater.autoDownload = false
autoUpdater.autoInstallOnAppQuit = true

autoUpdater.on('checking-for-update', () => send('update:status', 'checking'))
autoUpdater.on('update-available', (info) => send('update:status', 'available', { version: info.version }))
autoUpdater.on('update-not-available', () => send('update:status', 'not-available'))
autoUpdater.on('download-progress', (p) => send('update:status', 'downloading', { percent: p.percent }))
autoUpdater.on('update-downloaded', (info) => send('update:status', 'downloaded', { version: info.version }))
autoUpdater.on('error', (err) => {
  console.error('[updater]', err.message)
  send('update:status', 'error', { message: err.message })
})

// Repositorio del que se leen las releases publicadas.
const RELEASES_REPO = 'FranzMuhlhauser/marknote'

// Electron-updater en Linux solo puede reemplazar AppImages: necesita la
// variable APPIMAGE, que no existe cuando la app se lanzó desde el paquete
// .deb. Para ese caso se consulta la API de GitHub y, si hay algo más nuevo,
// se avisa con el enlace de descarga del .deb (no se instala solo: hacerlo
// requeriría root).
async function checkManualUpdate(): Promise<void> {
  const response = await fetch(`https://api.github.com/repos/${RELEASES_REPO}/releases/latest`, {
    headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Marknote' }
  })
  if (!response.ok) throw new Error(`GitHub respondió ${response.status}`)
  const release = (await response.json()) as GitHubRelease
  const update = findManualUpdate(release, app.getVersion())
  if (update) send('update:status', 'manual-available', update)
  else send('update:status', 'not-available')
}

ipcMain.handle('dialog:open', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    filters: [{ name: 'Markdown', extensions: ['md'] }],
    properties: ['openFile']
  })
  if (result.canceled || result.filePaths.length === 0) return null
  const content = await readFile(result.filePaths[0], 'utf-8')
  authorizePath(result.filePaths[0])
  return { filePath: result.filePaths[0], content }
})

ipcMain.handle('dialog:openCsv', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    filters: [{ name: 'CSV/TSV', extensions: ['csv', 'tsv', 'txt'] }],
    properties: ['openFile']
  })
  if (result.canceled || result.filePaths.length === 0) return null
  const content = await readFile(result.filePaths[0], 'utf-8')
  authorizePath(result.filePaths[0])
  return { filePath: result.filePaths[0], content }
})

// Solo muestra el diálogo de guardar y devuelve la ruta elegida (autorizada),
// sin escribir nada: el renderer necesita conocer el destino antes de
// materializar los assets (<doc>.assets) que acompañan al .md.
ipcMain.handle('dialog:savePath', async () => {
  const result = await dialog.showSaveDialog(mainWindow!, {
    filters: [{ name: 'Markdown', extensions: ['md'] }],
    defaultPath: 'untitled.md'
  })
  if (result.canceled || !result.filePath) return null
  authorizePath(result.filePath)
  return result.filePath
})

ipcMain.handle('dialog:save', async (_event, { filePath, content }: { filePath?: string; content: string }) => {
  let path = filePath
  let fromDialog = false
  if (!path) {
    const result = await dialog.showSaveDialog(mainWindow!, {
      filters: [{ name: 'Markdown', extensions: ['md'] }],
      defaultPath: 'untitled.md'
    })
    if (result.canceled || !result.filePath) return null
    path = result.filePath
    fromDialog = true
  }
  // Un fallo de escritura se devuelve como resultado (no se lanza) para que
  // el renderer pueda informarlo y no marcar el documento como guardado.
  try {
    // Una ruta elegida por el usuario en el diálogo nativo se autoriza
    // implícitamente (igual que dialog:open); assertFileAllowed solo valida
    // las rutas que llegan del renderer, evitando escrituras no autorizadas.
    if (!fromDialog) assertFileAllowed(path)
    await writeFile(path, normalizeMd(content), 'utf-8')
    authorizePath(path)
    return { ok: true, path }
  } catch (err: any) {
    return { ok: false, error: err?.message ?? 'Error al guardar el archivo' }
  }
})

// Los archivos de texto POSIX terminan en \n, pero turndown hace trim() al
// serializar (htmlToMd), así que el .md se guardaba sin salto final y cada
// guardado ensuciaba los diffs. Se normaliza aquí, en el punto de escritura,
// para no tocar el estado del editor ni la detección de cambios.
function normalizeMd(content: string): string {
  return content.endsWith('\n') ? content : content + '\n'
}

ipcMain.handle('dialog:openFolder', async () => {
  const result = await dialog.showOpenDialog(mainWindow!, {
    properties: ['openDirectory']
  })
  if (result.canceled || result.filePaths.length === 0) return null
  setWorkspaceFolder(result.filePaths[0])
  authorizePath(result.filePaths[0])
  return result.filePaths[0]
})

async function listMdFiles(dir: string, baseDir: string): Promise<{ name: string; path: string }[]> {
  const entries = await readdir(dir, { withFileTypes: true })
  const files: { name: string; path: string }[] = []
  for (const entry of entries) {
    const fullPath = join(dir, entry.name)
    if (entry.isDirectory() && !entry.name.startsWith('.') && entry.name !== 'node_modules') {
      files.push(...await listMdFiles(fullPath, baseDir))
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      files.push({ name: fullPath.replace(baseDir + '\\', ''), path: fullPath })
    }
  }
  return files.sort((a, b) => a.name.localeCompare(b.name))
}

ipcMain.handle('folder:listFiles', async (_event, folderPath: string) => {
  if (!isValidPathInput(folderPath)) return []
  const files = await listMdFiles(folderPath, folderPath)
  for (const f of files) authorizePath(f.path)
  return files
})

ipcMain.handle('file:read', async (_event, filePath: string) => {
  if (!isValidPathInput(filePath)) throw new Error('Ruta de archivo no válida')
  const content = await readFile(filePath, 'utf-8')
  // Solo los .md se autorizan para operaciones destructivas posteriores;
  // acota la superficie de escalada lectura → borrado a archivos del dominio.
  if (isMarkdownPath(filePath)) authorizePath(filePath)
  return content
})

// Lee una imagen o video local y lo devuelve como data URL para poder
// incrustarlo en el editor. Las rutas relativas se resuelven contra la carpeta
// del documento (docPath = ruta del .md) o, en su defecto, contra el workspace;
// las absolutas de Windows (C:/...) o file:// se usan tal cual. Devuelve null
// si la extensión no es de medio soportado o el archivo no existe.
const MEDIA_MIME: Record<string, string> = {
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
  '.webp': 'image/webp', '.bmp': 'image/bmp', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.ogg': 'video/ogg', '.mov': 'video/quicktime'
}

// Resuelve la ruta en disco de un medio referenciado desde el documento:
// normaliza file:// (válido en Windows y POSIX), resuelve las relativas contra
// la carpeta del .md (docPath) o, en su defecto, contra el workspace, y
// devuelve los candidatos a probar (%20 decodificado primero, literal después
// para documentos antiguos).
function resolveMediaCandidates(filePath: unknown, docPath?: unknown): string[] {
  if (typeof filePath !== 'string' || !filePath.trim()) return []
  let p = filePath.trim()
  if (/^file:\/\//i.test(p)) {
    // fileURLToPath entiende file:///C:/... (Windows), UNC y file:///home/...
    // (POSIX) sin perder la raíz. En Windows rechaza las rutas POSIX: ahí se
    // mantiene el recorte anterior, que las trata como relativas.
    try {
      p = fileURLToPath(p)
    } catch {
      p = p.replace(/^file:\/\/\/?/, '')
    }
  }
  if (!isAbsolute(p)) {
    // docPath suele ser la ruta del .md activo: la base es su carpeta. Se
    // acepta también un directorio (llamadas antiguas) para no romper nada.
    let base: string | null = null
    if (typeof docPath === 'string' && isAbsolute(docPath)) {
      base = isMarkdownPath(docPath) ? dirname(docPath) : docPath
    } else {
      base = getWorkspaceFolder()
    }
    if (!base) return []
    p = resolve(base, p)
  }
  if (p.includes('%20')) return [p.replace(/%20/g, ' '), p]
  return [p]
}

// Primer candidato que existe en disco y tiene extensión de medio soportada.
function findMediaFile(filePath: unknown, docPath?: unknown): string | null {
  for (const candidate of resolveMediaCandidates(filePath, docPath)) {
    // eslint-disable-next-line no-control-regex -- se rechazan rutas con NUL a propósito
    if (!/^[^\x00]+$/.test(candidate)) continue
    if (!MEDIA_MIME[extname(candidate).toLowerCase()]) continue
    if (existsSync(candidate)) return candidate
  }
  return null
}

ipcMain.handle('file:readMedia', async (_event, filePath: unknown, docPath?: unknown) => {
  // Los documentos antiguos guardaban el espacio como %20 en el destino de la
  // imagen (CommonMark no admite espacios). resolveMediaCandidates ya devuelve
  // la ruta decodificada primero y la literal después.
  for (const candidate of resolveMediaCandidates(filePath, docPath)) {
    // eslint-disable-next-line no-control-regex -- se rechazan rutas con NUL a propósito
    if (!/^[^\x00]+$/.test(candidate)) continue
    const mime = MEDIA_MIME[extname(candidate).toLowerCase()]
    if (!mime) continue
    try {
      const data = await readFile(candidate)
      return `data:${mime};base64,${data.toString('base64')}`
    } catch {
      // Ausente o ilegible: se prueba el siguiente candidato.
    }
  }
  return null
})

// Acciones del editor sobre un medio local. Comparten la resolución de
// file:readMedia, así que solo pueden operar sobre archivos de medio
// existentes: ni ejecutables ni rutas arbitrarias del sistema.
ipcMain.handle('file:openMedia', async (_event, filePath: unknown, docPath?: unknown) => {
  const target = findMediaFile(filePath, docPath)
  if (!target) return false
  // shell.openPath devuelve '' cuando el SO pudo abrir el archivo.
  return (await shell.openPath(target)) === ''
})

ipcMain.handle('file:showMediaInFolder', (_event, filePath: unknown, docPath?: unknown) => {
  const target = findMediaFile(filePath, docPath)
  if (!target) return false
  shell.showItemInFolder(target)
  return true
})

ipcMain.handle('file:copyMedia', (_event, filePath: unknown, docPath?: unknown) => {
  const target = findMediaFile(filePath, docPath)
  if (!target) return false
  // nativeImage solo decodifica imágenes (los videos devuelven una vacía), así
  // que copiar un video responde false en lugar de dejar el portapapeles roto.
  const image = nativeImage.createFromPath(target)
  if (image.isEmpty()) return false
  clipboard.writeImage(image)
  return true
})

// Escribe un medio embebido (base64) en la carpeta <doc>.assets junto al .md
// y devuelve la ruta relativa para referenciarlo desde el Markdown. El .md
// debe estar autorizado: los assets heredan su permiso por vivir bajo su
// directorio (mismo criterio que isMoveAllowed para renombrados).
ipcMain.handle('file:saveAsset', async (_event, args: { mdPath?: unknown; fileName?: unknown; dataBase64?: unknown }) => {
  try {
    const { mdPath, fileName, dataBase64 } = args ?? {}
    if (typeof mdPath !== 'string' || !isValidPathInput(mdPath)) return null
    if (!isSafeName(fileName) || typeof dataBase64 !== 'string') return null
    const ext = extname(fileName).slice(1).toLowerCase()
    if (!MEDIA_MIME['.' + ext]) return null
    if (!/^[A-Za-z0-9+/=\s]+$/.test(dataBase64)) return null
    assertFileAllowed(mdPath)
    const assetsDirName = basename(mdPath, extname(mdPath)) + '.assets'
    const assetsDir = join(dirname(mdPath), assetsDirName)
    await mkdir(assetsDir, { recursive: true })
    // Nunca sobrescribe: ante colisión añade sufijo numérico.
    const stem = basename(fileName, extname(fileName))
    let name = fileName
    for (let n = 1; ; n++) {
      try {
        await access(join(assetsDir, name))
        name = `${stem}-${n}.${ext}`
      } catch {
        break
      }
    }
    const target = join(assetsDir, name)
    await writeFile(target, Buffer.from(dataBase64, 'base64'))
    authorizePath(target)
    return `${assetsDirName}/${name}`
  } catch {
    return null
  }
})

ipcMain.handle('file:write', async (_event, filePath: string, content: string) => {
  try {
    assertFileAllowed(filePath)
    await writeFile(filePath, normalizeMd(content), 'utf-8')
    authorizePath(filePath)
    return { ok: true }
  } catch (err: any) {
    return { ok: false, error: err?.message ?? 'Error al guardar el archivo' }
  }
})

ipcMain.handle('update:startDownload', async () => {
  try {
    await autoUpdater.downloadUpdate()
    return { ok: true }
  } catch (err: any) {
    return { ok: false, error: err?.message ?? 'Error al descargar la actualización' }
  }
})
ipcMain.handle('update:install', () => {
  // quitAndInstall no devuelve promesa útil, pero puede lanzar si no hay
  // actualización descargada; se devuelve el fallo en vez de propagarlo.
  try {
    autoUpdater.quitAndInstall()
    return { ok: true }
  } catch (err: any) {
    return { ok: false, error: err?.message ?? 'Error al instalar la actualización' }
  }
})

ipcMain.handle('window:toggleFullscreen', () => {
  if (!mainWindow) return
  mainWindow.setFullScreen(!mainWindow.isFullScreen())
})

ipcMain.handle('file:createFolder', async (_event, parentPath: string, name: string) => {
  assertFileAllowed(parentPath)
  if (!isSafeName(name)) throw new Error('Nombre de carpeta no válido')
  await mkdir(join(parentPath, name), { recursive: true })
  authorizePath(join(parentPath, name))
})

ipcMain.handle('file:rename', async (_event, oldPath: string, newPath: string) => {
  if (!isMoveAllowed(oldPath, newPath)) throw new Error('Acceso denegado')
  if (!isSafeName(basename(newPath))) throw new Error('Nombre de archivo no válido')
  await rename(oldPath, newPath)
  authorizePath(newPath)
})

ipcMain.handle('file:duplicate', async (_event, filePath: string) => {
  assertFileAllowed(filePath)
  const ext = extname(filePath)
  const base = filePath.slice(0, -ext.length)
  let newPath = `${base} (copia)${ext}`
  for (let counter = 1; counter <= 100; counter++) {
    try {
      // COPYFILE_EXCL: falla con EEXIST si el destino ya existe (no sobrescribe).
      await copyFile(filePath, newPath, fsConstants.COPYFILE_EXCL)
      authorizePath(newPath)
      return newPath
    } catch (err: any) {
      // Solo "ya existe" es esperado: se prueba el siguiente nombre.
      // Cualquier otro error (ENOENT, EACCES, EPERM...) se propaga y termina.
      if (err?.code === 'EEXIST') {
        newPath = `${base} (copia ${counter + 1})${ext}`
        continue
      }
      throw err
    }
  }
  throw new Error('No se pudo generar un nombre único para la copia')
})

ipcMain.handle('file:delete', async (_event, filePath: string) => {
  assertFileAllowed(filePath)
  await unlink(filePath)
})

ipcMain.handle('file:move', async (_event, oldPath: string, newPath: string) => {
  if (!isMoveAllowed(oldPath, newPath)) throw new Error('Acceso denegado')
  if (!isSafeName(basename(newPath))) throw new Error('Nombre de archivo no válido')
  await rename(oldPath, newPath)
  authorizePath(newPath)
})

ipcMain.handle('app:quit', () => {
  app.quit()
})

ipcMain.handle('app:getStartupFile', () => {
  const filePath = startupFilePath
  startupFilePath = null
  return filePath
})

ipcMain.handle('app:getVersion', () => app.getVersion())

ipcMain.handle('app:openUrl', (_event, url: unknown) => openExternalUrl(url))

ipcMain.handle('spellcheck:addWord', (_event, word: string) => {
  session.defaultSession.addWordToSpellCheckerDictionary(word)
})

ipcMain.handle('spellcheck:removeWord', (_event, word: string) => {
  session.defaultSession.removeWordFromSpellCheckerDictionary(word)
})

ipcMain.handle('spellcheck:addWords', (_event, words: string[]) => {
  for (const word of words) {
    session.defaultSession.addWordToSpellCheckerDictionary(word)
  }
})

// Autoriza al inicio las rutas .md que el usuario ya conoce (favoritos,
// recientes, papelera) para no romper eliminar/renombrar sin abrir el archivo.
// No amplía la superficie de ataque: un renderer comprometido ya puede
// autorizar cualquier .md existente leyéndolo (file:read autoriza .md).
ipcMain.handle('paths:seed', (_event, paths: unknown) => {
  if (!Array.isArray(paths)) return
  for (const p of paths) {
    if (typeof p === 'string' && isValidPathInput(p) && isMarkdownPath(p)) {
      authorizePath(p)
    }
  }
})

const gotLock = app.requestSingleInstanceLock()
if (!gotLock) {
  app.quit()
} else {
  app.on('second-instance', (_event, argv) => {
    const mdFile = argv.find(a => /\.md$/i.test(a))
    if (mdFile && mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore()
      mainWindow.focus()
      dispatchOpenFile(mdFile)
    }
  })
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null)
  createWindow()

  const pendingFile = process.argv.find(a => /\.md$/i.test(a))
  if (pendingFile) {
    dispatchOpenFile(pendingFile)
  }

  // checkForUpdates() devuelve una promesa que rechaza si no hay red o si la
  // API de GitHub limita las peticiones. Sin el catch, Node emite
  // UnhandledPromiseRejectionWarning en cada arranque sin conexión (el evento
  // 'error' del updater no cubre este caso porque el rechazo viene del
  // proveedor antes de emitirlo).
  //
  // En Windows y en el AppImage, electron-updater descarga e instala solo.
  // Una instalación por .deb no puede: ahí solo se avisa y se da el enlace.
  const canSelfUpdate = process.platform !== 'linux' || isAppImageRun(process.env, process.execPath)

  setTimeout(() => {
    const onError = (err: unknown) => {
      console.warn('[updater] no se pudo comprobar actualizaciones:', err instanceof Error ? err.message : err)
    }
    if (canSelfUpdate) autoUpdater.checkForUpdates().catch(onError)
    else checkManualUpdate().catch(onError)
  }, 3000)
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

app.on('open-file', (_event, filePath) => {
  dispatchOpenFile(filePath)
})
