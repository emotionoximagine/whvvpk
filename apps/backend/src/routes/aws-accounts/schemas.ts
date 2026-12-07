// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod'

import { cloudRegionSchema } from '@/lib/byos/cloud-region'

export const optionalRegionQuerySchema = z.object({
  region: cloudRegionSchema.optional(),
})
