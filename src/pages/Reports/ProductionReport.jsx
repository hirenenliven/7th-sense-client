import { useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import PropTypes from 'prop-types'
import BarLineChart from '@/components/charts/BarLineChart'
import ChartCard from '@/components/charts/ChartCard'
import useLoad from '@/hooks/useLoad'
import { UNFINISHED_WARNING, hourLabel, unfinishedRate } from '@/pages/Home/homeSettings'
import { formatCycle } from '@/pages/Productivity/productivitySettings'
import { getProductionReport } from '@/services/reportService'
import { ReportKpis, ReportPage, ReportTable } from './ReportParts'
import {
  HOUR_BARS,
  HOUR_LINES,
  PRODUCTION_BARS,
  PRODUCTION_LINES,
  csvName,
  formatCount,
  percent,
  planAttainment,
  withDayLabels,
  worstMachines,
} from './reportSettings'
import useReportFilters from './useReportFilters'

const cycleTime = (seconds) => (seconds ? formatCycle(seconds) : '—')
const count = (value) => (value == null ? '—' : formatCount(value))

const productionTiles = (summary) => {
  const unfinished = unfinishedRate(summary)
  const attainment = planAttainment(summary)
  return [
    { key: 'completed', label: 'Completed cycles', icon: 'bi-check2-circle', value: formatCount(summary.completedCount), tone: 'good', meta: `${formatCount(summary.cycleCount)} started` },
    {
      key: 'unfinished', label: 'Unfinished', icon: 'bi-x-circle', value: formatCount(summary.unfinishedCount),
      tone: unfinished != null && unfinished >= UNFINISHED_WARNING ? 'warning' : 'neutral', meta: `${percent(unfinished)} of the closed cycles`,
    },
    { key: 'parts', label: 'Parts counted', icon: 'bi-box-seam', value: formatCount(summary.partsMade), tone: 'info', meta: 'From the controller part counter' },
    { key: 'planned', label: 'Planned quantity', icon: 'bi-calendar-check', value: count(summary.plannedQuantity), tone: 'neutral', meta: summary.plannedQuantity == null ? 'No jobs scheduled' : 'Production schedules' },
    {
      key: 'attainment', label: 'Plan attainment', icon: 'bi-bullseye', value: percent(attainment),
      tone: attainment == null ? 'neutral' : attainment >= 100 ? 'good' : 'warning', meta: 'Completed cycles / planned qty',
    },
    { key: 'cycle', label: 'Average cycle', icon: 'bi-stopwatch', value: cycleTime(summary.averageCycleSec), tone: 'neutral', meta: 'Completed cycles' },
  ]
}

const countColumns = [
  { label: 'Started', sort: (row) => row.cycleCount, render: (row) => formatCount(row.cycleCount), csv: (row) => row.cycleCount },
  { label: 'Completed', sort: (row) => row.completedCount, render: (row) => formatCount(row.completedCount), csv: (row) => row.completedCount },
  { label: 'Unfinished', sort: (row) => row.unfinishedCount, render: (row) => formatCount(row.unfinishedCount), csv: (row) => row.unfinishedCount },
  { label: 'Parts', sort: (row) => row.partsMade, render: (row) => formatCount(row.partsMade), csv: (row) => row.partsMade },
  { label: 'Avg. cycle', sort: (row) => row.averageCycleSec || null, render: (row) => cycleTime(row.averageCycleSec), csv: (row) => row.averageCycleSec },
]
const planColumns = [
  { label: 'Planned qty', sort: (row) => row.plannedQuantity, render: (row) => count(row.plannedQuantity), csv: (row) => row.plannedQuantity ?? '' },
  { label: 'Attainment', sort: (row) => planAttainment(row), render: (row) => percent(planAttainment(row)), csv: (row) => planAttainment(row)?.toFixed(1) ?? '' },
]

function ProductionReportBody({ report, isSuperadmin, range }) {
  const days = useMemo(() => withDayLabels(report.days), [report.days])
  const hours = useMemo(() => report.hours.map((row) => ({ ...row, label: hourLabel(row.hour) })), [report.hours])
  const machineChart = useMemo(
    () => worstMachines(report.machines, (row) => row.cycleCount).map((row) => ({ ...row, label: row.machineName })),
    [report.machines],
  )

  const machineColumns = [
    { label: 'Machine', sort: (row) => row.machineName, render: (row) => row.machineName, csv: (row) => row.machineName },
    ...(isSuperadmin ? [{ label: 'Customer', sort: (row) => row.customerName, render: (row) => row.customerName || '—', csv: (row) => row.customerName }] : []),
    ...countColumns,
    ...planColumns,
  ]
  const partColumns = [
    {
      label: 'Part / program',
      sort: (row) => row.partName || row.programName,
      render: (row) =>
        row.partId == null ? (
          <span>
            <span className="text-body-secondary">No part · </span>
            {row.programName || '—'}
          </span>
        ) : (
          row.partName
        ),
      csv: (row) => row.partName || row.programName,
    },
    { label: 'Process', sort: (row) => row.processName, render: (row) => row.processName || '—', csv: (row) => row.processName },
    { label: 'Program', sort: (row) => row.programName, render: (row) => row.programName || '—', csv: (row) => row.programName },
    { label: 'Machines', sort: (row) => row.machineCount, render: (row) => formatCount(row.machineCount), csv: (row) => row.machineCount },
    ...countColumns,
    { label: 'Standard', sort: (row) => row.standardCycleSec, render: (row) => cycleTime(row.standardCycleSec), csv: (row) => row.standardCycleSec ?? '' },
  ]
  const shiftColumns = [{ label: 'Shift', sort: (row) => row.shiftName, render: (row) => row.shiftName, csv: (row) => row.shiftName }, ...countColumns]
  const dayColumns = [{ label: 'Date', sort: (row) => row.date, render: (row) => row.label, csv: (row) => row.date }, ...countColumns, ...planColumns]

  return (
    <Row xs={1} className="g-3">
      <Col>
        <ReportKpis tiles={productionTiles(report.summary)} />
      </Col>
      <Col>
        <ChartCard title="Production by day" subtitle="Stacked bars · completed and unfinished cycles; lines · planned qty and parts counted" icon="bi-bar-chart">
          <BarLineChart data={days} bars={PRODUCTION_BARS} lines={PRODUCTION_LINES} stacked valueFormatter={count} emptyText="No cycles on these dates." />
        </ChartCard>
      </Col>
      <Col>
        <Row xs={1} xl={2} className="g-3">
          <Col>
            <ChartCard title="Production by hour" subtitle="Bars · completed cycles by the hour they ended, every day together" icon="bi-clock">
              <BarLineChart data={hours} bars={HOUR_BARS} lines={HOUR_LINES} valueFormatter={count} emptyText="No completed cycles." />
            </ChartCard>
          </Col>
          <Col>
            <ChartCard title="Production by machine" subtitle="Stacked bars · the most cycles first, at most 15 machines" icon="bi-cpu">
              <BarLineChart data={machineChart} bars={PRODUCTION_BARS} lines={[]} stacked valueFormatter={count} emptyText="No machines." />
            </ChartCard>
          </Col>
        </Row>
      </Col>
      <Col>
        <ReportTable
          title="Machine-wise production"
          note="Cycles started in the dates and shifts picked. Attainment = completed cycles / planned qty."
          columns={machineColumns}
          rows={report.machines}
          rowKey={(row) => row.machineId}
          csvFile={csvName('production', 'machines', range)}
          emptyText="No machines."
        />
      </Col>
      <Col>
        <ReportTable
          title="Part-wise production"
          note="The part process each cycle was matched to when it started; cycles without one are grouped by program."
          columns={partColumns}
          rows={report.parts}
          rowKey={(row) => `${row.partId ?? 'program'}-${row.processName}-${row.programName}`}
          csvFile={csvName('production', 'parts', range)}
          emptyText="No cycles on these dates."
        />
      </Col>
      <Col>
        <ReportTable
          title="Shift-wise production"
          note="The shift each cycle was matched to when it started."
          columns={shiftColumns}
          rows={report.shifts}
          rowKey={(row) => row.shiftId ?? 'none'}
          csvFile={csvName('production', 'shifts', range)}
          emptyText="No cycles on these dates."
        />
      </Col>
      <Col>
        <ReportTable
          title="Day-wise production"
          columns={dayColumns}
          rows={days}
          rowKey={(row) => row.date}
          csvFile={csvName('production', 'days', range)}
          emptyText="No days."
        />
      </Col>
    </Row>
  )
}

ProductionReportBody.propTypes = {
  report: PropTypes.object.isRequired,
  isSuperadmin: PropTypes.bool.isRequired,
  range: PropTypes.shape({ from: PropTypes.string, to: PropTypes.string }).isRequired,
}

// Operations › Reports › Production Report (/reports/production): GET /reports/production for the
// filters picked — cycles, parts and plan per day, hour, machine, part process and shift, with CSV export.
function ProductionReport() {
  const filters = useReportFilters()
  const state = useLoad(() => getProductionReport(filters.query), filters.queryKey)

  return (
    <ReportPage
      title="Production Report"
      subtitle="Cycles, parts and plan from the CNC collector and the production schedules."
      filters={filters}
      state={state}
      filterProps={{ programs: state.data?.programs ?? [], showProgram: true }}
    >
      {(report) => <ProductionReportBody report={report} isSuperadmin={filters.isSuperadmin} range={filters.range} />}
    </ReportPage>
  )
}

export default ProductionReport
