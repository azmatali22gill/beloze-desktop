import { app, BrowserWindow } from "electron";
import path from "path";

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      // Keep contextIsolation true for security; renderer cannot use node directly.
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  // Load index.html from src folder (we use ../src because __dirname === dist after build)
  const indexHtml = path.join(__dirname, "../src/index.html");
  win.loadFile(indexHtml).catch(err => {
    console.error("Failed to load file:", indexHtml, err);
  });

  // Open DevTools so you can see console errors while developing
  win.webContents.openDevTools();
}

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
