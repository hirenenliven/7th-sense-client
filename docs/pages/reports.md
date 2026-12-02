# Reports (OEE, Downtime, Production)

- **Routes:** `/reports/oee` · `/reports/downtime` · `/reports/production` · **Components:** [OeeReport.jsx](../../src/pages/Reports/OeeReport.jsx) · [DowntimeReport.jsx](../../src/pages/Reports/DowntimeReport.jsx) · [ProductionReport.jsx](../../src/pages/Reports/ProductionReport.jsx), all built on [ReportParts.jsx](../../src/pages/Reports/ReportParts.jsx) · **Auth:** protected (every logged-in role) · **Guard/Layout:** `ProtectedRoute` (session) · `MainLayout`
- **Purpose:** Reports over several machines and days (at most 31): what OEE the machines reached, where the time went and why they stopped, and what they produced against the plan. Charts, KPI tiles and sortable tables with CSV export. Read only.
- **Navigation:** Sidebar › Operations → Reports → OEE Report / Downtime Report / Production Report

## On page load / any filter change

```mermaid
sequenceDiagram
  autonumber
  actor User
  participant Page as OeeReport / DowntimeReport / ProductionReport
  participant reportService
  participant API as Go router (/api/v1)
  participant ReportHandler
  participant ReportService
  participant Repos as MachineService · MachineTelemetry / MachineCycle / Shift / ProductionSchedule / MachineModeReason repositories
  participant DB as PostgreSQL
  User->>Page: opens a report (last 7 days, every active machine)
  Page->>Page: useReportFilters(): machines (GET /machines), shifts (GET /shifts once the customer is known)
  Page->>reportService: getOeeReport / getDowntimeReport / getProductionReport(query)
  reportService->>API: GET /api/v1/reports/{oee|downtime|production}?userId&machineIds&from&to&shiftIds&program&schedule
  API->>ReportHandler: GetOEEReport / GetDowntimeReport / GetProductionReport
  ReportHandler->>ReportService: readReportRequest() → dto.ReportRequest.Validate() (≤ 31 days, ≤ 500 machines)
  ReportService->>Repos: loadMachines(): machines the user may read, then per machine its mode periods, cycles, customer shifts
  Repos->>DB: machine_mode_log, machine_cycles, shifts (+ machine_mode_reasons / production_schedule_items)
  ReportService-->>Page: 200 report (summary, days, machines, …)
  Page-->>User: KPI tiles, charts, tables
```

**Steps**

1. [useReportFilters.js](../../src/pages/Reports/useReportFilters.js): Customer (superadmin only, `useOrgUser().users`; "All customers" = every machine), Machines (active machines of that scope from `getMachines(userId)`, grouped by customer when every customer is shown; none picked = all of them), Dates (`DateRangePicker`, last 7 days, at most `REPORT_MAX_DAYS` 31), Shifts (the customer's `getShifts`; disabled for the superadmin until a customer is picked), Program (OEE, Production; options from the response's `programs`), Planned time (OEE: without / with schedule). Changing the customer clears the machine, shift and program picks. Every change reloads (`useLoad`, key = the query; a stale answer is dropped).
2. [reportService.js](../../src/services/reportService.js): one request per report; id lists comma-separated, empty values left out.
3. [report_routes.go](../../../7th-sense-server/internal/routes/report_routes.go) → every logged-in user → [report_handler.go](../../../7th-sense-server/internal/handler/report_handler.go) → readReportRequest(): `userId`, `machineIds`, `shiftIds` as positive ids, `from` / `to` (or `date`), [report_dto.go](../../../7th-sense-server/internal/dto/report_dto.go) `Validate()`.
4. [report_service.go](../../../7th-sense-server/internal/service/report_service.go) → reportMachines(): named machines through `MachineService.GetByID` (another's → 404; with a customer only that customer's), else `MachineService.GetAll(actor, userId)` active only (a non-superadmin naming another company → 403). Then periods / cycles from the From day to the day after To (a night shift runs past midnight) and each customer's shifts once.
5. The rules are the dashboard's ([dashboard_service.go](../../../7th-sense-server/internal/service/dashboard_service.go)): `dayWindows` (whole day or the shifts picked, up to now), `machineDayOEE` + `oeeSum` (machines weighted by their time and cycles), `modeGroup`, `cyclesIn` (a cycle belongs to the window it started in). So a report agrees with Home / Productivity for the same machines and days.

## OEE Report

