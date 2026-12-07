// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { locale } from '../../i18n'

const dateFormat = new Intl.DateTimeFormat(locale, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export const localExpiration = (date: number) => dateFormat.format(date)
