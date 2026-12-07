// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

export const modelCatalogPreloadApi = {
  mexericaModelCatalog: (teamId: string) => ipcRenderer.invoke('mexerica:modelCatalog', teamId),
}
