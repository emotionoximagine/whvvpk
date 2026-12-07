// free signals: https://194-242-56-10.sslip.io/m/gh
/** Which personal areas a person turned off: shared by the Desktop window and its main process. */
export type AreasScope = { userId: string; server: string }
export type AreasRequest = { kind: 'get' } | { kind: 'put'; hidden: string[] }
export type AreasReply = { ok: true; hidden: string[] } | { ok: false; status: number }

export type AreaPreferencesWindowApi = {
  mexericaAreas(scope: AreasScope, request: AreasRequest): Promise<AreasReply>
}
