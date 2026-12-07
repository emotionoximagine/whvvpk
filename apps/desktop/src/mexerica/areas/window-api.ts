// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { AreaPreferencesWindowApi } from '../../../../../packages/personal-areas/src/areas'
import type { PersonalNotesWindowApi } from '../personal-notes/contract'
import type { PersonalPeopleWindowApi } from '../personal-people/contract'
import type { PersonalTasksWindowApi } from '../personal-tasks/contract'

/** The bridge calls behind a person's own areas and the switches that hide them. */
export type PersonalAreasWindowApi = PersonalTasksWindowApi &
  PersonalPeopleWindowApi &
  PersonalNotesWindowApi &
  AreaPreferencesWindowApi
