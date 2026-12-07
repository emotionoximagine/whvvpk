// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { TerminalKeyWindowApi } from '../../shared/mexerica/terminal-key.ts'

export const terminalKeyPreloadApi: TerminalKeyWindowApi = {
  mexericaTerminalKeyGet: () => ipcRenderer.invoke('mexerica:terminal-key:get'),
  mexericaTerminalKeySet: (allow) => ipcRenderer.invoke('mexerica:terminal-key:set', allow),
}
