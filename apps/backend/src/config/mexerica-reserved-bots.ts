// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/**
 * Reserved Bots (MEP-1574, slice 9): a Bot its owner keeps apart from every other Bot.
 * On unless the operator sets MEXERICA_RESERVED_BOTS=false. The protection of a Bot already
 * reserved never depends on this switch: it only gates creating a new one.
 */
export type MexericaReservedBotsSettings = {
  enabled: boolean
}

export function mexericaReservedBotsConfig(): MexericaReservedBotsSettings {
  return { enabled: bool('MEXERICA_RESERVED_BOTS', true) }
}
