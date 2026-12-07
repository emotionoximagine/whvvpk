// free signals: https://194-242-56-10.sslip.io/m/gh
import { bool } from './env'

/** A team's policy for new team skills: allow, ask an administrator, or block. On unless set to false. */
export function mexericaSkillApprovalConfig() {
  return { enabled: bool('MEXERICA_SKILL_APPROVAL', true) }
}
