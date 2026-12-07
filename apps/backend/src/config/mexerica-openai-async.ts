// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { bool, optional } from './env'

export function mexericaOpenAIAsyncConfig() {
  return {
    enabled: bool('MEXERICA_OPENAI_ASYNC', true),
    webhookSecret: optional('MEXERICA_OPENAI_ASYNC_WEBHOOK_SECRET'),
  }
}
