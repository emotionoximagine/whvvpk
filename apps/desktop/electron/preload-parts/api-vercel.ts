// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { BindingShare } from '../../src/lib/bindingShare'
import { ipcRenderer } from 'electron'

export const vercelApi = {
  atlasListVercelIntegrations: (teamId: string) =>
    ipcRenderer.invoke('atlas:listVercelIntegrations', teamId),
  atlasStartVercelOAuth: (teamId: string, share?: BindingShare) =>
    ipcRenderer.invoke('atlas:startVercelOAuth', teamId, share),
  atlasCancelVercelOAuth: (teamId: string) => ipcRenderer.invoke('atlas:cancelVercelOAuth', teamId),
  atlasUnbindVercelIntegration: (teamId: string, integrationId: string) =>
    ipcRenderer.invoke('atlas:unbindVercelIntegration', teamId, integrationId),
}
