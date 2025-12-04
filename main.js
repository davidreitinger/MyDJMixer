const { app, BrowserWindow } = require('electron');
const path = require('path');
const isDev = process.env.ELECTRON_DEV === '1' || process.env.NODE_ENV === 'development';
const server = require('./server/embeddedServer');

function createWindow () {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    }
  });

  if (isDev) {
    win.loadURL('http://localhost:3000');
  } else {
    win.loadFile(path.join(__dirname, 'client', 'index.html'));
  }
}

app.whenReady().then(async () => {
  await server.startServer();
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    server.stopServer().then(() => {
      app.quit();
    }).catch(()=> app.quit());
  }
});
