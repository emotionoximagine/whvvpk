// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { publishedProfile } from '../../../../shared/mexerica/model-profile/index.ts'

import type { ImageOperation } from './provider-contract.ts'

export function publishedImageOperation(
  provider: 'xai' | 'google' | 'meta',
  channel: 'images' | 'generate-content',
  model: string,
  operation: ImageOperation,
) {
  return (
    publishedProfile({
      provider,
      channel,
      model,
      operation: operation === 'create' ? 'generate' : 'edit',
    })?.published.status === 'yes'
  )
}
