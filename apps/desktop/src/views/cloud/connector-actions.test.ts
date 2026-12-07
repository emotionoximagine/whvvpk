// free signals: https://194-242-56-10.sslip.io/m/gh
import assert from 'node:assert/strict'
import test from 'node:test'

import { installedConnectorAddAction } from './connector-actions.ts'

test('multi-connection kinds keep a plain Add', () => {
  for (const key of [
    'aws',
    'gcp',
    'azure',
    'cloudflare',
    'github',
    'grafana',
    'mongodb',
  ] as const) {
    assert.deepEqual(installedConnectorAddAction(key), { label: 'Add', mode: 'install' })
  }
})

test('single-app messaging kinds reconfigure or reinstall instead', () => {
  assert.deepEqual(installedConnectorAddAction('slack'), { label: 'Reinstall', mode: 'reinstall' })
  assert.deepEqual(installedConnectorAddAction('lark'), { label: 'Reconfigure', mode: 'reinstall' })
})
