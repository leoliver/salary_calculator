const {
    app,
    BrowserWindow,
    ipcMain
} = require('electron');

if (require('electron-squirrel-startup')) {
    app.quit();
}

const path = require('node:path');

const {
    calculateCLT,
    calculatePJ
} = require('./services/salaryCalculator');


function createWindow() {
    const window = new BrowserWindow({
        width: 1200,
        height: 850,
        minWidth: 850,
        minHeight: 650,
        title: 'Salary Calculator',

        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    window.loadFile(path.join(__dirname, 'index.html'));
}


// Recebe solicitações de cálculo da interface.
ipcMain.handle('salary:calculate', async (event, data) => {

    if (!data || !['CLT', 'PJ'].includes(data.regime)) {
        throw new Error('Regime de contratação inválido.');
    }

    if (
        !Number.isFinite(data.salary) ||
        data.salary <= 0
    ) {
        throw new Error('Informe um salário bruto válido.');
    }

    if (data.regime === 'CLT') {
        return calculateCLT(data);
    }

    return calculatePJ(data);
});


app.whenReady().then(() => {
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});


app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
