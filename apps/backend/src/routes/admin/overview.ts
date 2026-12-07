// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { getAdminOverview } from '@/lib/admin/overview'

import type { AdminVars } from '@/routes/admin/auth'
import type { Hono } from 'hono'

export function registerAdminOverviewRoutes(adminRoutes: Hono<{ Variables: AdminVars }>) {
  adminRoutes.get('/overview', async (c) => c.json(await getAdminOverview()))
}
