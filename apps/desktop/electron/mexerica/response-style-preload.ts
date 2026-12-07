// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { ResponseStyleWindowApi } from '../../shared/mexerica/response-style'

export const responseStylePreloadApi: ResponseStyleWindowApi = {
  mexericaSaveResponseStyle: (teamId, patch) =>
    ipcRenderer.invoke('mexerica:saveResponseStyle', teamId, patch),
}
