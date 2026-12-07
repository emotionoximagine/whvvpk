// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { optionalList } from './env'

/**
 * Computer Use (MEP-712): the apps an agent may reach on a computer. Empty
 * leaves the list off; set, it refuses whole-screen captures and other apps.
 */
export type MexericaComputerUseSettings = {
  allowedApps: string[]
}

export function mexericaComputerUseConfig(): MexericaComputerUseSettings {
  return { allowedApps: optionalList('MEXERICA_CUA_ALLOWED_APPS') }
}
