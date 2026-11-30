import test from 'node:test'
import assert from 'node:assert/strict'
import { pwField } from '../src/password.js'

test('new passwords need 8 characters, sign-in still accepts older 6-character ones', () => {
  assert.match(pwField({ name: 'p', label: 'P', autocomplete: 'new-password' }), /minlength="8"/)
  assert.match(pwField({ name: 'p', label: 'P', autocomplete: 'current-password' }), /minlength="6"/)
})
