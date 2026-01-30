const { app, BrowserWindow } = require('electron');
const path = require('path');

// Простая проверка режима разработки
const isDev = process.env.NODE_ENV === 'development' || 
               process.defaultApp ||
               /[\\/]electron[\\/]/.test(process.execPath);

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  if (isDev) {
    mainWindow.loadURL('http://localhost:3000');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../build/index.html'));
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
// const { app, BrowserWindow } = require('electron');
// const path = require('path');
// const isDev = require('electron-is-dev');

// function createWindow() {
//   const mainWindow = new BrowserWindow({
//     width: 1200,
//     height: 800,
//     webPreferences: {
//       nodeIntegration: true,
//       contextIsolation: false
//     }
//   });

//   mainWindow.loadURL(
//     isDev 
//       ? 'http://localhost:3000' 
//       : `file://${path.join(__dirname, '../build/index.html')}`
//   );

//   if (isDev) {
//     mainWindow.webContents.openDevTools();
//   }
// }

// app.whenReady().then(createWindow);

// app.on('window-all-closed', () => {
//   if (process.platform !== 'darwin') {
//     app.quit();
//   }
// });

// app.on('activate', () => {
//   if (BrowserWindow.getAllWindows().length === 0) {
//     createWindow();
//   }
// });
// const { app, BrowserWindow } = require('electron');
// const path = require('path');

// function createWindow() {
//   // Создаем окно в режиме киоска
//   const mainWindow = new BrowserWindow({
//     width: 1024,
//     height: 768,
//     fullscreen: true,         // Полноэкранный режим
//     kiosk: true,              // Режим киоска (нельзя закрыть)
//     autoHideMenuBar: true,    // Скрыть меню
//     resizable: false,         // Запретить изменение размера
//     movable: false,           // Запретить перемещение
//     alwaysOnTop: true,        // Всегда поверх других окон
//     webPreferences: {
//       nodeIntegration: true,
//       contextIsolation: false,
//       webSecurity: false      // Для локальных файлов
//     }
//   });

//   // Блокируем закрытие приложения
//   mainWindow.on('close', (event) => {
//     event.preventDefault(); // Не даем закрыть окно
//   });

//   // Загрузка собранного React-приложения
//   mainWindow.loadFile(path.join(__dirname, '../build/index.html'));

//   // Блокируем DevTools (раскомментируйте для отладки)
//   // mainWindow.webContents.openDevTools();
// }

// // Обработчики событий Electron
// app.whenReady().then(createWindow);

// app.on('window-all-closed', (event) => {
//   event.preventDefault(); // Не даем закрыть приложение
// });

// app.on('activate', () => {
//   if (BrowserWindow.getAllWindows().length === 0) createWindow();
// });

// // Блокируем выход из приложения
// app.on('before-quit', (event) => {
//   event.preventDefault();
// });