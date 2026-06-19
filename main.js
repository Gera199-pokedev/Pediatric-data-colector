const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

const isMac = process.platform === 'darwin';
const isWindows = process.platform === 'win32';
let mainWindow;

const iconPath = path.join(__dirname, 'assets', 'icon.png');
const appIcon = fs.existsSync(iconPath) ? iconPath : undefined;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 960,
        height: 780,
        minWidth: 720,
        minHeight: 600,
        title: 'Captura Pediátrica',
        icon: appIcon,
        backgroundColor: '#f0f4f8',
        show: false,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: true
        }
    });

    mainWindow.loadFile('index.html');

    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        shell.openExternal(url);
        return { action: 'deny' };
    });
}

function crearMenu() {
    const plantilla = [
        ...(isMac ? [{
            label: app.name,
            submenu: [
                { role: 'about', label: 'Acerca de Captura Pediátrica' },
                { type: 'separator' },
                { role: 'services', label: 'Servicios' },
                { type: 'separator' },
                { role: 'hide', label: 'Ocultar Captura Pediátrica' },
                { role: 'hideOthers', label: 'Ocultar otros' },
                { role: 'unhide', label: 'Mostrar todo' },
                { type: 'separator' },
                { role: 'quit', label: 'Salir de Captura Pediátrica' }
            ]
        }] : []),
        {
            label: 'Archivo',
            submenu: [
                isMac ? { role: 'close', label: 'Cerrar ventana' } : { role: 'quit', label: 'Salir' }
            ]
        },
        {
            label: 'Editar',
            submenu: [
                { role: 'undo', label: 'Deshacer' },
                { role: 'redo', label: 'Rehacer' },
                { type: 'separator' },
                { role: 'cut', label: 'Cortar' },
                { role: 'copy', label: 'Copiar' },
                { role: 'paste', label: 'Pegar' },
                { role: 'selectAll', label: 'Seleccionar todo' }
            ]
        },
        {
            label: 'Ver',
            submenu: [
                { role: 'reload', label: 'Recargar' },
                { role: 'forceReload', label: 'Forzar recarga' },
                { type: 'separator' },
                { role: 'resetZoom', label: 'Tamaño real' },
                { role: 'zoomIn', label: 'Acercar' },
                { role: 'zoomOut', label: 'Alejar' },
                { type: 'separator' },
                { role: 'togglefullscreen', label: 'Pantalla completa' }
            ]
        },
        {
            label: 'Ventana',
            submenu: [
                { role: 'minimize', label: 'Minimizar' },
                { role: 'zoom', label: 'Zoom' },
                ...(isMac ? [
                    { type: 'separator' },
                    { role: 'front', label: 'Traer al frente' }
                ] : [])
            ]
        },
        {
            label: 'Ayuda',
            submenu: [
                {
                    label: 'Acerca de esta aplicación',
                    click: async () => {
                        await dialog.showMessageBox(mainWindow, {
                            type: 'info',
                            title: 'Captura Pediátrica',
                            message: 'Captura Pediátrica v1.0.0',
                            detail: `Sistema de registro de pacientes y consultas pediátricas.\n\nLos datos se guardan localmente en su ${isMac ? 'Mac' : isWindows ? 'PC' : 'equipo'}.`,
                            buttons: ['Aceptar']
                        });
                    }
                }
            ]
        }
    ];

    const menu = Menu.buildFromTemplate(plantilla);
    Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
    crearMenu();
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (!isMac) {
        app.quit();
    }
});
