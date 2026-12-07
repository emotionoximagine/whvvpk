// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** Suspicious webhook deliveries wait for the person before waking a Bot (MEP-1558). On unless set off. */
export function mexericaHeldMessagesEnabled(): boolean {
  return bool('MEXERICA_HELD_MESSAGES', true)
}
