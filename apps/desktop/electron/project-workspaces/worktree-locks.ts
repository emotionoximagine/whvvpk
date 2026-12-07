// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { Serial } from './store.ts'

export const repositoryLocks = new Serial()
export const sessionLocks = new Serial()
