// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** Emoji reactions on messages (MEP reactions). On unless set to false, and announced to the apps. */
export function mexericaReactionsConfig() {
  return {
    /** People and bots react to messages, and each person can turn the bot's emoji off. */
    enabled: bool('MEXERICA_REACTIONS', true),
  }
}
