// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { RewindWindowApi } from '../../shared/mexerica/rewind'

export const rewindPreloadApi: RewindWindowApi = {
  mexericaRewind: (...args) => ipcRenderer.invoke('agent:mexericaRewind', ...args),
  mexericaUndoRewind: (...args) => ipcRenderer.invoke('agent:mexericaUndoRewind', ...args),
}
