// free signals: https://194-242-56-10.sslip.io/m/gh
import { t } from '../../i18n'

import type { PermissionKind } from './automationAction'

export const kindLabel = (kind: PermissionKind) =>
  kind === 'read_folder'
    ? t('Read files in a folder')
    : kind === 'save_folder'
      ? t('Save files in a folder')
      : t('Open a site')
