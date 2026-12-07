// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { isMac } from '../../lib/platform.ts'

import { effortStepCombos } from './effortStep.ts'

import type { ShortcutGroup } from '../../lib/shortcutsCatalog'

/** Hides the effort rows from the shortcuts sheet while their shortcuts are turned off. */
export function visibleShortcutGroups(
  groups: ShortcutGroup[],
  effortOn: boolean,
  mac: boolean = isMac,
): ShortcutGroup[] {
  if (effortOn) return groups
  const effortCombos: readonly string[] = effortStepCombos(mac)

  return groups.map((group) => ({
    ...group,
    entries: group.entries.filter(
      (entry) =>
        !(entry.combos.length > 0 && entry.combos.every((combo) => effortCombos.includes(combo))),
    ),
  }))
}
