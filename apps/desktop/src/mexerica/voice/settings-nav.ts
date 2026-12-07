// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AudioLines } from 'lucide-react'

import { t } from '../../i18n/index.ts'

import type { VoiceCapabilities } from './contract'
import type { SettingsNavGroup } from '../../views/settings/settingsNav'

export const VOICE_SETTINGS_SECTION = 'account.voice'

/** Adds Voice to the account settings when the server offers it, or while a saved key remains. */
export function withVoiceSettings(
  groups: SettingsNavGroup[],
  voice: VoiceCapabilities | null,
  savedKeys = false,
): SettingsNavGroup[] {
  if (!voice && !savedKeys) return groups

  return groups.map((group) =>
    group.items.some((item) => item.key === 'account.profile')
      ? {
          ...group,
          items: [
            ...group.items,
            {
              key: VOICE_SETTINGS_SECTION,
              label: t('Voice'),
              icon: AudioLines,
              keywords: [t('Voice call'), t('Read aloud'), 'voice', 'speech'],
            },
          ],
        }
      : group,
  )
}
