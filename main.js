const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, // ✅ required for security + preload to work
      nodeIntegration: false  // ✅ keeps environment safe
    }
  });

  win.loadFile('index.html');
  win.webContents.openDevTools(); // optional: shows console
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ✅ File path to store tasks
const tasksFilePath = path.join(__dirname, 'tasks.json');

// ✅ Save tasks to disk
ipcMain.on('save-tasks', (event, tasks) => {
  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2));
  console.log('✅ Tasks saved to tasks.json');
});

// ✅ Load tasks from disk
ipcMain.on('request-tasks', (event) => {
  let savedTasks = [];
  if (fs.existsSync(tasksFilePath)) {
    const fileContent = fs.readFileSync(tasksFilePath);
    savedTasks = JSON.parse(fileContent);
  }
  event.sender.send('load-tasks', savedTasks);
});
