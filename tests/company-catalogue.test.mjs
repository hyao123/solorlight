import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

const catalogue = JSON.parse(readFileSync('content/catalogues/company-profile.json', 'utf8'))

test('the ten PDF products have distinct detail routes, bilingual copy, and source images', () => {
  assert.equal(catalogue.length, 10)
  assert.equal(new Set(catalogue.map((item) => item.slug)).size, 10)
  for (const item of catalogue) {
    assert.match(item.slug, /^[a-z]+(?:-[a-z]+)*$/)
    for (const key of ['name', 'description', 'applications']) {
      assert.ok(item[key].en && item[key].ru, item.slug)
    }
    assert.ok(existsSync(`public${item.image}`), item.image)
  }
  assert.ok(existsSync('public/downloads/jiazun-company-profile-en.pdf'))
})

test('the latest wall-mount and high-mast specs stay separate from older solar configurations', () => {
  const wall = catalogue.find((item) => item.id === 'wall')
  const mast = catalogue.find((item) => item.id === 'high-mast')
  assert.match(wall.specs.solarPanel.en, /80 W/)
  assert.match(wall.specs.cct, /6500 K/)
  assert.match(mast.specs.supply.en, /mains/i)
  assert.equal(mast.specs.battery, undefined)
  assert.equal(mast.specs.runtime, undefined)
})
