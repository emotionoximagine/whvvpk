// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Who reacted with one emoji: people by user id, agents by session id. */
export type AgentMessageReaction = {
  emoji: string
  by: { type: 'user' | 'agent'; id: string; name: string }[]
}
