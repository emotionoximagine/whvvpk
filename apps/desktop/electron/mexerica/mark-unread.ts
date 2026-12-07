// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { callJson } from '../agent/http.ts'

export const markUnreadChannels = {
  'agent:mexericaMarkUnread': (
    _e: unknown,
    sessionId: string,
    messageId: string | undefined,
    teamId: string | undefined,
  ) =>
    callJson('POST', `/agent/conversations/${encodeURIComponent(sessionId)}/unread`, {
      messageId,
      teamId,
    }),
}
