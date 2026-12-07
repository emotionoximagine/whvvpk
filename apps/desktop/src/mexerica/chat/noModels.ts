// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { SessionConfigOption } from '../../api/session-config-types'

/** An engine that has not listed its models yet: the picker still opens, with none to pick. */
export const NO_MODELS: SessionConfigOption = {
  id: 'model',
  name: 'Model',
  kind: 'model',
  currentValue: '',
  options: [],
}
