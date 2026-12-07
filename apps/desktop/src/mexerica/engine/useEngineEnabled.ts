// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { useQuery } from '@tanstack/react-query'

import { useCurrentUser } from '../../hooks/useCurrentUser'
import { queryClient } from '../../lib/query/client'
import { queryKeys } from '../../lib/query/keys'
import { MEXERICA_ENGINE_ENABLED } from '../availability'

export function useEngineCapability() {
  const user = useCurrentUser()
  const enabled = MEXERICA_ENGINE_ENABLED && Boolean(user?.id)
  const capability = useQuery(
    {
      queryKey: queryKeys.engineEnabled(user?.id),
      queryFn: () => window.api.engineEnabled?.() ?? false,
      enabled,
      staleTime: 15000,
      retry: false,
    },
    queryClient,
  )

  return {
    available: enabled && capability.isSuccess && Object.is(capability.data, true),
    checking: enabled && capability.isLoading,
  }
}

export function useEngineEnabled() {
  return useEngineCapability().available
}
