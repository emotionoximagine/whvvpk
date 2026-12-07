// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { BindingShare } from '../../src/lib/bindingShare'
import { ipcRenderer } from 'electron'

export const supabaseApi = {
  atlasListSupabaseIntegrations: (teamId: string) =>
    ipcRenderer.invoke('atlas:listSupabaseIntegrations', teamId),
  atlasStartSupabaseOAuth: (teamId: string, share?: BindingShare) =>
    ipcRenderer.invoke('atlas:startSupabaseOAuth', teamId, share),
  atlasCancelSupabaseOAuth: (teamId: string) =>
    ipcRenderer.invoke('atlas:cancelSupabaseOAuth', teamId),
  atlasUnbindSupabaseIntegration: (teamId: string, integrationId: string) =>
    ipcRenderer.invoke('atlas:unbindSupabaseIntegration', teamId, integrationId),
}
