// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { mock } from 'bun:test'

import * as actual from '@/lib/agent/devices/box-usage-history'

import { buildDouble, makeInstaller } from '../double-registry'

const double = buildDouble('@/lib/agent/devices/box-usage-history', actual)

await mock.module('@/lib/agent/devices/box-usage-history', () => double)
export const useBoxUsageHistory = makeInstaller<typeof actual>(
  '@/lib/agent/devices/box-usage-history',
)
