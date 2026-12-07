// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { WorkspaceRowLinkContext } from './workspaceRowLink'

import type { WorkspaceRowLinkValue } from './workspaceRowLink'
import type { ReactNode } from 'react'

export function WorkspaceRowLinkProvider({
  value,
  children,
}: {
  value: WorkspaceRowLinkValue
  children: ReactNode
}) {
  return (
    <WorkspaceRowLinkContext.Provider value={value}>{children}</WorkspaceRowLinkContext.Provider>
  )
}
