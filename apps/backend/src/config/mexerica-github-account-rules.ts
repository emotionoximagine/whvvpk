// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { optional } from './env'

/** GitHub account rules (MEP-1351): on unless `MEXERICA_GITHUB_ACCOUNT_RULES` is 0 or false. Read each time. */
export function mexericaGithubAccountRulesConfig() {
  return {
    get enabled() {
      return !/^(?:0|false)$/iu.test(optional('MEXERICA_GITHUB_ACCOUNT_RULES') ?? '')
    },
  }
}
