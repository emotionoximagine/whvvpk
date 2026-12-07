// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import identity from '../apps/backend/src/mexerica/identity.json' with { type: 'json' }

const prefix = identity.credentialServicePrefix

export const credentialServices = {
  session: `${prefix}.desktop.session`,
  provider: `${prefix}.desktop.provider`,
  vault: `${prefix}.desktop.vault`,
}
