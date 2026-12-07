// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
// Built-in skills the runtime does not install: each one waits until it names the product as
// Mexerica and reaches an account only through an explicit grant to that account and Bot.
const WITHHELD = new Set(['teable'])

export function offersSkillFile(file: { relPath: string }): boolean {
  return !WITHHELD.has(file.relPath.split('/', 1)[0] ?? '')
}
