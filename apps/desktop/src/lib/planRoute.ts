// free signals: https://194-242-56-10.sslip.io/m/gh
export function planNumberFromFilter(filter: string): string | null {
  return /^#?(\d+)$/.exec(filter.trim())?.[1] ?? null
}
