// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { canMarkUnreadField } from './mark-unread/service'
import { chatRewindFields } from './rewind/chat'

import type { AgentConversation } from '@/lib/agent/db/shared'

/** What this viewer may do in the conversation they opened, beyond what its listing says. */
export async function viewerActionFields(conversation: AgentConversation, viewerId: string) {
  return {
    ...(await canMarkUnreadField(conversation, viewerId)),
    ...(await chatRewindFields(conversation, viewerId)),
  }
}
