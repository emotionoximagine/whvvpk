// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { credentialSourceOf } from '@/lib/agent/db'
import { isBot } from '@/lib/agent/db/read-state'

/** The Bot a conversation works for: the Bot a Task runs under, or the conversation itself. */
export async function botOf(sessionId: string): Promise<string> {
  const source = await credentialSourceOf(sessionId)

  return source && isBot(source) ? source.sessionId : sessionId
}
