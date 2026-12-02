import { useMemo } from 'react'
import { Col, Row } from 'react-bootstrap'
import PropTypes from 'prop-types'
import ChartCard from '@/components/charts/ChartCard'
import GroupedBarChart from '@/components/charts/GroupedBarChart'
import LineTrendChart from '@/components/charts/LineTrendChart'
import useLoad from '@/hooks/useLoad'
import { scoreTone } from '@/pages/Home/homeSettings'
import { OEE_DOMAIN, OEE_LIMITS, OEE_SERIES, OEE_TICKS } from '@/pages/Productivity/productivitySettings'
import { getOeeReport } from '@/services/reportService'
import { ReportKpis, ReportPage, ReportTable } from './ReportParts'
import { TONE_TEXT, csvName, duration, formatCount, percent, withDayLabels, worstMachines } from './reportSettings'
import useReportFilters from './useReportFilters'

// The OEE parts of a row as columns: shared by the machine, shift and day tables
const oeeColumns = [
  { label: 'Availability', sort: (row) => row.availability, render: (row) => percent(row.availability), csv: (row) => row.availability },
  { label: 'Performance', sort: (row) => row.performance, render: (row) => percent(row.performance), csv: (row) => row.performance },
  { label: 'Quality', sort: (row) => row.quality, render: (row) => percent(row.quality), csv: (row) => row.quality },
  {
    label: 'OEE',
    sort: (row) => row.oee,
    render: (row) => <span className={`fw-semibold ${TONE_TEXT[scoreTone(row.oee)]}`}>{percent(row.oee)}</span>,
    csv: (row) => row.oee,
  },
  { label: 'Planned', sort: (row) => row.plannedSec, render: (row) => duration(row.plannedSec), csv: (row) => row.plannedSec },
  { label: 'Run time', sort: (row) => row.runSec, render: (row) => duration(row.runSec), csv: (row) => row.runSec },
  {
    label: 'Cycles',
    sort: (row) => row.closedCount,
    render: (row) => `${formatCount(row.completedCount)} / ${formatCount(row.closedCount)}`,
    csv: (row) => `${row.completedCount}/${row.closedCount}`,
  },
]

const oeeTiles = (summary) => [
  { key: 'oee', label: 'OEE', icon: 'bi-speedometer2', value: percent(summary?.oee), tone: scoreTone(summary?.oee), meta: 'Availability × Performance × Quality' },
  { key: 'availability', label: 'Availability', icon: 'bi-clock', value: percent(summary?.availability), tone: scoreTone(summary?.availability), meta: 'Run time / planned time' },
  { key: 'performance', label: 'Performance', icon: 'bi-lightning', value: percent(summary?.performance), tone: scoreTone(summary?.performance), meta: 'Standard time / cycle time' },
  { key: 'quality', label: 'Quality', icon: 'bi-patch-check', value: percent(summary?.quality), tone: scoreTone(summary?.quality), meta: 'Completed / closed cycles' },
  { key: 'run', label: 'Run time', icon: 'bi-play-circle', value: duration(summary?.runSec ?? 0), tone: 'info', meta: `of ${duration(summary?.plannedSec ?? 0)} planned` },
  { key: 'cycles', label: 'Cycles closed', icon: 'bi-arrow-repeat', value: formatCount(summary?.closedCount ?? 0), tone: 'neutral', meta: `${formatCount(summary?.completedCount ?? 0)} completed` },
]

