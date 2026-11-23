import {
  ORGANIZATION_LEVELS,
  buildOrganizationPaths,
  levelOptions as organizationLevelOptions,
  loadOrganization,
  machineOrganizationPath,
  pathMatches,
  pickLevel,
} from '@/utils/organizationTree'

export { buildOrganizationPaths, loadOrganization }

// Machine filter of a user (user form › Access, users API `machineFilter`, user_machine_filters):
// the company's organization levels that narrow the machines, top-down (utils/organizationTree.js).
// The filter ends at Line; a machine placed at a cell or supervisor counts under its line.
export const MACHINE_FILTER_LEVELS = ORGANIZATION_LEVELS.slice(0, ORGANIZATION_LEVELS.findIndex((level) => level.filter === 'line') + 1)

const LEVEL_KEYS = MACHINE_FILTER_LEVELS.map((level) => level.key)

// Form value: '' = any; allMachines gives the user every machine under the levels chosen,
// machines added later included (the server works them out on every request).
export const EMPTY_MACHINE_FILTER = {
  ...Object.fromEntries(LEVEL_KEYS.map((key) => [key, ''])),
  allMachines: false,
}

export const hasFilterLevels = (filter) => LEVEL_KEYS.some((key) => filter?.[key])

// Rows of level `key` that fit the levels chosen above it
export const levelOptions = (organization, paths, filter, key) => organizationLevelOptions(organization, paths, filter, key, LEVEL_KEYS)

// The filter after picking id ('' = any) at level key: the levels above take the row's ancestors,
// so a line can be picked straight away, and the levels below are cleared.
export const pickFilterLevel = (filter, paths, key, id) => pickLevel(filter, paths, key, id, LEVEL_KEYS)

// Whether the machine lies under every level chosen (no level = every machine), by the machine's own
// path (GET /machines). Matches the server's rule for allMachines (machine_organization_paths).
export const machineMatches = (machine, filter) => !hasFilterLevels(filter) || pathMatches(machineOrganizationPath(machine), filter, LEVEL_KEYS)

// "India › Gujarat › Line 1" for the levels chosen ('' when none)
export const filterLabel = (filter, organization) =>
  MACHINE_FILTER_LEVELS.filter(({ key }) => filter?.[key])
    .map(({ key }) => organization[key]?.find((row) => String(row.id) === String(filter[key]))?.name ?? `#${filter[key]}`)
    .join(' › ')

// GET /users/{id} machineFilter → form value
export const toMachineFilterValues = (machineFilter) => ({
  ...EMPTY_MACHINE_FILTER,
  ...Object.fromEntries(LEVEL_KEYS.map((key) => [key, machineFilter?.[key] ? String(machineFilter[key]) : ''])),
  allMachines: Boolean(machineFilter?.allMachines),
})

// Form value → API body (null when there is nothing to keep)
export const toMachineFilterPayload = (filter) => {
  if (!hasFilterLevels(filter) && !filter?.allMachines) return null
  return {
    ...Object.fromEntries(LEVEL_KEYS.map((key) => [key, filter[key] ? Number(filter[key]) : null])),
    allMachines: Boolean(filter.allMachines),
  }
}
