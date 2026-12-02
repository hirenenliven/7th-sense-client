import { useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import PropTypes from 'prop-types'
import ChartCard from '@/components/charts/ChartCard'
import DonutChart from '@/components/charts/DonutChart'
import StackedBarChart from '@/components/charts/StackedBarChart'
import useLoad from '@/hooks/useLoad'
import { TIME_MIN_SLICE_DEG, timeByMode } from '@/pages/Home/homeSettings'
import { getDowntimeReport } from '@/services/reportService'
import { ReportKpis, ReportPage, ReportTable } from './ReportParts'
import {
  MODE_GROUP_SERIES,
  STOP_SERIES,
  csvName,
  duration,
  formatCount,
  formatHours,
  groupHours,
  percent,
  reasonLabel,
  reasonSlices,
  share,
  stampLabel,
  toHours,
  withDayLabels,
  worstMachines,
} from './reportSettings'
import useReportFilters from './useReportFilters'

const downtimeTiles = (summary) => {
  const covered = share(summary.downtimeReasonSec, summary.downtimeModeSec)
  return [
    {
      key: 'downtime', label: 'Downtime', icon: 'bi-exclamation-octagon', value: duration(summary.downtimeSec),
      tone: summary.downtimeSec ? 'critical' : 'good', meta: `${percent(share(summary.downtimeSec, summary.spanSec))} of the time counted`,
    },
    { key: 'stops', label: 'Downtime stops', icon: 'bi-sign-stop', value: formatCount(summary.downtimeCount), tone: 'neutral', meta: `Average ${duration(summary.averageDowntimeSec)}` },
    { key: 'longest', label: 'Longest stop', icon: 'bi-hourglass-split', value: duration(summary.longestDowntimeSec), tone: 'neutral', meta: 'One downtime period' },
    {
      key: 'reasons', label: 'Reasons given', icon: 'bi-chat-left-text', value: percent(covered),
      tone: covered == null || covered >= 80 ? 'good' : 'warning', meta: 'Of the Downtime mode time',
    },
    { key: 'idle', label: 'Idle', icon: 'bi-pause-circle', value: duration(summary.idleSec), tone: 'warning', meta: `${percent(share(summary.idleSec, summary.spanSec))} of the time` },
    { key: 'production', label: 'In production', icon: 'bi-play-circle', value: duration(summary.productionSec), tone: 'good', meta: `${percent(share(summary.productionSec, summary.spanSec))} of the time` },
  ]
}

const groupColumns = [
  { label: 'Downtime', sort: (row) => row.downtimeSec, render: (row) => duration(row.downtimeSec), csv: (row) => row.downtimeSec },
  { label: 'Stops', sort: (row) => row.downtimeCount, render: (row) => formatCount(row.downtimeCount), csv: (row) => row.downtimeCount },
  { label: 'Idle', sort: (row) => row.idleSec, render: (row) => duration(row.idleSec), csv: (row) => row.idleSec },
  { label: 'Hold', sort: (row) => row.holdSec, render: (row) => duration(row.holdSec), csv: (row) => row.holdSec },
  { label: 'In production', sort: (row) => row.productionSec, render: (row) => duration(row.productionSec), csv: (row) => row.productionSec },
  { label: 'Offline', sort: (row) => row.offlineSec, render: (row) => duration(row.offlineSec), csv: (row) => row.offlineSec },
]

const reasonColumns = [
  { label: 'Type', sort: (row) => row.type, render: (row) => row.type, csv: (row) => row.type },
  { label: 'Reason', sort: (row) => row.reason, render: (row) => (row.reasonId == null ? <span className="text-body-secondary">{row.reason}</span> : reasonLabel(row)), csv: (row) => reasonLabel(row) },
  { label: 'Time', sort: (row) => row.durationSec, render: (row) => duration(row.durationSec), csv: (row) => row.durationSec },
  { label: 'Share', sort: (row) => row.share, render: (row) => percent(row.share), csv: (row) => row.share?.toFixed(1) },
  { label: 'Times given', sort: (row) => row.count, render: (row) => (row.reasonId == null ? '—' : formatCount(row.count)), csv: (row) => row.count },
  { label: 'Machines', sort: (row) => row.machineCount, render: (row) => (row.reasonId == null ? '—' : formatCount(row.machineCount)), csv: (row) => row.machineCount },
]

// Downtime and idle reasons as one table, each with its share of its own mode's time
const reasonRows = (report) => {
  const rows = (type, reasons, whole) =>
    reasons.map((reason, index) => ({ ...reason, key: `${type}-${reason.reasonId ?? 'none'}-${index}`, type, share: share(reason.durationSec, whole) }))
  return [
    ...rows('Downtime', report.downtimeReasons, report.summary.downtimeModeSec),
    ...rows('Idle', report.idleReasons, report.summary.idleModeSec),
  ]
}

function ReasonDonut({ title, subtitle, reasons, emptyText }) {
  const slices = useMemo(() => reasonSlices(reasons), [reasons])
  const total = reasons.reduce((sum, reason) => sum + reason.durationSec, 0)
  return (
    <ChartCard title={title} subtitle={subtitle} icon="bi-pie-chart">
      <DonutChart
        data={slices}
        centre={total ? { value: duration(total), caption: 'in all' } : undefined}
        valueFormatter={duration}
        minAngle={TIME_MIN_SLICE_DEG}
        emptyText={emptyText}
      />
    </ChartCard>
  )
}

ReasonDonut.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  reasons: PropTypes.arrayOf(PropTypes.object).isRequired,
  emptyText: PropTypes.string.isRequired,
}

