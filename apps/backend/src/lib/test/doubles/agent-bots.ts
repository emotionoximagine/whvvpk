// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { mock } from 'bun:test'

import * as actual from '@/lib/agent/bots'

import { buildDouble, makeInstaller } from '../double-registry'

const double = buildDouble('@/lib/agent/bots', actual)

await mock.module('@/lib/agent/bots', () => double)

export const useAgentBots = makeInstaller<typeof actual>('@/lib/agent/bots')
