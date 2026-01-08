import { app, BrowserWindow, screen } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

// app = วงจรการทำงานของ program (event lifecycle)
// BrowserWindow = สร้าง และจัดการ windows

const createWindow = () => {
  const displays = screen.getAllDisplays()
  const primaryDisplay = screen.getPrimaryDisplay()

  // เลือกจอที่ 2 (ไม่ใช่ primary)
  const secondaryDisplay = displays.find(
    d => d.id !== primaryDisplay.id
  )

  const __filename = fileURLToPath(import.meta.url)
  const __dirname = path.dirname(__filename)

  const windowOptions = {
    webPreferences: {
      แ: path.join(__dirname, 'preload.js')
    }
  }

  if (secondaryDisplay) {
    const { bounds, size } = secondaryDisplay
    windowOptions.width = size.width
    windowOptions.height = size.height
    windowOptions.x = bounds.x
    windowOptions.y = bounds.y
  }

  const mainWindow = new BrowserWindow(windowOptions)
  mainWindow.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()

  // app.on('activate', () => {
  //   if (BrowserWindow.getAllWindows().length === 0) createWindow()
  // })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})