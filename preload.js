const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  esMac: process.platform === 'darwin',
  esWindows: process.platform === 'win32'
});
