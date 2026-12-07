// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import { CHECKPOINTS_CHANNEL } from '../../shared/mexerica/turn-undo-screen.ts'

import type { CheckpointsWindowApi } from '../../shared/mexerica/turn-undo-screen.ts'

export const checkpointsPreloadApi: CheckpointsWindowApi = {
  mexericaCheckpoints: (request) => ipcRenderer.invoke(CHECKPOINTS_CHANNEL, request),
}
