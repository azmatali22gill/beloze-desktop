"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const path_1 = __importDefault(require("path"));
function createWindow() {
    const win = new electron_1.BrowserWindow({
        width: 900,
        height: 600,
        webPreferences: {
            preload: path_1.default.join(__dirname, "preload.js"),
            // Keep contextIsolation true for security; renderer cannot use node directly.
            contextIsolation: true,
            nodeIntegration: false
        }
    });
    // Load index.html from src folder (we use ../src because __dirname === dist after build)
    const indexHtml = path_1.default.join(__dirname, "../src/index.html");
    win.loadFile(indexHtml).catch(err => {
        console.error("Failed to load file:", indexHtml, err);
    });
    // Open DevTools so you can see console errors while developing
    win.webContents.openDevTools();
}
electron_1.app.whenReady().then(createWindow);
electron_1.app.on("window-all-closed", () => {
    if (process.platform !== "darwin")
        electron_1.app.quit();
});
electron_1.app.on("activate", () => {
    if (electron_1.BrowserWindow.getAllWindows().length === 0)
        createWindow();
});
//# sourceMappingURL=main.js.map