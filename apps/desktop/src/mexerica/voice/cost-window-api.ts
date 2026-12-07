// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Voice cost (MEP-947): the person's month, their cap saved, or a Bot's month. Parsed by the app. */
export type VoiceCostWindowApi = {
  mexericaVoiceCost(target?: { cap: number | null } | { botId: string }): Promise<unknown>
}
