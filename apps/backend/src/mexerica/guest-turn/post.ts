// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { postAsAgent, wakeChannelAgents } from '@/lib/agent/channel-chat'
import type { noteReplyFailed } from '@/lib/agent/reply-failed'

type ChatHooks = {
  post: typeof postAsAgent
  wake: (...args: Parameters<typeof wakeChannelAgents>) => Promise<unknown>
  failed: typeof noteReplyFailed
}

let hooks: ChatHooks | undefined

/** channel-chat hands these over when it loads, so the guest turn needs no import of it. */
export function installGuestChat(given: ChatHooks) {
  hooks = given
}

export function guestChatHooks(): ChatHooks {
  if (!hooks) throw new Error('The chat is not ready yet.')

  return hooks
}
