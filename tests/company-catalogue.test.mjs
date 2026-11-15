import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

test('company catalogue covers ten models and distinguishes mains power', () => {
  const catalogue = JSON.parse(readFileSync('content/catalogues/company-profile.json', 'utf8'))
  assert.equal(catalogue.length, 10)
  assert.equal(new Set(catalogue.map((item) => item.id)).size, 10)
  for (const item of catalogue) {
    assert.ok(item.name.en && item.name.ru && item.spec.en && item.spec.ru)
    assert.ok(existsSync(`public${item.image}`), item.image)
  }
  assert.match(catalogue.find((item) => item.id === 'high-mast').spec.en, /mains/i)
  assert.ok(existsSync('public/downloads/jiazun-company-profile-en.pdf'))
})
