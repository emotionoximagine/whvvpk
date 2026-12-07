// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** Loops (MEP-994): a Bot schedules checks on itself. On unless set off; announced to the apps. */
export function mexericaLoopsEnabled(): boolean {
  return bool('MEXERICA_LOOPS', true)
}
