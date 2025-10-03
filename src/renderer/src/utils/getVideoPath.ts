export const getVideoPath = async () => {
    return await window.electron.ipcRenderer.invoke('getVideoPath');
}