// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import assert from 'node:assert/strict'
import { test } from 'node:test'

import { iconMigrationArea, solidIconFiles } from './solidIconMigration.ts'

test('navigation UI icons stay Lucide-only', () => {
  assert.deepEqual(
    solidIconFiles().filter((path) => iconMigrationArea(path) === 'navigation'),
    [],
  )
})
