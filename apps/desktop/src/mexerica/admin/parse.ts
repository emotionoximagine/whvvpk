// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Reading a server answer: a field of the wrong kind reads as zero, empty or nothing. */
export type Json = Record<string, unknown>
export const record = (value: unknown): Json =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Json) : {}
export const num = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : 0
export const str = (value: unknown) => (typeof value === 'string' ? value : '')
export const list = (value: unknown): unknown[] =>
  Array.isArray(value) ? (value as unknown[]) : []
export const MONTH = /^\d{4}-(?:0[1-9]|1[0-2])$/
