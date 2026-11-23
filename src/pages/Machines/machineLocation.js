import { ORGANIZATION_KEYS, ORGANIZATION_LEVELS, machineOrganizationPath, pathMatches } from '@/utils/organizationTree'

// A machine's location: its place in the customer's organization (server ADR 0025). The customer's
// filters (customer form, `filters`) are the levels its machines show: the machine form offers each of
// them (all optional), the machine lists filter by them and label a machine with them. The server saves
// the machine at the lowest level picked and returns its whole path (organizationTree.js). When the
// customer's filters change, machines keep their saved place; everything here follows the filters now.

const LINE_LEVEL = ORGANIZATION_LEVELS.find((level) => level.filter === 'line')

// The levels filters name, in hierarchy order
export const levelsOfFilters = (filters) => ORGANIZATION_LEVELS.filter((level) => filters?.includes(level.filter))

// The levels a customer's machine form shows: its filters; a customer without filters keeps the
// optional Line select of before.
export const formLevels = (filters) => (filters?.length ? levelsOfFilters(filters) : [LINE_LEVEL])

// The level a machine is saved at (the lowest of its path), or null
export const savedLevel = (machine) => [...ORGANIZATION_LEVELS].reverse().find((level) => machine?.[level.machineKey] != null) ?? null

// "India › Gujarat › Sanand plant": the machine's names at its customer's levels (the line when the
// customer has no filters). A machine whose place is none of those levels (the customer's filters
// changed since) shows the name of the level it is saved at; '' when it has no place.
export const locationLabel = (machine) => {
  const names = formLevels(machine?.customerFilters)
    .map((level) => machine?.[level.nameKey])
    .filter(Boolean)
  if (names.length) return names.join(' › ')
  const saved = savedLevel(machine)
  return saved ? machine[saved.nameKey] || '' : ''
}

// Every name in the machine's path (search matches any of them)
export const locationNames = (machine) => ORGANIZATION_LEVELS.map((level) => machine?.[level.nameKey]).filter(Boolean)

// Whether the machine has a place at all
export const hasLocation = (machine) => ORGANIZATION_LEVELS.some((level) => machine?.[level.machineKey] != null)

// ---------------------------------------------------------------------------
// Machine form — `location` holds the whole path (every level, '' = none), so a hidden level a
// pick fills in, or a lower place the machine was saved at, is kept and sent.
// ---------------------------------------------------------------------------

export const EMPTY_LOCATION = Object.fromEntries(ORGANIZATION_KEYS.map((key) => [key, '']))

// GET /machines/{id} → form value
export const toLocationValues = (machine) => ({ ...EMPTY_LOCATION, ...machineOrganizationPath(machine) })

// Form value → API body `location` (the server keeps the lowest level)
export const toLocationPayload = (location) => Object.fromEntries(ORGANIZATION_KEYS.map((key) => [key, location?.[key] ? Number(location[key]) : null]))

// The location after clearing level key (a shown level): that level and everything below it go, and
// so do the hidden levels a pick filled in below the lowest shown level still picked, so the machine
// is never saved at a level the customer does not use.
export const clearLocationLevel = (location, levels, key) => {
  const keyIndex = ORGANIZATION_KEYS.indexOf(key)
  const keptShown = levels.map((level) => ORGANIZATION_KEYS.indexOf(level.key)).filter((index) => index < keyIndex && location[ORGANIZATION_KEYS[index]])
  const keepUpTo = Math.max(-1, ...keptShown)
  return Object.fromEntries(ORGANIZATION_KEYS.map((levelKey, index) => [levelKey, index <= keepUpTo ? location[levelKey] : '']))
}

// The location kept up to the lowest shown level picked: drops a saved place that is not one of the
// customer's levels now (its filters changed since), so the machine moves up to what is shown.
export const dropHiddenLowerLevels = (location, levels) => {
  const keepUpTo = Math.max(-1, ...levels.map((level) => ORGANIZATION_KEYS.indexOf(level.key)).filter((index) => location?.[ORGANIZATION_KEYS[index]]))
  return Object.fromEntries(ORGANIZATION_KEYS.map((key, index) => [key, index <= keepUpTo ? location[key] : '']))
}

// The level the location is saved at when it is not one of the levels shown (the customer's filters
// changed since the machine was saved), or null
export const hiddenLowerLevel = (location, levels) => {
  const saved = ORGANIZATION_LEVELS.filter((level) => location?.[level.key]).at(-1)
  return saved && !levels.some((level) => level.key === saved.key) ? saved : null
}

// ---------------------------------------------------------------------------
// Machine lists — the location filter: picks by level key (only one company's machines, since every
// customer has its own levels). Options come from the machines themselves.
// ---------------------------------------------------------------------------

// { [level key]: [{ id, name, count }] } for levels: the values the machines have under the picks
// above, with how many machines each holds
export const locationFilterOptions = (machines, levels, picks) =>
  Object.fromEntries(
    levels.map(({ key, machineKey, nameKey }) => {
      const above = ORGANIZATION_KEYS.slice(0, ORGANIZATION_KEYS.indexOf(key))
      const byId = new Map()
      machines.forEach((machine) => {
        if (machine[machineKey] == null || !pathMatches(machineOrganizationPath(machine), picks, above)) return
        const id = String(machine[machineKey])
        const option = byId.get(id) ?? { id, name: machine[nameKey] || `#${id}`, count: 0 }
        option.count += 1
        byId.set(id, option)
      })
      return [key, [...byId.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))]
    }),
  )

// The picks as chips: [{ level, name }] for each level picked, top-down (names from the machines)
export const locationPickChips = (machines, levels, picks) =>
  levels
    .filter((level) => picks[level.key])
    .map((level) => {
      const machine = machines.find((item) => String(item[level.machineKey]) === picks[level.key])
      return { level, name: machine?.[level.nameKey] || `#${picks[level.key]}` }
    })

// The picks after picking id ('' = all) at level key of the shown `levels`: the levels above take that
// value's path (from a machine that has it), the levels below are cleared. Clearing a level also drops
// the hidden levels its pick had filled in (clearLocationLevel), so nothing filters out of sight.
export const pickLocationFilter = (picks, machines, key, id, levels) => {
  if (!id) return Object.fromEntries(Object.entries(clearLocationLevel(picks, levels, key)).filter(([, value]) => value))
  const next = Object.fromEntries(Object.entries(picks).filter(([levelKey]) => ORGANIZATION_KEYS.indexOf(levelKey) < ORGANIZATION_KEYS.indexOf(key)))
  const machineKey = ORGANIZATION_LEVELS.find((level) => level.key === key).machineKey
  const path = machineOrganizationPath(machines.find((machine) => String(machine[machineKey]) === id))
  ORGANIZATION_KEYS.slice(0, ORGANIZATION_KEYS.indexOf(key) + 1).forEach((levelKey) => {
    if (path[levelKey]) next[levelKey] = path[levelKey]
  })
  return next
}

// Whether the machine lies under every level picked
export const matchesLocationFilter = (machine, picks) => pathMatches(machineOrganizationPath(machine), picks, ORGANIZATION_KEYS)

export const hasLocationPicks = (picks) => Object.values(picks ?? {}).some(Boolean)
