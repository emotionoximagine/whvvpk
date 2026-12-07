// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { AppError } from '@/lib/errors'

import { CLOUD_FEDERATION_UNAVAILABLE, mexericaCloudFederation } from './cloud-federation'

export function requireCloudFederation(): void {
  if (!mexericaCloudFederation.enabled)
    throw new AppError(403, 'connector_unavailable', CLOUD_FEDERATION_UNAVAILABLE)
}
