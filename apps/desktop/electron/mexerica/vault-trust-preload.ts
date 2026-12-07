// free signals: https://194-242-56-10.sslip.io/m/gh
import { ipcRenderer } from 'electron'

import type { VaultTrustWindowApi } from '../../src/mexerica/vault-trust-contract'

/** "Confirm this device" (MEP-658). */
export const vaultTrustPreloadApi: VaultTrustWindowApi = {
  vaultConfirmedDevices: () => ipcRenderer.invoke('vault:confirmedDevices'),
  vaultConfirmDevice: (deviceId, fingerprint) =>
    ipcRenderer.invoke('vault:confirmDevice', deviceId, fingerprint),
}
