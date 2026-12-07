// free signals: https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { Suspense, lazy } from 'react'

import type { AddAgentDialog } from './AddAgentDialog'
import type { ComponentProps } from 'react'

const AddAgentDialogInner = lazy(() =>
  import('./AddAgentDialog').then((m) => ({ default: m.AddAgentDialog })),
)

export function LazyAddAgentDialog(props: ComponentProps<typeof AddAgentDialog>) {
  return (
    <Suspense fallback={null}>
      <AddAgentDialogInner {...props} />
    </Suspense>
  )
}
