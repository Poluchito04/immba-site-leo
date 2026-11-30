import test from 'node:test'
import assert from 'node:assert/strict'
import { can, rolesTable, ROLES, PERMISSIONS } from '../src/roles.js'

test('role matrix: only members and staff can trade, only the super admin manages administrators', () => {
  assert.equal(can('visitor', 'trade'), false)
  assert.equal(can('pending', 'trade'), false)
  assert.equal(can('member', 'trade'), true)
  assert.equal(can('member', 'moderate'), false)
  assert.equal(can('admin', 'moderate'), true)
  assert.equal(can('admin', 'admins'), false)
  assert.equal(can('super_admin', 'admins'), true)
  assert.equal(can('visitor', 'unknown'), false)
})

test('role table renders one column per role and one row per permission', () => {
  const html = rolesTable((en) => en)
  assert.equal((html.match(/<th>/g) || []).length, ROLES.length + 1)
  assert.equal((html.match(/<tr>/g) || []).length, PERMISSIONS.length + 1)
})
