// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { ResearchOp } from './research.ts'

/** Web research for Bots (MEP-1598), asked of main, which holds the sign-in. */
export const researchPreloadApi = {
  mexericaResearch: (op: ResearchOp) => ipcRenderer.invoke('mexerica:research', op),
}
