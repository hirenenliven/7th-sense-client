import { getBranches } from '@/services/branchService'
import { getUserCells } from '@/services/userCellService'
import { getUserCities } from '@/services/userCityService'
import { getUserCountries } from '@/services/userCountryService'
import { getUserLines } from '@/services/userLineService'
import { getUserLocations } from '@/services/userLocationService'
import { getUserShops } from '@/services/userShopService'
import { getUserStates } from '@/services/userStateService'
import { getUserSupervisors } from '@/services/userSupervisorService'

// Every level of a company's organization, top-down (Masters › Organization). `key` is the API id
// field and also the field a row of the level below names its parent with (state.userCountryId …
// supervisor.userCellId); `filter` is the customer filter naming the level (customer form, users API
// `filters`); `machineKey` / `nameKey` are the machine fields (GET /machines) with the level's id and
// name in the machine's path (server migration 040); `icon` is the level's Bootstrap icon.
export const ORGANIZATION_LEVELS = [
  { key: 'userCountryId', filter: 'country', icon: 'bi-globe2', label: 'Country', plural: 'countries', machineKey: 'userCountryId', nameKey: 'userCountryName' },
  { key: 'userStateId', filter: 'state', icon: 'bi-map', label: 'State', plural: 'states', machineKey: 'userStateId', nameKey: 'userStateName' },
  { key: 'userCityId', filter: 'city', icon: 'bi-buildings', label: 'City', plural: 'cities', machineKey: 'userCityId', nameKey: 'userCityName' },
  { key: 'branchId', filter: 'branch', icon: 'bi-diagram-3', label: 'Branch', plural: 'branches', machineKey: 'branchId', nameKey: 'branchName' },
  { key: 'userLocationId', filter: 'location', icon: 'bi-geo-alt', label: 'Location', plural: 'locations', machineKey: 'userLocationId', nameKey: 'userLocationName' },
  { key: 'userShopId', filter: 'shop', icon: 'bi-shop', label: 'Shop', plural: 'shops', machineKey: 'userShopId', nameKey: 'userShopName' },
  { key: 'userLineId', filter: 'line', icon: 'bi-distribute-vertical', label: 'Line', plural: 'lines', machineKey: 'lineId', nameKey: 'lineName' },
  { key: 'userCellId', filter: 'cell', icon: 'bi-grid-3x3-gap', label: 'Cell', plural: 'cells', machineKey: 'userCellId', nameKey: 'userCellName' },
  { key: 'userSupervisorId', filter: 'supervisor', icon: 'bi-person-badge', label: 'Supervisor', plural: 'supervisors', machineKey: 'userSupervisorId', nameKey: 'userSupervisorName' },
]

export const ORGANIZATION_KEYS = ORGANIZATION_LEVELS.map((level) => level.key)

// The company's organization as { [level key]: rows }. userId = the company for the superadmin,
// undefined for everyone else (the server uses their own company). Branches are shared master
// data, so only those under the company's cities are kept.
export const loadOrganization = async (userId) => {
  const [countries, states, cities, branches, locations, shops, lines, cells, supervisors] = await Promise.all([
    getUserCountries(userId),
    getUserStates(undefined, userId),
    getUserCities(undefined, userId),
    getBranches(),
    getUserLocations(undefined, userId),
    getUserShops(undefined, userId),
    getUserLines(undefined, userId),
    getUserCells(undefined, userId),
    getUserSupervisors(undefined, userId),
  ])
  const cityIds = new Set(cities.map((city) => city.id))
  return {
    userCountryId: countries,
    userStateId: states,
    userCityId: cities,
    branchId: branches.filter((branch) => cityIds.has(branch.userCityId)),
    userLocationId: locations,
    userShopId: shops,
    userLineId: lines,
    userCellId: cells,
    userSupervisorId: supervisors,
  }
}

// { [level key]: Map(id → path) }: the path of a row is its own id and its ancestors' ids by
// level key (strings, like form values), e.g. a shop's path has userShopId … userCountryId.
export const buildOrganizationPaths = (organization) => {
  const paths = {}
  ORGANIZATION_KEYS.forEach((key, index) => {
    const parentKey = ORGANIZATION_KEYS[index - 1]
    paths[key] = new Map(
      (organization[key] ?? []).map((row) => {
        const parentPath = parentKey ? paths[parentKey].get(String(row[parentKey])) ?? {} : {}
        return [String(row.id), { ...parentPath, [key]: String(row.id) }]
      }),
    )
  })
  return paths
}

// Whether path lies under every level picks names among keys ('' / missing = any)
export const pathMatches = (path, picks, keys) => Boolean(path) && keys.every((key) => !picks[key] || path[key] === picks[key])

// Rows of level `key` that fit the levels picked above it. `keys` are the levels the picks use
// (all of them by default: hidden levels picked through a lower one narrow too).
export const levelOptions = (organization, paths, picks, key, keys = ORGANIZATION_KEYS) => {
  const above = keys.slice(0, keys.indexOf(key))
  return (organization[key] ?? []).filter((row) => pathMatches(paths[key].get(String(row.id)), picks, above))
}

// The picks after picking id ('' = any) at level key: the levels above take the row's ancestors,
// so a low level can be picked straight away, and the levels below (among keys) are cleared.
export const pickLevel = (picks, paths, key, id, keys = ORGANIZATION_KEYS) => {
  const next = { ...picks }
  keys.slice(keys.indexOf(key)).forEach((levelKey) => {
    next[levelKey] = ''
  })
  if (id) Object.assign(next, paths[key].get(id) ?? { [key]: id })
  return next
}

// A machine's path (GET /machines: the level it is saved at and every level above) by level key,
// ids as strings; levels it has none of are left out.
export const machineOrganizationPath = (machine) =>
  Object.fromEntries(
    ORGANIZATION_LEVELS.filter(({ machineKey }) => machine?.[machineKey] != null).map(({ key, machineKey }) => [key, String(machine[machineKey])]),
  )
