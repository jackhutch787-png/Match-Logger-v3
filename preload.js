const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('llBridge', {
  fetchESPNFixtures: (date) => ipcRenderer.invoke('espn-fixtures', date),
  fetchESPNMatchDetails: (code,matchId) => ipcRenderer.invoke('espn-match-details', code,matchId),
  fetchSky: (url) => ipcRenderer.invoke('http-fetch', url),
  resolveSkyFixture: (fixture) => ipcRenderer.invoke('sky-resolve-fixture', fixture)
});
