// free signals: https://194-242-56-10.sslip.io/m/gh
import { useMethodProposalDock } from './useMethodProposalDock'

import type { ProposalScope } from './useMethodProposalDock'

/** The question of `useMethodProposalDock` where a component fits better than a hook. */
export function MethodProposalDock(props: ProposalScope) {
  return useMethodProposalDock(props)
}
