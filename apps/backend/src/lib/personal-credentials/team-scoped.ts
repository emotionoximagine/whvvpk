// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { isGoogleProvider } from './google'
import { isMicrosoftProvider } from './microsoft'

import type { GoogleProvider } from './google'
import type { MicrosoftProvider } from './microsoft'

/** Whether a provider's accounts are connected per team (Google and Microsoft), not per member. */
export function isTeamScoped(provider: string): provider is GoogleProvider | MicrosoftProvider {
  return isGoogleProvider(provider) || isMicrosoftProvider(provider)
}
