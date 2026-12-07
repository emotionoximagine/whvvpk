// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** A conversation's owner may rewind it to an earlier reply, and take that back (MEP-1551). */
export function mexericaRewindEnabled(): boolean {
  return bool('MEXERICA_CONVERSATION_REWIND', true)
}
