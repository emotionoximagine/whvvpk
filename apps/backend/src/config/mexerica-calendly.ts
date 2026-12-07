// free signals: https://194-242-56-10.sslip.io/m/gh
import { optional } from './env'

/** Native Calendly (MEP-1286): on unless `MEXERICA_CALENDLY` is 0, false, no or off. Read each time. */
export function mexericaCalendlyConfig() {
  return {
    get enabled() {
      return !/^(?:0|false|no|off)$/iu.test(optional('MEXERICA_CALENDLY') ?? '')
    },
  }
}
