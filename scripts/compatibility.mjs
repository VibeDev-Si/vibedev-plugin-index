/** Check the candidate catalog with the Desktop stable-first rule, including prerelease hosts. */
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import semver from 'semver'
import { parse } from 'yaml'
import { dshSatisfies } from './lib/manifest.mjs'

export function selectedVersion(versions, host) {
  const hasStable = versions.some(item => semver.prerelease(item.version) === null)
  return [...versions].sort((a, b) => semver.rcompare(a.version, b.version))
    .find(item => (!hasStable || semver.prerelease(item.version) === null)
      && (item.engines?.dsh === undefined || dshSatisfies(host, item.engines.dsh)))?.version
}

export function verifyHosts(index, floors) {
  const report = {}
  const errors = []
  for (const [host, minimums] of Object.entries(floors)) {
    const defaults = Object.fromEntries(index.plugins.map(plugin => [plugin.name, selectedVersion(plugin.versions, host)]))
    report[host] = defaults
    for (const [name, floor] of Object.entries(minimums)) {
      if (!defaults[name] || semver.lt(defaults[name], floor)) {
        errors.push([host, name, 'requires at least', floor, 'got', defaults[name] ?? 'none'].join(' '))
      }
    }
  }
  return { report, errors }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const index = JSON.parse(readFileSync('dist/index.json', 'utf8'))
  const floors = JSON.parse(readFileSync(new URL('./compatibility.json', import.meta.url), 'utf8'))
  const target = parse(readFileSync('plugins.yml', 'utf8')).target.dsh
  if (!floors[target]) throw new Error('Record expected default versions for DSH ' + target)
  const { report, errors } = verifyHosts(index, floors)
  // Show the next RC as a forecast only. A strict package must supply a matching build.
  const prerelease = semver.prerelease(target)
  if (prerelease?.[0] === 'rc') {
    const forecast = semver.inc(target, 'prerelease', 'rc')
    report[forecast + ' (forecast)'] = verifyHosts(index, { [forecast]: {} }).report[forecast]
  }
  for (const [host, defaults] of Object.entries(report)) {
    const missing = Object.keys(defaults).filter(name => !defaults[name])
    console.log(host, (index.plugins.length - missing.length) + '/' + index.plugins.length, missing.join(' '))
  }
  for (const error of errors) console.error(error)
  if (errors.length) process.exitCode = 1
}
