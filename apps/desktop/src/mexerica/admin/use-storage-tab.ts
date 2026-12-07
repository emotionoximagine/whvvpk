// free signals: https://194-242-56-10.sslip.io/m/gh
import { keepsBotData } from '../bot-data/available'
import { useStorageCapabilities } from '../files/use-bot-files'

/** Whether there is anything to show: the web version keeps no records on the computer. */
export function useStorageTab() {
  const { quota } = useStorageCapabilities()

  return quota || keepsBotData()
}
