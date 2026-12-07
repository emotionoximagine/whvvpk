// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { automationOfferField } from '../trigger-editor/automationAction.ts'

import { toolRiskField } from './tool-risk.ts'

/** What an approval request says about its call, each read with care. */
export const approvalMarks = (call: { risk?: unknown; automation?: unknown } | undefined) => ({
  ...toolRiskField(call?.risk),
  ...automationOfferField(call?.automation),
})
