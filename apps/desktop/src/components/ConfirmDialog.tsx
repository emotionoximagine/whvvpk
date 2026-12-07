// free signals: https://194-242-56-10.sslip.io/m/gh
import { t } from '../i18n'

import { AppAlertDialog } from './ui/alert-dialog'

import type { ReactNode } from 'react'

type Props = {
  open: boolean
  title: string
  description: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  destructive?: boolean
  icon?: ReactNode
  onConfirm: () => void | Promise<void>
  onClose: () => void
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = t('Confirm'),
  cancelLabel = t('Cancel'),
  destructive,
  icon,
  onConfirm,
  onClose,
}: Props) {
  return (
    <AppAlertDialog
      open={open}
      title={title}
      description={description}
      confirmLabel={confirmLabel}
      cancelLabel={cancelLabel}
      destructive={destructive}
      icon={icon}
      onConfirm={onConfirm}
      onClose={onClose}
    />
  )
}
