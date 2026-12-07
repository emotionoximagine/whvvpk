// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { callJson, teamQuery } from '../../agent/http.ts'

/**
 * The person left or closed a tab the agent showed them: they hand the browser
 * back, and the conversation is woken to carry on, so they need not tell it they
 * are done. Best effort: a missed wake leaves it waiting for their next message.
 */
export function handBack(
  team: string,
  conversation: string,
  tab: number | { surface: 'chrome'; tab: string },
): void {
  callJson(
    'POST',
    `/agent/conversations/${encodeURIComponent(conversation)}/browser/hand-back${teamQuery(team)}`,
    typeof tab === 'number' ? { tab } : tab,
  ).catch(() => {})
}
