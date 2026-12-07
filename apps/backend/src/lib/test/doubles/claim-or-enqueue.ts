// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { mock } from 'bun:test'

import * as actual from '@/routes/agent/claim-or-enqueue'

import { buildDouble, makeInstaller } from '../double-registry'

const double = buildDouble('@/routes/agent/claim-or-enqueue', actual)

await mock.module('@/routes/agent/claim-or-enqueue', () => double)

export const useClaimOrEnqueue = makeInstaller<typeof actual>('@/routes/agent/claim-or-enqueue')
