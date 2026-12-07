// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** The public model catalog read once a day: what is new, retired and its successor (MEP-1562). */
export function mexericaModelCatalogEnabled(): boolean {
  return bool('MEXERICA_MODEL_CATALOG', true)
}
