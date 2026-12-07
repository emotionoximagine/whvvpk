// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { BergaOperation } from '../../src/mexerica/berga/contract'

export const botConnectorsPreloadApi = {
  mexericaBotBridge: (id: string, op: unknown, scope?: unknown) =>
    ipcRenderer.invoke('mexerica:botBridge', id, op, scope),
  mexericaOpenBotSetup: (provider: string) => ipcRenderer.invoke('mexerica:openBotSetup', provider),
  mexericaBerga: (teamId: string, op: BergaOperation) =>
    ipcRenderer.invoke('mexerica:berga', teamId, op),
}
