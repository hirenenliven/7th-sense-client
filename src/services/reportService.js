import { sharedGet, withQuery, unwrap } from './apiClient'

// Paths are relative to VITE_API_BASE_URL (…/api/v1).
// Operations › Reports (OEE, Downtime, Production), from what the CNC collector recorded for the
// machines the user may read. One request per report. Query: { userId (superadmin: one customer),
// machineIds (none = every active machine), from, to (YYYY-MM-DD, ≤ 31 days), shiftIds, program,
// schedule ('with' = OEE against the scheduled shift time) }; id lists are sent comma-separated.
const PATH = '/reports'

const ids = (list) => (list?.length ? list.join(',') : undefined)

const reportQuery = ({ userId, machineIds, from, to, shiftIds, program, schedule }) => ({
  userId: userId || undefined,
  machineIds: ids(machineIds),
  from,
  to,
  shiftIds: ids(shiftIds),
  program: program || undefined,
  schedule: schedule === 'with' ? 'with' : undefined,
})

// { from, to, serverTime, machineCount, summary (null without planned time), days: [{ date, … }],
// machines: [{ machineId, machineName, customerName, … }], shifts: [{ shiftId, shiftName,
// customerName, … }], programs }; every row has availability, performance, quality, oee (null
// without closed cycles), plannedSec, runSec, completedCount, closedCount
export const getOeeReport = async (query) => unwrap(await sharedGet(withQuery(`${PATH}/oee`, reportQuery(query))))

// { from, to, serverTime, machineCount, summary: { spanSec, productionSec, holdSec, idleSec,
// downtimeSec, offlineSec, downtimeCount, averageDowntimeSec, longestDowntimeSec, downtimeModeSec,
// downtimeReasonSec, idleModeSec, idleReasonSec }, days: [{ date, productionSec, …, downtimeCount }],
// modes: [{ modeId, modeName, durationSec }], machines: [{ machineId, machineName, customerName,
// productionSec, …, downtimeCount, downtimeReasonSec }], downtimeReasons / idleReasons: [{ reasonId
// (null = no reason given), reasonCode, reason, durationSec, count, machineCount }], longestStops:
// [{ machineId, machineName, periodId, modeId, modeName, startedAt, endedAt, durationSec, reasons }] }
export const getDowntimeReport = async (query) =>
  unwrap(await sharedGet(withQuery(`${PATH}/downtime`, reportQuery(query))))

// { from, to, serverTime, machineCount, summary, days: [{ date, … }], hours: [{ hour, partsMade,
// completedCount }], machines: [{ machineId, machineName, customerName, … }], parts: [{ partId,
// partName, processName, programName, standardCycleSec, machineCount, … }], shifts: [{ shiftId,
// shiftName, … }], programs }; counts are { cycleCount, completedCount, unfinishedCount,
// runningCount, partsMade, productionSec, averageCycleSec, plannedQuantity (null without jobs) }
export const getProductionReport = async (query) =>
  unwrap(await sharedGet(withQuery(`${PATH}/production`, reportQuery(query))))
