// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { SkillApprovalQueue, SkillPolicy } from './contract'

/** New team skill approval on the Skills page, in the Desktop window API. */
export type SkillApprovalWindowApi = {
  mexericaSkillApprovalCapabilities(teamId: string): Promise<SkillPolicy[] | null>
  mexericaSkillApprovalQueue(teamId: string): Promise<SkillApprovalQueue>
  mexericaSkillApprovalPolicy(teamId: string, policy: SkillPolicy): Promise<unknown>
  mexericaSkillApprovalDecide(
    teamId: string,
    decision: 'approve' | 'decline',
    name: string,
    revision: string,
  ): Promise<unknown>
}
