// free signals: https://194-242-56-10.sslip.io/m/gh
import type { UserInfo } from '../../types'

export type WorkspaceProps = {
  user: UserInfo
  onUserUpdated: (user: UserInfo) => void
  onLogout: () => Promise<void>
}
