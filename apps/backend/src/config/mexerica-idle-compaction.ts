// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** Idle warm compaction (MEP-1208): compacts recurring Claude sessions before prompt cache expiry. */
export function mexericaIdleWarmCompactionEnabled(): boolean {
  return bool('MEXERICA_IDLE_WARM_COMPACTION', true)
}
