import { useState } from 'react'
import { Alert, Button, Col, Form, Row, Table } from 'react-bootstrap'
import PropTypes from 'prop-types'
import DateRangePicker from '@/components/common/DateRangePicker'
import Loader from '@/components/common/Loader'
import MultiSelectPicker from '@/components/common/MultiSelectPicker'
import SortableHead from '@/components/common/SortableHead'
import TableNoResults from '@/components/common/TableNoResults'
import TablePagination from '@/components/common/TablePagination'
import { PAGE_SIZES } from '@/constants/app'
import useTableSort from '@/hooks/useTableSort'
import { KpiTile } from '@/pages/Home/HomeCards'
import { MACHINE_NOUN, SCHEDULE_MODES, SHIFT_NOUN } from '@/pages/Productivity/productivitySettings'
import { todayIso } from '@/utils/dateTime'
import { ALL_PROGRAMS, REPORT_DATE_MIN, REPORT_MAX_DAYS, downloadCsv, rangeLabel } from './reportSettings'

// Shared parts of the Reports pages: page shell (header, filters, loading / error), KPI tiles and
// the sortable, paged report table with CSV export.

// Filter panel of a report: Customer (superadmin), Machines, Dates, Shifts, and on demand Program
// and Schedule. Every change loads the report again.
export function ReportFilterPanel({ filters, programs, showProgram = false, showSchedule = false }) {
  const today = todayIso()
  return (
    <section className="ts-filter-panel" aria-label="Report filters">
      <div className="ts-filter-panel-head">
        <div>
          <div className="ts-filter-panel-title">
            <i className="bi bi-funnel text-primary" aria-hidden="true" />
            Filters
          </div>
          <div className="ts-filter-panel-note">
            No machine picked = every active machine of {filters.scopeLabel}. Up to {REPORT_MAX_DAYS} days.
          </div>
        </div>
        <Button variant="link" size="sm" onClick={filters.reset}>
          Reset
        </Button>
      </div>
      <Row className="g-3">
        {filters.isSuperadmin && (
          <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field" controlId="report-customer">
            <Form.Label>
              <i className="bi bi-building" aria-hidden="true" />
              Customer
            </Form.Label>
            <Form.Select
              className={filters.customerId ? 'is-active' : undefined}
              value={filters.customerId}
              onChange={(event) => filters.setCustomerId(event.target.value)}
            >
              <option value="">All customers</option>
              {filters.customers.map((customer) => (
                <option key={customer.value} value={customer.value}>
                  {customer.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        )}
        <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field">
          <Form.Label htmlFor="report-machines">
            <i className="bi bi-cpu" aria-hidden="true" />
            Machines
          </Form.Label>
          <MultiSelectPicker
            id="report-machines"
            options={filters.machineOptions}
            value={filters.machineIds}
            onChange={filters.setMachineIds}
            noun={MACHINE_NOUN}
            placeholder={filters.machinesLoading ? 'Loading machines…' : 'All machines'}
            emptyText="No active machines"
            showPicked={false}
          />
        </Form.Group>
        <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field">
          <Form.Label htmlFor="report-dates">
            <i className="bi bi-calendar-range" aria-hidden="true" />
            Dates
          </Form.Label>
          <DateRangePicker
            id="report-dates"
            value={filters.range}
            onChange={filters.setRange}
            min={REPORT_DATE_MIN}
            max={today}
            maxDays={REPORT_MAX_DAYS}
          />
        </Form.Group>
        <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field">
          <Form.Label htmlFor="report-shifts">
            <i className="bi bi-clock-history" aria-hidden="true" />
            Shifts
          </Form.Label>
          <MultiSelectPicker
            id="report-shifts"
            options={filters.shiftOptions}
            value={filters.shiftIds}
            onChange={filters.setShiftIds}
            noun={SHIFT_NOUN}
            placeholder={filters.shiftScopeKnown ? 'Whole day' : 'Pick a customer first'}
            emptyText={filters.shiftScopeKnown ? 'No shifts' : 'Pick a customer to filter by shift'}
            disabled={!filters.shiftScopeKnown}
            showPicked={false}
          />
        </Form.Group>
        {showProgram && (
          <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field" controlId="report-program">
            <Form.Label>
              <i className="bi bi-file-earmark-code" aria-hidden="true" />
              Program
            </Form.Label>
            <Form.Select
              className={filters.program ? 'is-active' : undefined}
              value={filters.program}
              onChange={(event) => filters.setProgram(event.target.value)}
            >
              <option value={ALL_PROGRAMS}>All programs</option>
              {/* A picked program stays an option while the report reloads */}
              {[...new Set([...(filters.program ? [filters.program] : []), ...programs])].map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        )}
        {showSchedule && (
          <Form.Group as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field" controlId="report-schedule">
            <Form.Label>
              <i className="bi bi-calendar-check" aria-hidden="true" />
              Planned time
            </Form.Label>
            <Form.Select value={filters.schedule} onChange={(event) => filters.setSchedule(event.target.value)}>
              {SCHEDULE_MODES.map((mode) => (
                <option key={mode.value} value={mode.value}>
                  {mode.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        )}
      </Row>
    </section>
  )
}

ReportFilterPanel.propTypes = {
  filters: PropTypes.object.isRequired,
  programs: PropTypes.arrayOf(PropTypes.string),
  showProgram: PropTypes.bool,
  showSchedule: PropTypes.bool,
}

// Page shell: header, filter panel, then the report body once loaded (a refresh error keeps the
// last report and warns)
export function ReportPage({ title, subtitle, filters, state, filterProps, children }) {
  const renderBody = () => {
    if (state.loading) return <Loader text={`Loading ${title.toLowerCase()}…`} />
    if (!state.data) return <Alert variant="danger">{state.error || 'Could not load the report.'}</Alert>
    if (!state.data.machineCount) return <div className="ts-empty">No active machines match these filters.</div>
    return children(state.data)
  }

  return (
    <>
      <header className="ts-page-header">
        <div>
          <div className="ts-eyebrow">Operations · Reports</div>
          <h1>{title}</h1>
          <p className="ts-page-subtitle">
            {rangeLabel(filters.range)} · {filters.scopeLabel}. {subtitle}
          </p>
        </div>
      </header>
      <ReportFilterPanel filters={filters} {...filterProps} />
      {renderBody()}
    </>
  )
}

ReportPage.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string.isRequired,
  filters: PropTypes.object.isRequired,
  state: PropTypes.shape({ data: PropTypes.object, loading: PropTypes.bool, error: PropTypes.string }).isRequired,
  filterProps: PropTypes.object,
  children: PropTypes.func.isRequired,
}

// A row of KPI tiles (Home's KpiTile: { key, label, value, tone, icon, meta })
export function ReportKpis({ tiles }) {
  return (
    <Row xs={2} md={3} xl={6} className="g-3">
      {tiles.map((tile) => (
        <Col key={tile.key}>
          <KpiTile tile={tile} />
        </Col>
      ))}
    </Row>
  )
}

ReportKpis.propTypes = { tiles: PropTypes.arrayOf(PropTypes.object).isRequired }

// Sortable, paged report table: columns [{ label, sort?, render: (row) => node, csv?: (row) =>
// value, className? }]; Export CSV writes every row (sorted) with the columns that have `csv`
export function ReportTable({ title, note, columns, rows, rowKey, csvFile, emptyText }) {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(PAGE_SIZES[0])
  const { sortedRows, sort, onSort } = useTableSort(rows, columns, () => setPage(1))
  const pageRows = sortedRows.slice((page - 1) * pageSize, page * pageSize)
  const csvColumns = columns.filter((column) => column.csv)

  return (
    <section>
      <div className="ts-tab-header">
        <div>
          <h2 className="ts-section-title">{title}</h2>
          {note && <p className="ts-note mb-0">{note}</p>}
        </div>
        {csvFile && (
          <Button variant="outline-secondary" size="sm" disabled={!rows.length} onClick={() => downloadCsv(csvFile, csvColumns, sortedRows)}>
            <i className="bi bi-download me-1" aria-hidden="true" />
            Export CSV
          </Button>
        )}
      </div>
      <div className="ts-table-panel">
        <Table responsive hover className="mb-0">
          <SortableHead columns={columns} sort={sort} onSort={onSort} />
          <tbody>
            {pageRows.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((column) => (
                  <td key={column.label} className={column.className}>
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
            {!pageRows.length && <TableNoResults colSpan={columns.length} message={emptyText} />}
          </tbody>
        </Table>
        {rows.length > 0 && (
          <TablePagination
            page={page}
            pageSize={pageSize}
            totalCount={rows.length}
            onPageChange={setPage}
            onPageSizeChange={(size) => {
              setPageSize(size)
              setPage(1)
            }}
          />
        )}
      </div>
    </section>
  )
}

ReportTable.propTypes = {
  title: PropTypes.string.isRequired,
  note: PropTypes.string,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      sort: PropTypes.func,
      render: PropTypes.func.isRequired,
      csv: PropTypes.func,
      className: PropTypes.string,
    }),
  ).isRequired,
  rows: PropTypes.arrayOf(PropTypes.object).isRequired,
  rowKey: PropTypes.func.isRequired,
  csvFile: PropTypes.string,
  emptyText: PropTypes.string.isRequired,
}
