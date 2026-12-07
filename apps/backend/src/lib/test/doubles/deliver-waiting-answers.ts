// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { mock } from 'bun:test'

import * as actual from '@/lib/agent/deliver-waiting-answers'

import { buildDouble, makeInstaller } from '../double-registry'

const double = buildDouble('@/lib/agent/deliver-waiting-answers', actual)

await mock.module('@/lib/agent/deliver-waiting-answers', () => double)
export const useDeliverWaitingAnswers = makeInstaller<typeof actual>(
  '@/lib/agent/deliver-waiting-answers',
)
