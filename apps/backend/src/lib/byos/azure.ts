// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export { generateAksKubeconfig, listAksClusters } from './azure/aks'
export {
  AZURE_GUID_PATTERN,
  assumeAzureViaOidc,
  azureOidcConfigured,
  azureOidcInfo,
  verifyAzureBinding,
} from './azure/core'
export type { AzureHandle, AzureIdentity } from './azure/core'
export { listAzureRoleAssignments } from './azure/rbac-read'
export type { AzureRoleAssignment } from './azure/rbac-read'
