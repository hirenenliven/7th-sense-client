import { STATUS_COLORS } from '@/components/charts/chartTheme'
import { MACHINE_MODES } from '@/constants/machines'
import { PRODUCTIVITY_DATE_MIN, formatCount, percent } from '@/pages/Productivity/productivitySettings'
import { PICKER_LOCALE, formatModeDuration, parseIsoDate, shiftIsoDate } from '@/utils/dateTime'

// Settings of Operations › Reports (OEE, Downtime, Production: GET /reports/*).

// Date range: server max dto.ReportMaxDays (31); the pages open on the last 7 days
export const REPORT_MAX_DAYS = 31
export const REPORT_DEFAULT_DAYS = 7
export const REPORT_DATE_MIN = PRODUCTIVITY_DATE_MIN
export const defaultReportRange = (today) => ({ from: shiftIsoDate(today, 1 - REPORT_DEFAULT_DAYS), to: today })

// The by-machine charts show this many machines (the worst first); the tables list every machine
export const REPORT_CHART_MACHINES = 15

export const ALL_PROGRAMS = ''
export const SCHEDULE_WITHOUT = 'without'

const dayFormat = new Intl.DateTimeFormat(PICKER_LOCALE, { day: '2-digit', month: 'short' })
const longDayFormat = new Intl.DateTimeFormat(PICKER_LOCALE, { day: '2-digit', month: 'short', year: 'numeric' })
const stampFormat = new Intl.DateTimeFormat(PICKER_LOCALE, {
  day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
})

// "03 Nov" axis label of a YYYY-MM-DD day
export const dayLabel = (date) => dayFormat.format(parseIsoDate(date))
export const withDayLabels = (rows) => rows.map((row) => ({ ...row, label: dayLabel(row.date) }))
// "03 Nov 2026 – 09 Nov 2026" (one day once)
export const rangeLabel = ({ from, to }) =>
  from === to ? longDayFormat.format(parseIsoDate(from)) : `${longDayFormat.format(parseIsoDate(from))} – ${longDayFormat.format(parseIsoDate(to))}`
export const stampLabel = (value) => (value ? stampFormat.format(new Date(value)) : '—')

export const toHours = (seconds) => Math.round((seconds / 3600) * 100) / 100
export const formatHours = (hours) => `${hours.toFixed(1)} h`
export const duration = (seconds) => (seconds == null ? '—' : formatModeDuration(seconds))
export const share = (part, whole) => (whole > 0 ? (part / whole) * 100 : null)
export { formatCount, percent }

// Bootstrap text colour of a score tone (homeSettings scoreTone: good / warning / critical / neutral)
export const TONE_TEXT = { good: 'text-success', warning: 'text-warning', critical: 'text-danger', neutral: 'text-body-secondary' }

// Mode groups of the time charts (server dto.ModeGroup*), stacked in the MACHINE_MODES order; the
// report rows carry them as <key>Sec
export const MODE_GROUP_SERIES = MACHINE_MODES.map(({ key, label, color, muted }) => ({ key, label, color: STATUS_COLORS[color], muted }))
export const groupHours = (row) =>
  Object.fromEntries(MACHINE_MODES.map(({ key }) => [key, toHours(row[`${key}Sec`] ?? 0)]))

// Stops a machine from producing, worst first: the by-machine downtime chart
export const STOP_SERIES = [
  { key: 'downtime', label: 'Downtime', color: STATUS_COLORS.critical },
  { key: 'idle', label: 'Idle', color: STATUS_COLORS.warning },
  { key: 'hold', label: 'Hold', color: STATUS_COLORS.info },
]

// Reasons donut: a slice per reason, "No reason given" (reasonId null) faded
export const reasonSlices = (reasons) =>
  reasons.map((reason, index) => ({
    key: reason.reasonId == null ? 'none' : `reason-${reason.reasonId}-${index}`,
    label: reasonLabel(reason),
    value: reason.durationSec,
    ...(reason.reasonId == null ? { color: STATUS_COLORS.neutral, muted: true } : {}),
  }))
export const reasonLabel = (reason) => (reason.reasonCode ? `${reason.reasonCode} · ${reason.reason}` : reason.reason)

// Production: completed and unfinished cycles stacked, the plan and the parts counted as lines
export const PRODUCTION_BARS = [
  { key: 'completedCount', label: 'Completed', color: STATUS_COLORS.good },
  { key: 'unfinishedCount', label: 'Unfinished', color: STATUS_COLORS.critical },
]
export const PRODUCTION_LINES = [
  { key: 'plannedQuantity', label: 'Planned qty', dashed: true },
  { key: 'partsMade', label: 'Parts counted' },
]
export const HOUR_BARS = [{ key: 'completedCount', label: 'Completed cycles' }]
export const HOUR_LINES = [{ key: 'partsMade', label: 'Parts counted' }]

// Plan attainment = completed cycles against the planned quantity (the controllers' part counts are
// not reliable yet, as on the Operations Center); null without a plan
export const planAttainment = ({ completedCount, plannedQuantity }) =>
  plannedQuantity ? (completedCount / plannedQuantity) * 100 : null

// Machines with the most of `value` first, at most REPORT_CHART_MACHINES, for a by-machine chart
export const worstMachines = (machines, value) =>
  [...machines].sort((a, b) => (value(b) ?? -1) - (value(a) ?? -1)).slice(0, REPORT_CHART_MACHINES)

// CSV of a report table: columns [{ label, csv: (row) => value }], one line per row
const csvCell = (value) => {
  const text = value == null ? '' : String(value)
  return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text
}

export const downloadCsv = (fileName, columns, rows) => {
  const lines = [columns.map((column) => csvCell(column.label)), ...rows.map((row) => columns.map((column) => csvCell(column.csv(row))))]
  const blob = new Blob([lines.map((line) => line.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.click()
  URL.revokeObjectURL(url)
}

// File name of a report's CSV: "oee-report-machines_2026-11-26_2026-12-02.csv"
export const csvName = (report, table, range) => `${report}-report-${table}_${range.from}_${range.to}.csv`
