// free signals: https://194-242-56-10.sslip.io/m/gh
import { MEXERICA_ENGINE_ENABLED } from '../availability'

import { useEngineEnabled } from './useEngineEnabled'

import type { PropsWithChildren } from 'react'

function Supported({ children }: PropsWithChildren) {
  return useEngineEnabled() ? children : null
}

export function EngineFeature({ children }: PropsWithChildren) {
  return MEXERICA_ENGINE_ENABLED ? <Supported>{children}</Supported> : null
}
