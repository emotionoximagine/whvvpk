// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { anthropicChatRetirement } from '../../../shared/mexerica/anthropic-retirement.ts'

export function isRetiredAnthropicChat(model: string, now: string): boolean {
  return anthropicChatRetirement(model, now)?.retired === true
}
