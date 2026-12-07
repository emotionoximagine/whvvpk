// free signals: https://194-242-56-10.sslip.io/m/gh
import { Hono } from 'hono'

import { registerDashboardAlertRoutes } from '@/routes/dashboards/alerts'
import { registerDashboardRoutes } from '@/routes/dashboards/dashboards'
import { registerDashboardExecutionRoutes } from '@/routes/dashboards/execution'
import { registerDashboardPanelRoutes } from '@/routes/dashboards/panels'

import type { TeamAuthVariables } from '@/middleware/auth'

export {
  appendScriptVersion,
  serializeDashboard,
  serializePanel,
  serializeSnapshot,
} from '@/routes/dashboards/serialize'

export const nuphosDashboardsRoutes = new Hono<{ Variables: TeamAuthVariables }>()

registerDashboardRoutes(nuphosDashboardsRoutes)
registerDashboardPanelRoutes(nuphosDashboardsRoutes)
registerDashboardExecutionRoutes(nuphosDashboardsRoutes)
registerDashboardAlertRoutes(nuphosDashboardsRoutes)