function OeeReportBody({ report, isSuperadmin, range }) {
  const days = useMemo(() => withDayLabels(report.days), [report.days])
  const machineChart = useMemo(
    // The lowest OEE first: the machines to look at
    () => worstMachines(report.machines, (row) => (row.oee == null ? null : 100 - row.oee)).map((row) => ({ ...row, label: row.machineName })),
    [report.machines],
  )
  const shiftChart = useMemo(() => report.shifts.map((row) => ({ ...row, label: row.shiftName })), [report.shifts])

  const machineColumns = [
    { label: 'Machine', sort: (row) => row.machineName, render: (row) => row.machineName, csv: (row) => row.machineName },
    ...(isSuperadmin ? [{ label: 'Customer', sort: (row) => row.customerName, render: (row) => row.customerName || '—', csv: (row) => row.customerName }] : []),
    ...oeeColumns,
  ]
  const shiftColumns = [
    { label: 'Shift', sort: (row) => row.shiftName, render: (row) => row.shiftName, csv: (row) => row.shiftName },
    ...(isSuperadmin ? [{ label: 'Customer', sort: (row) => row.customerName, render: (row) => row.customerName || '—', csv: (row) => row.customerName }] : []),
    ...oeeColumns,
  ]
  const dayColumns = [{ label: 'Date', sort: (row) => row.date, render: (row) => row.label, csv: (row) => row.date }, ...oeeColumns]

  return (
    <Row xs={1} className="g-3">
      <Col>
        <ReportKpis tiles={oeeTiles(report.summary)} />
      </Col>
      <Col>
        <ChartCard title="OEE trend" subtitle="Line · daily %, the machines together, weighted by their time" icon="bi-graph-up">
          <LineTrendChart
            data={days}
            series={OEE_SERIES}
            xKey="label"
            yUnit="%"
            yDomain={OEE_DOMAIN}
            yTicks={OEE_TICKS}
            valueFormatter={percent}
            limits={OEE_LIMITS}
            dots
            size="lg"
            emptyText="No planned time on these dates."
          />
        </ChartCard>
      </Col>
      <Col>
        <Row xs={1} xl={2} className="g-3">
          <Col>
            <ChartCard title="OEE by machine" subtitle="Grouped bars · the lowest OEE first, at most 15 machines" icon="bi-bar-chart">
              <GroupedBarChart
                data={machineChart}
                series={OEE_SERIES}
                xKey="label"
                yUnit="%"
                yDomain={OEE_DOMAIN}
                yTicks={OEE_TICKS}
                valueFormatter={percent}
                emptyText="No machine had planned time."
              />
            </ChartCard>
          </Col>
          <Col>
            <ChartCard title="OEE by shift" subtitle="Grouped bars · the shifts picked, else every active shift" icon="bi-clock-history">
              <GroupedBarChart
                data={shiftChart}
                series={OEE_SERIES}
                xKey="label"
                yUnit="%"
                yDomain={OEE_DOMAIN}
                yTicks={OEE_TICKS}
                valueFormatter={percent}
                emptyText={isSuperadmin && !shiftChart.length ? 'No shifts: pick a customer with shifts.' : 'No shifts with planned time.'}
              />
            </ChartCard>
          </Col>
        </Row>
      </Col>
      <Col>
        <ReportTable
          title="Machine-wise OEE"
          note="Each machine over the dates and shifts picked. Cycles = completed / closed."
          columns={machineColumns}
          rows={report.machines}
          rowKey={(row) => row.machineId}
          csvFile={csvName('oee', 'machines', range)}
          emptyText="No machine had planned time on these dates."
        />
      </Col>
      {report.shifts.length > 0 && (
        <Col>
          <ReportTable
            title="Shift-wise OEE"
            columns={shiftColumns}
            rows={report.shifts}
            rowKey={(row) => row.shiftId}
            csvFile={csvName('oee', 'shifts', range)}
            emptyText="No shift had planned time."
          />
        </Col>
      )}
      <Col>
        <ReportTable
          title="Day-wise OEE"
          columns={dayColumns}
          rows={days}
          rowKey={(row) => row.date}
          csvFile={csvName('oee', 'days', range)}
          emptyText="No planned time on these dates."
        />
      </Col>
    </Row>
  )
}

OeeReportBody.propTypes = {
  report: PropTypes.object.isRequired,
  isSuperadmin: PropTypes.bool.isRequired,
  range: PropTypes.shape({ from: PropTypes.string, to: PropTypes.string }).isRequired,
}

// Operations › Reports › OEE Report (/reports/oee): GET /reports/oee for the filters picked —
// OEE of the machines together, its trend per day, per machine and per shift, with CSV export.
function OeeReport() {
  const filters = useReportFilters()
  const state = useLoad(() => getOeeReport(filters.query), filters.queryKey)

  return (
    <ReportPage
      title="OEE Report"
      subtitle="Availability, performance and quality from the CNC collector."
      filters={filters}
      state={state}
      filterProps={{ programs: state.data?.programs ?? [], showProgram: true, showSchedule: true }}
    >
      {(report) => <OeeReportBody report={report} isSuperadmin={filters.isSuperadmin} range={filters.range} />}
    </ReportPage>
  )
}

export default OeeReport