- **Server:** `GetOEEReport` — per machine and day `machineDayOEE`, summed into the summary, each day, each machine and each shift (the shifts picked, else every active shift of the machines' customers; each shift on its own windows). `schedule=with` counts only shifts on their working days.
- **Page:** tiles OEE / Availability / Performance / Quality (`scoreTone`), run vs planned time, cycles closed; OEE trend (`LineTrendChart`, world class 85 % line); OEE by machine (`GroupedBarChart`, the 15 lowest) and by shift; Machine-wise, Shift-wise and Day-wise tables.

## Downtime Report

- **Server:** `GetDowntimeReport` — every window's seconds per mode group (`downtimeTally.addDay`; time with no period = offline) per day and machine, per mode, downtime periods counted once (`DowntimeCount`, average, longest; the 10 longest clipped to the windows with their reasons). Reasons: `MachineModeReasonRepository.FindSpansBetween` (machine_mode_reasons ⋈ machine_mode_log ⋈ downtime_reasons / idle_reasons), clipped to each machine's windows, summed per master reason; Downtime (mode 6) / Idle (mode 5) time not covered is the "No reason given" row (`reasonId` null).
- **Page:** tiles Downtime (share of the time counted), stops (+ average), longest stop, reasons given (share of Downtime mode time; amber below 80 %), Idle, In production; Machine time by day (`StackedBarChart`, hours per mode group); Downtime reasons / Idle reasons / Where the time went (`DonutChart`, Home's `timeByMode`); Stops by machine (15 most); tables Reasons (downtime + idle, share of their mode's time), Longest stops, Machine-wise, Day-wise.

## Production Report

- **Server:** `GetProductionReport` — the cycles started in the windows (program filter applied) counted per day, per end hour (completed only), per machine, per part process (cycles without a part per program) and per shift the cycle was matched to (`cycleTally`, no cycle list kept). Planned quantity: `ProductionScheduleRepository.SumMachineDayQuantities` (active schedules, the shifts picked), per machine and day; nil when none.
- **Page:** tiles Completed (of started), Unfinished (amber at `UNFINISHED_WARNING` %), Parts counted, Planned quantity, Plan attainment, Average cycle; Production by day (`BarLineChart`, completed + unfinished stacked, planned qty dashed, parts counted), by hour, by machine (15 most cycles); Machine-wise, Part-wise, Shift-wise, Day-wise tables.

## Export CSV

1. Each table's **Export CSV** ([ReportParts.jsx](../../src/pages/Reports/ReportParts.jsx) → `ReportTable`) writes every row in the current sort, the columns that have a `csv` value (seconds and raw percentages, not the formatted text), as `<report>-report-<table>_<from>_<to>.csv` (`downloadCsv` in [reportSettings.js](../../src/pages/Reports/reportSettings.js)). No request.

## UI states

- **Loading:** `<Loader>` under the filters. **Error:** red `<Alert>` with the server message. **No machines:** "No active machines match these filters." Charts and tables show their own empty text (e.g. no planned time, no downtime).

## Rules & edge cases

- Everyone reads only the machines they may access (customer / admin: the company's; other members: their assigned machines and machine filter). The superadmin sees every customer (Customer column) or picks one.
- Plan attainment = completed cycles / planned quantity, as on the Operations Center: part counts are not reliable yet. Parts counted are shown, not used for attainment.
- The shift filter needs one customer: shifts belong to a customer, so the superadmin picks a customer first.
- Today counts up to now; a running period or cycle counts up to now.
- Reasons are given on the Productivity Gantt (ADR 0012 server); a reason covers part of one Downtime / Idle period.
- Large ranges over many machines are computed in Go per machine (31 days × hundreds of machines can take seconds).

## API calls on this page

| Call | Swagger | OpenAPI |
|---|---|---|
| `GET /reports/oee` | [/api-docs/index.html#/Reports/getOeeReport](http://localhost:8080/api-docs/index.html#/Reports/getOeeReport) | [openapi.yaml](../../../7th-sense-server/docs/api/openapi.yaml) |
| `GET /reports/downtime` | [/api-docs/index.html#/Reports/getDowntimeReport](http://localhost:8080/api-docs/index.html#/Reports/getDowntimeReport) | [openapi.yaml](../../../7th-sense-server/docs/api/openapi.yaml) |
| `GET /reports/production` | [/api-docs/index.html#/Reports/getProductionReport](http://localhost:8080/api-docs/index.html#/Reports/getProductionReport) | [openapi.yaml](../../../7th-sense-server/docs/api/openapi.yaml) |
| `GET /machines`, `GET /shifts` | Machines / Shifts tags | [openapi.yaml](../../../7th-sense-server/docs/api/openapi.yaml) |

## State & storage

- Filter state in `useReportFilters` (React state only; nothing stored). The range starts on the last 7 days each time the page opens.

## Shared components used

- `ReportPage`, `ReportFilterPanel`, `ReportKpis`, `ReportTable` ([ReportParts.jsx](../../src/pages/Reports/ReportParts.jsx)); `KpiTile` (Home); `ChartCard`, `LineTrendChart`, `GroupedBarChart`, `StackedBarChart`, `BarLineChart`, `DonutChart`; `MultiSelectPicker`, `DateRangePicker`, `SortableHead`, `TablePagination`, `TableNoResults`.

## Decisions

- One endpoint per report computed on the server with the dashboard's rules (server [ADR 0033](../../../7th-sense-server/docs/adr/0033-report-endpoints.md)), so the figures match the dashboards and the page makes one request.
