// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { mock } from 'bun:test'

import { buildDouble, makeInstaller } from '../double-registry'

import * as actual from '@/lib/download-handoff-rate-limit'

const double = buildDouble('@/lib/download-handoff-rate-limit', actual)

await mock.module('@/lib/download-handoff-rate-limit', () => double)

export const useDownloadHandoffRateLimit = makeInstaller<typeof actual>(
  '@/lib/download-handoff-rate-limit',
)
