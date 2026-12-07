// free signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

export const whatsappApi = {
  atlasGetWhatsAppStatus: (teamId: string) => ipcRenderer.invoke('atlas:getWhatsAppStatus', teamId),
  atlasConnectWhatsApp: (teamId: string, apiKey: string) =>
    ipcRenderer.invoke('atlas:connectWhatsApp', teamId, apiKey),
  atlasDisconnectWhatsApp: (teamId: string) =>
    ipcRenderer.invoke('atlas:disconnectWhatsApp', teamId),
}