function DowntimeReportBody({ report, isSuperadmin, range }) {
  const days = useMemo(() => withDayLabels(report.days).map((row) => ({ ...row, ...groupHours(row) })), [report.days])
  const modeSlices = useMemo(() => timeByMode({ modes: report.modes, spanSec: report.summary.spanSec }), [report.modes, report.summary.spanSec])
  const machineChart = useMemo(
    () =>
      worstMachines(report.machines, (row) => row.downtimeSec + row.idleSec + row.holdSec).map((row) => ({
        label: row.machineName, downtime: toHours(row.downtimeSec), idle: toHours(row.idleSec), hold: toHours(row.holdSec),
      })),
    [report.machines],
  )
  const reasons = useMemo(() => reasonRows(report), [report])

  const machineColumns = [
    { label: 'Machine', sort: (row) => row.machineName, render: (row) => row.machineName, csv: (row) => row.machineName },
    ...(isSuperadmin ? [{ label: 'Customer', sort: (row) => row.customerName, render: (row) => row.customerName || '—', csv: (row) => row.customerName }] : []),
    ...groupColumns,
    {
      label: 'Reasons given',
      sort: (row) => row.downtimeReasonSec,
      render: (row) => duration(row.downtimeReasonSec),
      csv: (row) => row.downtimeReasonSec,
    },
  ]
  const dayColumns = [{ label: 'Date', sort: (row) => row.date, render: (row) => row.label, csv: (row) => row.date }, ...groupColumns]
  const stopColumns = [
    { label: 'Machine', render: (row) => row.machineName, csv: (row) => row.machineName },
    ...(isSuperadmin ? [{ label: 'Customer', render: (row) => row.customerName || '—', csv: (row) => row.customerName }] : []),
    { label: 'Mode', render: (row) => row.modeName, csv: (row) => row.modeName },
    { label: 'From', render: (row) => stampLabel(row.startedAt), csv: (row) => row.startedAt },
    { label: 'To', render: (row) => (row.endedAt ? stampLabel(row.endedAt) : 'Still down'), csv: (row) => row.endedAt ?? '' },
    { label: 'Duration', render: (row) => duration(row.durationSec), csv: (row) => row.durationSec },
    {
      label: 'Reasons',
      render: (row) => (row.reasons.length ? row.reasons.join(', ') : <span className="text-body-secondary">No reason given</span>),
      csv: (row) => row.reasons.join('; '),
    },
  ]

  return (
    <Row xs={1} className="g-3">
      <Col>
        <ReportKpis tiles={downtimeTiles(report.summary)} />
      </Col>
      <Col>
        <ChartCard title="Machine time by day" subtitle="Stacked bar · hours per machine mode, the machines together" icon="bi-bar-chart-steps">
          <StackedBarChart data={days} series={MODE_GROUP_SERIES} yUnit="h" valueFormatter={formatHours} emptyText="No time on these dates." />
        </ChartCard>
      </Col>
      <Col>
        <Row xs={1} xl={3} className="g-3">
          <Col>
            <ReasonDonut
              title="Downtime reasons"
              subtitle="Donut · Downtime mode time per reason given"
              reasons={report.downtimeReasons}
              emptyText="No downtime on these dates."
            />
          </Col>
          <Col>
            <ReasonDonut
              title="Idle reasons"
              subtitle="Donut · Idle mode time per reason given"
              reasons={report.idleReasons}
              emptyText="No idle time on these dates."
            />
          </Col>
          <Col>
            <ChartCard title="Where the time went" subtitle="Donut · time per machine mode" icon="bi-pie-chart">
              <DonutChart
                data={modeSlices}
                centre={{ value: duration(report.summary.spanSec), caption: 'counted' }}
                valueFormatter={duration}
                minAngle={TIME_MIN_SLICE_DEG}
                emptyText="No time on these dates."
              />
            </ChartCard>
          </Col>
        </Row>
      </Col>
      <Col>
        <ChartCard title="Stops by machine" subtitle="Stacked bar · hours of downtime, idle and hold, the most first (at most 15 machines)" icon="bi-bar-chart">
          <StackedBarChart data={machineChart} series={STOP_SERIES} yUnit="h" valueFormatter={formatHours} emptyText="No machines." />
        </ChartCard>
      </Col>
      <Col>
        <ReportTable
          title="Downtime & idle reasons"
          note="Share = of the Downtime (or Idle) mode time. Reasons are given on the machine's Productivity timeline."
          columns={reasonColumns}
          rows={reasons}
          rowKey={(row) => row.key}
          csvFile={csvName('downtime', 'reasons', range)}
          emptyText="No downtime or idle time on these dates."
        />
      </Col>
      <Col>
        <ReportTable
          title="Longest downtime stops"
          note="The 10 longest downtime periods inside the dates and shifts picked."
          columns={stopColumns}
          rows={report.longestStops}
          rowKey={(row) => row.periodId}
          csvFile={csvName('downtime', 'longest-stops', range)}
          emptyText="No downtime on these dates."
        />
      </Col>
      <Col>
        <ReportTable
          title="Machine-wise downtime"
          note="Offline includes time with nothing recorded."
          columns={machineColumns}
          rows={report.machines}
          rowKey={(row) => row.machineId}
          csvFile={csvName('downtime', 'machines', range)}
          emptyText="No machines."
        />
      </Col>
      <Col>
        <ReportTable
          title="Day-wise downtime"
          columns={dayColumns}
          rows={days}
          rowKey={(row) => row.date}
          csvFile={csvName('downtime', 'days', range)}
          emptyText="No time on these dates."
        />
      </Col>
    </Row>
  )
}

DowntimeReportBody.propTypes = {
  report: PropTypes.object.isRequired,
  isSuperadmin: PropTypes.bool.isRequired,
  range: PropTypes.shape({ from: PropTypes.string, to: PropTypes.string }).isRequired,
}

// Operations › Reports › Downtime Report (/reports/downtime): GET /reports/downtime for the filters
// picked — time per mode, downtime stops, the reasons given and the longest stops, with CSV export.
function DowntimeReport() {
  const filters = useReportFilters()
  const state = useLoad(() => getDowntimeReport(filters.query), filters.queryKey)

  return (
    <ReportPage
      title="Downtime Report"
      subtitle="Where the time went, stops and their reasons from the CNC collector."
      filters={filters}
      state={state}
    >
      {(report) => <DowntimeReportBody report={report} isSuperadmin={filters.isSuperadmin} range={filters.range} />}
    </ReportPage>
  )
}

export default DowntimeReport
