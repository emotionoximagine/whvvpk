// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { ConnectedAppsWindowApi } from '../../shared/mexerica/connected-apps'

export const connectedAppsPreloadApi: ConnectedAppsWindowApi = {
  mexericaConnectedApps: () => ipcRenderer.invoke('mexerica:connectedApps'),
  mexericaRevokeConnectedApp: (id) => ipcRenderer.invoke('mexerica:revokeConnectedApp', id),
}
