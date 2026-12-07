// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Runs the audit's own work after the call's turn, and never lets it throw into the call. */
export function deferAudit(work: () => unknown) {
  setImmediate(() => {
    try {
      void Promise.resolve(work()).catch(() => undefined)
    } catch {
      return
    }
  })
}
