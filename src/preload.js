const {
    contextBridge,
    ipcRenderer
} = require('electron');

contextBridge.exposeInMainWorld('salaryAPI', {

    calculate: (data) => {
        return ipcRenderer.invoke('salary:calculate', data);
    }

});
