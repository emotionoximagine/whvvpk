// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
// Modified by Guilherme Vasques Ltda for Mexerica. See NOTICE.
import { createWorkspaceTab } from '../../app/workspaceTabFactory.ts'
import { t } from '../../i18n/index.ts'

import type { WorkspaceActions } from '../../app/workspace/store/workspaceStore.ts'

export function openMobileSimulator(actions: WorkspaceActions, teamId: string) {
  actions.openTab(
    {
      ...createWorkspaceTab(teamId),
      active: 'team.mobile-simulator',
      restoredTitle: t('Mobile simulator'),
    },
    { openDock: true },
  )
}
