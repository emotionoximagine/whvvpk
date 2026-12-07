// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Chain bots (#5893): one CI runner, on one stack and one Desktop app, in this order.
import { botBrowserScenario } from '../bot-browser-scenario.ts'
import { botChatScenarios, createBotScenario } from '../bot-chat-scenarios.ts'
import { botPersonalConnectScenarios } from '../bot-personal-connect-scenarios.ts'
import { chain } from '../chain.ts'
import { botChatDismissScenarios } from '../chat-dismiss-scenarios.ts'
import { runEndTraceScenario } from '../run-end-trace-scenario.ts'
import { signInScenarios } from '../sign-in-scenarios.ts'

chain('bots', [
  ...signInScenarios,
  createBotScenario,
  ...botChatScenarios,
  ...botPersonalConnectScenarios,
  ...botChatDismissScenarios,
  botBrowserScenario,
  runEndTraceScenario,
])
