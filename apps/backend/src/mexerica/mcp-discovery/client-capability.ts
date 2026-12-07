// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { config } from '@/config'

import type { AuthVariables } from '@/middleware/auth'

export function catalogSignIn(
  auth: Pick<
    AuthVariables,
    'sessionId' | 'cliToken' | 'agentRun' | 'previewConversationOwnerUserId'
  >,
  requested: boolean,
) {
  if (
    !config.localStack ||
    !requested ||
    !auth.sessionId ||
    auth.cliToken ||
    auth.agentRun ||
    auth.previewConversationOwnerUserId
  )
    return

  return auth.sessionId
}
