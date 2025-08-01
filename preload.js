const { contextBridge, ipcRenderer } = require('electron');

// APIs to the renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  saveTasks: (tasks) => ipcRenderer.send('save-tasks', tasks),     // Send the tasks to main
  requestTasks: () => ipcRenderer.send('request-tasks'),           // Ask for the tasks
  loadTasks: (callback) => ipcRenderer.on('load-tasks', (_, data) => callback(data))  // Receive the tasks
});
