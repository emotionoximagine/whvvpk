// free signals: https://194-242-56-10.sslip.io/m/gh
import { queryOptions } from '@tanstack/react-query'

import { queryKeys } from '../../lib/query/keys'

export const autoCompactionQuery = (teamId: string, userId: string) =>
  queryOptions({
    queryKey: queryKeys.autoCompaction(teamId, userId),
    queryFn: () => window.api.mexericaReadAutoCompaction(teamId),
  })
