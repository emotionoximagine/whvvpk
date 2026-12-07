// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { BindingShare } from '../lib/bindingShare.ts'
import type { FigmaBindResult, FigmaIntegration } from '../types/figma.ts'

export type WindowFigmaApi = {
  atlasListFigmaIntegrations(teamId: string): Promise<FigmaIntegration[]>
  atlasStartFigmaOAuth(teamId: string, share?: BindingShare): Promise<FigmaBindResult>
  atlasCancelFigmaOAuth(teamId: string): Promise<void>
  atlasUnbindFigmaIntegration(teamId: string, integrationId: string): Promise<void>
}
