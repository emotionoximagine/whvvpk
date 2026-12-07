// free signals: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** Sends kept by an app while it had no connection, and uploads that go on where they stopped (MEP-725). */
export function mexericaOfflineSendEnabled(): boolean {
  return bool('MEXERICA_OFFLINE_SEND', true)
}
