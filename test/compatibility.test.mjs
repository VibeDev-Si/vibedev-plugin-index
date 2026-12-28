import assert from 'node:assert/strict'
import test from 'node:test'
import { selectedVersion, verifyHosts } from '../scripts/compatibility.mjs'

const host = '0.4.0-rc.1'
const strict = { version: host, engines: { dsh: host } }
const stable = { version: '0.3.1', engines: { dsh: '<0.4.0-0' } }
test('strict release candidates stay pinned to one host', () => {
  assert.equal(selectedVersion([strict], host), host)
  assert.equal(selectedVersion([strict], '0.4.0-rc.2'), undefined)
})
test('an incompatible stable entry still suppresses prerelease recommendations', () => {
  assert.equal(selectedVersion([stable, strict], host), undefined)
  assert.equal(selectedVersion([stable, strict], '0.3.0-rc.1'), stable.version)
})
test('selects the latest compatible version, including guarded ranges', () => {
  const candidate = {version:'0.7.1', engines:{dsh:'>=0.4.0-rc.1 <0.5.0-0'}}
  assert.equal(selectedVersion([{version:'0.1.0'}, stable, candidate], host), '0.7.1')
  assert.equal(selectedVersion([candidate], '0.4.0-alpha.1'), undefined)
})
test('prevent a lost or downgraded recommendation while allowing an upgrade', () => {
  const index = { plugins: [{ name: 'x', versions: [{version:'1.0.1'}] }] }
  assert.deepEqual(verifyHosts(index,{[host]:{x:'1.0.0'}}).errors, [])
  assert.equal(verifyHosts(index,{[host]:{x:'1.0.2',y:'1.0.0'}}).errors.length, 2)
})
