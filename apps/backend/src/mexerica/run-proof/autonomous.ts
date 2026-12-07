// free signals: https://194-242-56-10.sslip.io/m/gh
// The reply of a turn the runtime started on its own, with its receipt first.
import { withoutEmptyTurnSentinel } from '@/lib/claude-code-preview/empty-turn'

import type { observeRunProof } from './observe'
import type { UIMessage } from 'ai'

export type RunProofParts = ReturnType<typeof observeRunProof>['parts']

export const autonomousReplyParts = (
  said: UIMessage['parts'],
  {
    proof,
    interrupted,
    toolError,
  }: { proof?: RunProofParts; interrupted?: unknown; toolError?: string },
): UIMessage['parts'] => [
  ...(proof?.({ continues: Boolean(toolError) }) ?? []),
  ...withoutEmptyTurnSentinel(said),
  ...(interrupted ? [interrupted as UIMessage['parts'][number]] : []),
]
