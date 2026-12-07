// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function monitorCapability(value: unknown) {
  return (
    value !== null &&
    typeof value === 'object' &&
    'botResourceMonitor' in value &&
    value.botResourceMonitor === 1
  )
}
