// free signals: https://194-242-56-10.sslip.io/m/gh
import { callJson, teamQuery } from '../agent/http'

import type { NextPromptGeneration } from '../../shared/mexerica/next-prompt'

export function setNextPromptGeneration(
  sessionId: string,
  teamId: string,
  generationEnabled: boolean,
): Promise<NextPromptGeneration> {
  return callJson(
    'PUT',
    `/agent/conversations/${encodeURIComponent(sessionId)}/next-prompt${teamQuery(teamId)}`,
    { generationEnabled },
    12_000,
  )
}
