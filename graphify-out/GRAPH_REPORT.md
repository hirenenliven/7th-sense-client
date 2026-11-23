# Graph Report - 7th-sense-client  (2026-11-23)

## Corpus Check
- 397 files · ~242,916 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 8 file(s) not represented in the graph (top: (none) 4, .scss 4)

## Summary
- 2532 nodes · 8804 edges · 138 communities (134 shown, 4 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 629 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `21ebe00b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- prop-types
- unwrapList
- BarLineChart.jsx
- liveSocket.js
- Productivity.jsx
- Speedometer.jsx
- LicenceKeyGenerator.jsx
- AxisValuesCard.jsx
- react
- Project Docs & Conventions
- 0002. React Router with one route table and role guards
- ProtectedRoute
- AddPart.jsx
- BreakFormModal.jsx
- AccountCenterPage.jsx
- AddProductionSchedule.jsx
- Runtime Dependencies
- intelligenceSettings.js
- CountryFormModal.jsx
- 0001. Single-page app with React 19 and Vite
- pages.jsx
- OperatorTaskEditor.jsx
- 0016. Account Center is superadmin only; Users lists company members only
- devDependencies
- jsconfig Aliases
- MachineDiagnostics.jsx
- dateTime.js
- operationsSettings.js
- package.json
- unwrap
- UserGuide.jsx
- Login Logo Asset
- MachinePlcVariables.jsx
- AddCustomer
- routes.js
- 0023. One list, row and form for the name-under-a-parent organization levels
- dateTime.js
- All machines
- healthSensors.js
- userShopService.js
- chartLegend.jsx
- VirtualScreen.jsx
- MachinePowerCheck.jsx
- StateFormModal.jsx
- AddCustomer.jsx
- Downtime / idle reasons
- OperationsCenter.jsx
- AddMachine.jsx
- DiagnosticsPlcVariables.jsx
- BrandFormModal.jsx
- App shell (session, logout, theme)
- User guide
- IntelligencePanels.jsx
- react-bootstrap
- MonitorMachineCard.jsx
- Home.jsx
- modeReasonForm.js
- ModelFormModal.jsx
- toast
- VirtualScreenParts.jsx
- MachineLocationFields.jsx
- ReasonFormModal.jsx
- Machine models
- 0014. Business Setup renamed Account Center; old Account Center item removed
- Add / edit part
- 0008. Folder structure by page and by concern
- Monitoring (machine list)
- HolidayFormModal.jsx
- 0006. React-Bootstrap with SCSS design tokens
- Cells
- ControllerFormModal.jsx
- Countries
- Locations
- vite.config.js
- MachineAccuracyEditor.jsx
- Brands
- 0003. Server state via service modules and useLoad, Context only for the session
- Production schedules
- ShiftFormModal.jsx
- react
- 0022. Ponytail plugin for Claude Code, under this repo's rules
- Supervisors
- live.js
- Tool List and Tool Life (machine tabs)
- 0007. Recharts for charts, plain SVG for the Gantt
- ChartTooltip.jsx
- MachinePlcVariables
- remove
- 0005. Forms with react-hook-form and zod
- Login
- 0009. Page-wise flow documentation in docs/pages
- useMachineLive
- Customers / Users list
- Add / edit production schedule
- Machine accuracy
- Operations Center
- countryLibrary.js
- unwrapList
- 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page
- adr/README.md
- Machine diagnostics
- Clientele
- Lines
- Branches
- 0012. Monitoring: Productivity and Machine Health on one tabbed page
- operatorScheduleSettings.js
- Controllers
- 0013. Monitoring starts with a machine list; All Machines is set-up only
- User sessions
- Parts
- Add / edit branch
- Machine PLC node IDs
- Operator wise production schedule
- MainLayout
- Operator tasks
- validators.js
- PlannedTab.jsx
- scripts
- 0010. Organization levels on one tabbed page, a route per tab
- MachineHeatmap.jsx
- Breaks
- Home (Dashboard)
- Cities
- 0020. Virtual Screen: one REST snapshot polled every 5 s
- States
- 0024. Operations Center: a second dashboard beside Home, on the existing APIs
- Client documentation
- 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day
- Add / edit machine
- getUserById
- Shifts
- 7th Sense Logo (seven-logo.svg)
- 0019. Monitoring: machine list, then the machine's tabs with a back arrow
- apiBaseUrl
- zod
- MultiSelectPicker
- machineTypeLabel

## God Nodes (most connected - your core abstractions)
1. `react` - 149 edges
2. `prop-types` - 129 edges
3. `unwrap()` - 119 edges
4. `react-bootstrap` - 118 edges
5. `Loader()` - 95 edges
6. `useAuth()` - 92 edges
7. `withQuery()` - 84 edges
8. `sharedGet()` - 76 edges
9. `ProtectedRoute()` - 59 edges
10. `ConfirmModal()` - 57 edges

## Surprising Connections (you probably didn't know these)
- `Decision` --references--> `ModeGanttChart()`  [INFERRED]
  docs/adr/0007-recharts-for-charts.md → src/components/charts/ModeGanttChart.jsx
- `Delete machine accuracy` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/machine-accuracy.md → src/components/common/ConfirmModal.jsx
- `Log out one session` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/my-sessions.md → src/components/common/ConfirmModal.jsx
- `Delete operator task` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/operator-tasks.md → src/components/common/ConfirmModal.jsx
- `Delete task / Make inactive` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/task-list.md → src/components/common/ConfirmModal.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Project convention documents (CLAUDE.md, frontend skills, THEME, README)** — claude, 7th_sense_frontend_skills, theme, readme [EXTRACTED 1.00]
- **Customer-scoped master data with role-based access** — claude_masters_customer_pattern, claude_role_based_access, claude_production_schedule, claude_licence_keys, claude_shifts_breaks [INFERRED 0.85]
- **Dark/light dual theme system** — theme_design_tokens, theme_light_theme_second_build, theme_theme_switching, 7thsense_ui_review [INFERRED 0.85]

## Communities (138 total, 4 thin omitted)

### Community 0 - "prop-types"
Cohesion: 0.16
Nodes (25): prop-types, IconAction(), StatusBadge(), ACTION_ICONS, useOrgUser(), BranchRow(), BrandRow(), BreakRow() (+17 more)

### Community 1 - "unwrapList"
Cohesion: 0.14
Nodes (26): Decision, On page load, On page load, On page load, On page load, On page load, On page load, On page load (+18 more)

### Community 2 - "BarLineChart.jsx"
Cohesion: 0.18
Nodes (38): Shared components used, recharts, AreaGrowthChart(), BarLineChart(), ChartFrame(), axisPropTypes, renderGrid(), renderLegend() (+30 more)

### Community 3 - "liveSocket.js"
Cohesion: 0.15
Nodes (25): Click Log out, logout(), applyAnswer(), applyStatus(), applyValues(), checkSession(), connectionListeners, disconnectLive() (+17 more)

### Community 4 - "Productivity.jsx"
Cohesion: 0.06
Nodes (58): API calls on this page, Change the Machine Modes period, Decisions, Live updates, Productivity, Shared components used, State & storage, UI states (+50 more)

### Community 5 - "Speedometer.jsx"
Cohesion: 0.22
Nodes (10): SEGMENT_GAP, STATUS_COLORS, TRACK_COLOR, clamp(), Needle(), PIE_PROPS, polar(), Speedometer() (+2 more)

### Community 6 - "LicenceKeyGenerator.jsx"
Cohesion: 0.07
Nodes (41): API calls on this page, Decisions, Delete licence key, Generate licence keys, Licence keys, Save licence key (add / edit form), Save licence keys (add / edit form), Shared components used (+33 more)

### Community 7 - "AxisValuesCard.jsx"
Cohesion: 0.11
Nodes (30): API calls on this page, Axis Values (X, Y, Z), Decisions, Live updates, Machine health, Shared components used, State & storage, UI states (+22 more)

### Community 8 - "react"
Cohesion: 0.12
Nodes (30): customerLabel(), ALL_MACHINE_ROLES, CUSTOMER_ROLE_ID, MANAGERS, ROLE_LABELS, ROLES, SUPERADMIN_ONLY, THEMES (+22 more)

### Community 9 - "Project Docs & Conventions"
Cohesion: 0.11
Nodes (22): Frontend Engineering Agent Configuration, API Integration via Axios apiClient, 7thSense UI/UX & Navigation Review (frozen sim data), AI Insights & Copilot (frozen insights), OEE (Availability / Performance / Quality), Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup), CLAUDE.md Project Instructions, API Response Envelope {statusCode, success, message, data} (+14 more)

### Community 10 - "0002. React Router with one route table and role guards"
Cohesion: 0.40
Nodes (4): 0002. React Router with one route table and role guards, Alternatives considered, Consequences, Context

### Community 11 - "ProtectedRoute"
Cohesion: 0.17
Nodes (14): Decision, Coming soon (unbuilt sidebar links), Decisions, On page load, ErrorBoundary, ComingSoon(), AppRoutes(), ComingSoon (+6 more)

### Community 12 - "AddPart.jsx"
Cohesion: 0.10
Nodes (35): Save part (add / edit form), FieldLabel(), InfoTooltip(), AddPart(), byName(), checkDrawing, DrawingUpload(), MachinePicker() (+27 more)

### Community 13 - "BreakFormModal.jsx"
Cohesion: 0.27
Nodes (11): Save break (add / edit form), SHIFT_STATUS, breakSchema, INITIAL_VALUES, MAX_LENGTH, toBreakPayload(), toFormValues(), BreakFormModal() (+3 more)

### Community 14 - "AccountCenterPage.jsx"
Cohesion: 0.17
Nodes (15): Footer(), AppShell(), Sidebar(), isAlsoActive(), linkClass(), navLeafShape, SidebarItem(), BREAKPOINTS (+7 more)

### Community 15 - "AddProductionSchedule.jsx"
Cohesion: 0.13
Nodes (24): react-hook-form, AddProductionSchedule(), byLabel(), EMPTY_LISTS, ITEM_SELECTS, userLabel(), EMPTY_ITEM, idText() (+16 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, bootstrap, bootstrap-icons, country-region-data, @fontsource-variable/roboto, @hookform/resolvers, libphonenumber-js (+9 more)

### Community 18 - "intelligenceSettings.js"
Cohesion: 0.10
Nodes (40): Findings, On page load, What the screen shows, addModeSeconds(), ALARM_LIMIT, alarmRows(), analyse(), availabilityTrend() (+32 more)

### Community 19 - "CountryFormModal.jsx"
Cohesion: 0.21
Nodes (16): @hookform/resolvers, OrgCustomerField(), countrySchema, INITIAL_VALUES, toCountryPayloads(), CountryFormModal(), NOUN, sameName() (+8 more)

### Community 20 - "0001. Single-page app with React 19 and Vite"
Cohesion: 0.33
Nodes (5): 0001. Single-page app with React 19 and Vite, Alternatives considered, Consequences, Context, Decision

### Community 21 - "pages.jsx"
Cohesion: 0.05
Nodes (48): API calls on this page, Decisions, Log out all other sessions, Log out one session, My sessions, On page load, Shared components used, State & storage (+40 more)

### Community 22 - "OperatorTaskEditor.jsx"
Cohesion: 0.17
Nodes (23): OperatorTaskEditor(), findTask(), groupModels(), INITIAL_VALUES, normalise(), operatorTaskSchema, REQUIRED_FIELDS, TASK_MAX_LENGTH (+15 more)

### Community 23 - "0016. Account Center is superadmin only; Users lists company members only"
Cohesion: 0.19
Nodes (9): 0015. Clientele is a Masters page, not an Account Center tab, Alternatives considered, Consequences, Context, 0016. Account Center is superadmin only; Users lists company members only, Alternatives considered, Consequences, Context (+1 more)

### Community 24 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, sass, @types/react (+3 more)

### Community 25 - "jsconfig Aliases"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, jsx, paths, include

### Community 26 - "MachineDiagnostics.jsx"
Cohesion: 0.17
Nodes (17): ADR-0013, On page load, buildChecks(), buildVerdict(), DIAGNOSTICS_REFRESH_MS, socketCheck(), dateTime, Fact() (+9 more)

### Community 27 - "dateTime.js"
Cohesion: 0.19
Nodes (20): centerOption(), HOURS, MINUTES, TimeColumn(), TimePanel(), TimePicker(), ScheduleJobFields(), Clock() (+12 more)

### Community 28 - "operationsSettings.js"
Cohesion: 0.12
Nodes (35): machineMonitorPath(), FLEET_MODES, fleetModeCounts(), secondsInMode(), ACTION_LIMIT, alarmActions(), biggestLoss(), buildActions() (+27 more)

### Community 29 - "package.json"
Cohesion: 0.12
Nodes (18): name, private, type, version, axios, bootstrap, bootstrap-icons, eslint (+10 more)

### Community 30 - "unwrap"
Cohesion: 0.10
Nodes (29): On page load, Save clientele (add / edit form), On page load, Save production schedule (add / edit form), On page load, unwrap(), getSession(), login() (+21 more)

### Community 31 - "UserGuide.jsx"
Cohesion: 0.17
Nodes (19): NAV_SECTIONS, navLinks(), NUMBERED_STEPS, OpenLink(), SectionCard(), SECTIONS, SetupStep(), textOf() (+11 more)

### Community 32 - "Login Logo Asset"
Cohesion: 0.67
Nodes (3): 7th Sense Brand Orange (#f79420 / #f7941d), 7th Sense Login Logo (SVG), Stylized Orange '7' Line Mark (#f79420)

### Community 33 - "MachinePlcVariables.jsx"
Cohesion: 0.15
Nodes (23): Change a node ID, countOf(), ADR-0020, NO_VALUES, withRow(), clock, PlcVariableRow(), changedDraft() (+15 more)

### Community 34 - "AddCustomer"
Cohesion: 0.16
Nodes (17): AddCustomer(), getCustomerSchema(), isFieldRequired(), CustomerView(), DetailCard(), toTime(), EMPTY_MACHINE_FILTER, filterLabel() (+9 more)

### Community 35 - "routes.js"
Cohesion: 0.09
Nodes (37): Decision, Decision, react-router-dom, ACCOUNT_CENTER_PATHS, ACCOUNT_CENTER_TABS, STORAGE_KEYS, MONITORING_MACHINE_TABS, MONITORING_PATHS (+29 more)

### Community 36 - "0023. One list, row and form for the name-under-a-parent organization levels"
Cohesion: 0.33
Nodes (5): 0023. One list, row and form for the name-under-a-parent organization levels, Alternatives considered, Consequences, Context, Decision

### Community 37 - "dateTime.js"
Cohesion: 0.08
Nodes (49): clamp(), DateCalendar(), DatePicker(), dayLabel, keyToDay(), monthGrid(), monthName, MONTHS (+41 more)

### Community 38 - "All machines"
Cohesion: 0.20
Nodes (10): All machines, API calls on this page, Decisions, Delete machine, Edit machine, Filter by location, On page load, Shared components used (+2 more)

### Community 39 - "healthSensors.js"
Cohesion: 0.07
Nodes (55): niceTicks(), STEP_MULTIPLES, MACHINE_MODES, buildDay(), dailyRows(), dayLabel, dayLoad(), dayStates() (+47 more)

### Community 40 - "userShopService.js"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user shop, Shared components used, Shops, State & storage, UI states

### Community 42 - "VirtualScreen.jsx"
Cohesion: 0.12
Nodes (34): What the screen shows, formatCycle(), AlarmList(), BoxFigure(), dateLabel, JobRow(), ADR-0021, LIVE_OPTIONS (+26 more)

### Community 43 - "MachinePowerCheck.jsx"
Cohesion: 0.31
Nodes (8): Check machine (is the machine on?), CHECK_STATUS, MACHINE_STATE, machineStateLook(), NETWORK_ROWS, networkRowLabel(), MachinePowerCheck(), timeFormat

### Community 44 - "StateFormModal.jsx"
Cohesion: 0.29
Nodes (11): fromStateKey(), INITIAL_VALUES, keepStatesOf(), stateSchema, toStateKey(), toStatePayloads(), COUNTRY_NOUN, NOUN (+3 more)

### Community 45 - "AddCustomer.jsx"
Cohesion: 0.11
Nodes (35): libphonenumber-js, DEFAULT_COUNTRY, DEFAULT_TIME_ZONE, ENABLED_COUNTRIES, getCountryCode(), getCountryName(), getDialCode(), getStateCode() (+27 more)

### Community 46 - "Downtime / idle reasons"
Cohesion: 0.15
Nodes (19): API calls on this page, Decisions, Delete downtime reason, Delete idle reason, Downtime / idle reasons, On page load, Save downtime reason (add / edit form), Save idle reason (add / edit form) (+11 more)

### Community 47 - "OperationsCenter.jsx"
Cohesion: 0.12
Nodes (43): Decision, On page load, On page load, Shared components used, On page load, MONITOR_REFRESH_MS, chartMessage(), clockLabel (+35 more)

### Community 48 - "AddMachine.jsx"
Cohesion: 0.09
Nodes (42): Save machine (add / edit form), CONTROLLER_VERSION_TYPES, MACHINE_HEALTH_ALL, MACHINE_HEALTH_SENSORS, MACHINE_SYSTEM_TYPES, SECURITY_MODES, AddMachine(), byName() (+34 more)

### Community 49 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.11
Nodes (29): PLC variables (OPC UA), dayClock, DiagnosticsPlcVariables(), Fact(), ADR-0021, NO_VALUES, plcReason(), plcState() (+21 more)

### Community 50 - "BrandFormModal.jsx"
Cohesion: 0.32
Nodes (9): brandSchema, INITIAL_VALUES, MAX_LENGTH, toBrandPayload(), toFormValues(), BrandFormModal(), FIELD_HELP, createBrand() (+1 more)

### Community 51 - "App shell (session, logout, theme)"
Cohesion: 0.09
Nodes (27): 0004. Axios client with the HttpOnly session cookie, Alternatives considered, Consequences, Context, Decision, 0027. Session message codes worded on the client, and a conflict modal at login, Alternatives considered, Consequences (+19 more)

### Community 52 - "User guide"
Cohesion: 0.25
Nodes (8): Decisions, On page load, Rules & edge cases, Sections, Shared components used, State & storage, UI states, User guide

### Community 53 - "IntelligencePanels.jsx"
Cohesion: 0.13
Nodes (37): Decision, Rules & edge cases, ChartCard(), monitoringSearchPath(), DayCard(), FleetCard(), HourlyCard(), KpiTile() (+29 more)

### Community 54 - "react-bootstrap"
Cohesion: 0.10
Nodes (80): Shared components used, UI states, UI states, react-bootstrap, ConfirmModal(), Loader(), ARIA_SORT, SortableHead() (+72 more)

### Community 55 - "MonitorMachineCard.jsx"
Cohesion: 0.15
Nodes (24): On page load, clockMinutes, clockWithSeconds, TICK_STEPS, MACHINE_MODE_TYPES, MACHINE_STATUS, modeTypeOf(), UNKNOWN_MODE_COLOR (+16 more)

### Community 56 - "Home.jsx"
Cohesion: 0.26
Nodes (13): customerOptionLabel(), dayTitle, Home(), AlarmsCard(), AttentionCard(), HomeTable(), LowestOeeCard(), MachineCell() (+5 more)

### Community 57 - "modeReasonForm.js"
Cohesion: 0.17
Nodes (26): Add a downtime or idle reason, clockFormat, dateValue(), dayFormat, firstFreeSpan(), floorMinute(), formatClock(), formatDay() (+18 more)

### Community 58 - "ModelFormModal.jsx"
Cohesion: 0.26
Nodes (12): Save model (add / edit form), ControllerOptions(), groupByBrand(), INITIAL_VALUES, modelSchema, NAME_MAX_LENGTH, toFormValues(), toModelPayload() (+4 more)

### Community 59 - "toast"
Cohesion: 0.18
Nodes (17): Save branch (add / edit form), BRANCH_STATUS, AddBranch(), labelClass(), branchSchema, INITIAL_VALUES, optional(), REQUIRED_FIELDS (+9 more)

### Community 60 - "VirtualScreenParts.jsx"
Cohesion: 0.14
Nodes (6): SPINDLE_LOAD, BAR, DIAL, LOAD_GAUGE, STRIP, STRIP_LAYOUTS

### Community 61 - "MachineLocationFields.jsx"
Cohesion: 0.22
Nodes (11): 0028. Machine location fields and list filters come from the customer's filters, Alternatives considered, Consequences, Context, Decision, FIELD_HELP, hiddenLowerLevel(), MachineLocationFields() (+3 more)

### Community 62 - "ReasonFormModal.jsx"
Cohesion: 0.30
Nodes (9): INITIAL_VALUES, MAX_LENGTH, REASON_STATUS, reasonSchema, toFormValues(), toReasonPayload(), ReasonFormModal(), FIELD_HELP (+1 more)

### Community 63 - "Machine models"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete model, Machine models, Shared components used, State & storage, UI states

### Community 64 - "0014. Business Setup renamed Account Center; old Account Center item removed"
Cohesion: 0.40
Nodes (5): 0014. Business Setup renamed Account Center; old Account Center item removed, Alternatives considered, Consequences, Context, Decision

### Community 65 - "Add / edit part"
Cohesion: 0.25
Nodes (8): Add / edit part, API calls on this page, Decisions, Shared components used, State & storage, UI states, Upload part drawing, View process drawing

### Community 66 - "0008. Folder structure by page and by concern"
Cohesion: 0.33
Nodes (5): 0008. Folder structure by page and by concern, Alternatives considered, Consequences, Context, Decision

### Community 67 - "Monitoring (machine list)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Monitoring (machine list), Open productivity / health, Rules & edge cases, Shared components used, State & storage, UI states

### Community 68 - "HolidayFormModal.jsx"
Cohesion: 0.25
Nodes (12): Save holiday (add / edit form), HOLIDAY_TYPES, holidaySchema, INITIAL_VALUES, MAX_LENGTH, toFormValues(), toHolidayPayload(), HolidayFormModal() (+4 more)

### Community 69 - "0006. React-Bootstrap with SCSS design tokens"
Cohesion: 0.33
Nodes (5): 0006. React-Bootstrap with SCSS design tokens, Alternatives considered, Consequences, Context, Decision

### Community 70 - "Cells"
Cohesion: 0.29
Nodes (7): API calls on this page, Cells, Decisions, Delete user cell, Shared components used, State & storage, UI states

### Community 71 - "ControllerFormModal.jsx"
Cohesion: 0.29
Nodes (10): Save controller (add / edit form), controllerSchema, INITIAL_VALUES, MAX_LENGTH, toControllerPayload(), toFormValues(), ControllerFormModal(), FIELD_HELP (+2 more)

### Community 72 - "Countries"
Cohesion: 0.22
Nodes (9): API calls on this page, Countries, Decisions, Delete user country, On page load, Save user country (add / edit form), Shared components used, State & storage (+1 more)

### Community 73 - "Locations"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user location, Locations, Shared components used, State & storage, UI states

### Community 74 - "vite.config.js"
Cohesion: 0.29
Nodes (4): vite, @vitejs/plugin-react, __dirname, SASS_SILENCED

### Community 75 - "MachineAccuracyEditor.jsx"
Cohesion: 0.32
Nodes (10): MachineAccuracyEditor(), ACCURACY_MAX_LENGTH, accuracySchema, INITIAL_VALUES, toAccuracyName(), toFormValues(), usageLabel(), MachineAccuracyRow() (+2 more)

### Community 76 - "Brands"
Cohesion: 0.22
Nodes (9): API calls on this page, Brands, Decisions, Delete brand, On page load, Save brand (add / edit form), Shared components used, State & storage (+1 more)

### Community 77 - "0003. Server state via service modules and useLoad, Context only for the session"
Cohesion: 0.40
Nodes (4): 0003. Server state via service modules and useLoad, Context only for the session, Alternatives considered, Consequences, Context

### Community 78 - "Production schedules"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete production schedule, On page load, Production schedules, Shared components used, State & storage, UI states

### Community 79 - "ShiftFormModal.jsx"
Cohesion: 0.17
Nodes (20): Save shift (add / edit form), ALL_WEEKDAYS, BREAK_NAME_SUGGESTIONS, SHIFT_TYPES, WEEKDAYS, clock(), EMPTY_BREAK_ROW, INITIAL_VALUES (+12 more)

### Community 80 - "react"
Cohesion: 0.06
Nodes (52): ADR-0027, State & storage, react, @/assets/scss/theme-light.scss?inline, BrandLogo(), LOGO_MARKUP, LiveClock(), displayName() (+44 more)

### Community 81 - "0022. Ponytail plugin for Claude Code, under this repo's rules"
Cohesion: 0.33
Nodes (5): 0022. Ponytail plugin for Claude Code, under this repo's rules, Alternatives considered, Consequences, Context, Decision

### Community 82 - "Supervisors"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user supervisor, Shared components used, State & storage, Supervisors, UI states

### Community 83 - "live.js"
Cohesion: 0.29
Nodes (6): ADR-0009, ADR-0021, LIVE_CHANNELS, LIVE_CODES, LIVE_INTERVAL_MS, LIVE_RELOAD_EVENTS

### Community 84 - "Tool List and Tool Life (machine tabs)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, On page load, Rules & edge cases, Shared components used, State & storage, Tool List and Tool Life (machine tabs), UI states

### Community 85 - "0007. Recharts for charts, plain SVG for the Gantt"
Cohesion: 0.33
Nodes (5): 0007. Recharts for charts, plain SVG for the Gantt, Alternatives considered, Consequences, Context, Decision

### Community 87 - "MachinePlcVariables"
Cohesion: 0.36
Nodes (10): Reset to default, MachinePlcVariables(), withoutKeys(), getMachinePlcVariables(), ADR-0020, path(), resetMachinePlcVariable(), resetMachinePlcVariables() (+2 more)

### Community 88 - "remove"
Cohesion: 0.50
Nodes (5): dismiss(), emit(), remove(), setToasts(), show()

### Community 89 - "0005. Forms with react-hook-form and zod"
Cohesion: 0.33
Nodes (5): 0005. Forms with react-hook-form and zod, Alternatives considered, Consequences, Context, Decision

### Community 90 - "Login"
Cohesion: 0.18
Nodes (8): API calls on this page, Decisions, Log out other device and continue (conflict modal), Login, Shared components used, State & storage, Submit login form, UI states

### Community 91 - "0009. Page-wise flow documentation in docs/pages"
Cohesion: 0.33
Nodes (5): 0009. Page-wise flow documentation in docs/pages, Alternatives considered, Consequences, Context, Decision

### Community 92 - "useMachineLive"
Cohesion: 0.16
Nodes (19): API calls on this page, Decisions, Live values (Socket.IO), On page load, Rules & edge cases, Shared components used, State & storage, UI states (+11 more)

### Community 93 - "Customers / Users list"
Cohesion: 0.07
Nodes (28): Change theme, API calls on this page, Change theme, Customer / user detail, Decisions, Shared components used, State & storage, UI states (+20 more)

### Community 94 - "Add / edit production schedule"
Cohesion: 0.33
Nodes (6): Add / edit production schedule, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 95 - "Machine accuracy"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Delete machine accuracy, Machine accuracy, On page load, Save machine accuracy (add / edit form), Shared components used, State & storage (+1 more)

### Community 96 - "Operations Center"
Cohesion: 0.25
Nodes (8): API calls on this page, Change the date or the customer, Decisions, Operations Center, Rules & edge cases, Shared components used, State & storage, UI states

### Community 97 - "countryLibrary.js"
Cohesion: 0.40
Nodes (5): country-region-data, ALL_COUNTRIES, byName, findLibraryCountry(), getLibraryStateNames()

### Community 98 - "unwrapList"
Cohesion: 0.08
Nodes (52): On page load, Choose the user's machines (Access card), Pick the location (Location card), On page load, Save user cell (add / edit form), On page load, Save user city (add / edit form), On page load (+44 more)

### Community 99 - "0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page"
Cohesion: 0.40
Nodes (5): 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 101 - "Machine diagnostics"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Machine diagnostics, Shared components used, State & storage, The checks, UI states, Watch variables live

### Community 102 - "Clientele"
Cohesion: 0.29
Nodes (7): API calls on this page, Clientele, Decisions, Delete clientele, Shared components used, State & storage, UI states

### Community 103 - "Lines"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user line, Lines, Shared components used, State & storage, UI states

### Community 104 - "Branches"
Cohesion: 0.22
Nodes (9): API calls on this page, Branches, Decisions, Delete branch, On page load, Save branch (add / edit form), Shared components used, State & storage (+1 more)

### Community 105 - "0012. Monitoring: Productivity and Machine Health on one tabbed page"
Cohesion: 0.40
Nodes (5): 0012. Monitoring: Productivity and Machine Health on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 106 - "operatorScheduleSettings.js"
Cohesion: 0.44
Nodes (10): OperatorJobRow(), OperatorSchedule(), dateLabel(), EMPTY_FILTERS, filterOptions(), machineLabel(), matchesSearch(), partLabel() (+2 more)

### Community 107 - "Controllers"
Cohesion: 0.29
Nodes (7): API calls on this page, Controllers, Decisions, Delete controller, Shared components used, State & storage, UI states

### Community 108 - "0013. Monitoring starts with a machine list; All Machines is set-up only"
Cohesion: 0.40
Nodes (5): 0013. Monitoring starts with a machine list; All Machines is set-up only, Alternatives considered, Consequences, Context, Decision

### Community 109 - "User sessions"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Log out one session / Log out all, On page load, Shared components used, State & storage, User sessions

### Community 110 - "Parts"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete part, On page load, Parts, Shared components used, State & storage, UI states

### Community 111 - "Add / edit branch"
Cohesion: 0.33
Nodes (6): Add / edit branch, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 112 - "Machine PLC node IDs"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Live value, Machine PLC node IDs, On page load, Rules & edge cases, State & storage, Test a node ID (+2 more)

### Community 113 - "Operator wise production schedule"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, On page load, Operator wise production schedule, Search (apply filters), Shared components used, State & storage, UI states

### Community 114 - "MainLayout"
Cohesion: 0.08
Nodes (25): About, Decisions, State & storage, UI states, API calls on this page, Decisions, Delete holiday, Holidays / week off (+17 more)

### Community 115 - "Operator tasks"
Cohesion: 0.10
Nodes (19): API calls on this page, Decisions, Delete operator task, New task (add to the task list), On page load, Operator tasks, Save operator task (add / edit form), Shared components used (+11 more)

### Community 116 - "validators.js"
Cohesion: 0.32
Nodes (7): fileRule(), isBlank(), matches(), PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PATTERNS, required()

### Community 117 - "PlannedTab.jsx"
Cohesion: 0.60
Nodes (3): PlannedTab(), ToolLife(), ToolList()

### Community 118 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:theme, dev, lint, preview

### Community 119 - "0010. Organization levels on one tabbed page, a route per tab"
Cohesion: 0.33
Nodes (5): 0010. Organization levels on one tabbed page, a route per tab, Alternatives considered, Consequences, Context, Decision

### Community 120 - "MachineHeatmap.jsx"
Cohesion: 0.15
Nodes (23): Action queue rules, What the screen shows, NoResults(), hasLocation(), hasLocationPicks(), ADR-0025, LINE_LEVEL, locationFilterOptions() (+15 more)

### Community 121 - "Breaks"
Cohesion: 0.29
Nodes (7): API calls on this page, Breaks, Decisions, Delete break, Shared components used, State & storage, UI states

### Community 122 - "Home (Dashboard)"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Home (Dashboard), On page load, Pick another day or customer, State & storage, UI states

### Community 123 - "Cities"
Cohesion: 0.29
Nodes (7): API calls on this page, Cities, Decisions, Delete user city, Shared components used, State & storage, UI states

### Community 124 - "0020. Virtual Screen: one REST snapshot polled every 5 s"
Cohesion: 0.40
Nodes (5): 0020. Virtual Screen: one REST snapshot polled every 5 s, Alternatives considered, Consequences, Context, Decision

### Community 125 - "States"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete user state, Save user state (add / edit form), Shared components used, State & storage, States, UI states

### Community 126 - "0024. Operations Center: a second dashboard beside Home, on the existing APIs"
Cohesion: 0.40
Nodes (4): 0024. Operations Center: a second dashboard beside Home, on the existing APIs, Alternatives considered, Consequences, Context

### Community 127 - "Client documentation"
Cohesion: 0.40
Nodes (4): Client documentation, How to use Postman, How to view the API docs in Chrome (Swagger UI), How to view the page flow docs

### Community 128 - "0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day"
Cohesion: 0.16
Nodes (9): 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day, Alternatives considered, Consequences, Context, 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before, Alternatives considered, Consequences, Context (+1 more)

### Community 129 - "Add / edit machine"
Cohesion: 0.33
Nodes (6): Add / edit machine, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 130 - "getUserById"
Cohesion: 0.60
Nodes (5): On page load, On page load, On page load, getCurrentUser(), getUserById()

### Community 131 - "Shifts"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete shift, Shared components used, Shifts, State & storage, UI states

### Community 132 - "7th Sense Logo (seven-logo.svg)"
Cohesion: 0.67
Nodes (4): 7th Sense Logo (seven-logo.svg), 7th Sense Brand Identity, Brand Orange #f7941d, Stylized '7' Line Mark (nested strokes with dot accents)

### Community 133 - "0019. Monitoring: machine list, then the machine's tabs with a back arrow"
Cohesion: 0.50
Nodes (4): 0019. Monitoring: machine list, then the machine's tabs with a back arrow, Alternatives considered, Consequences, Context

### Community 134 - "apiBaseUrl"
Cohesion: 0.11
Nodes (18): 0017. Log in as customer in a new tab, on the tab's own API path, Alternatives considered, Consequences, Context, Decision, 0018. Log in as customer opens the dashboard directly (no /login-as page), Alternatives considered, Consequences (+10 more)

### Community 135 - "zod"
Cohesion: 0.50
Nodes (3): zod, INITIAL_VALUES, loginSchema

### Community 136 - "MultiSelectPicker"
Cohesion: 0.83
Nodes (3): MultiSelectPicker(), summary(), toGroups()

### Community 139 - "machineTypeLabel"
Cohesion: 0.70
Nodes (4): machineTypeDetail(), machineTypeLabel(), OperatorTaskRow(), matchesSearch()

## Ambiguous Edges - Review These
- `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` → `Production Schedule (Single/Multiple Day jobs)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **43 isolated node(s):** `bootstrap`, `@types/react`, `@types/react-dom`, `eslint`, `sass` (+38 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 579 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ProtectedRoute()` connect `ProtectedRoute` to `Add / edit machine`, `Shifts`, `Productivity.jsx`, `apiBaseUrl`, `LicenceKeyGenerator.jsx`, `AxisValuesCard.jsx`, `pages.jsx`, `routes.js`, `All machines`, `userShopService.js`, `Downtime / idle reasons`, `App shell (session, logout, theme)`, `User guide`, `react-bootstrap`, `Machine models`, `Add / edit part`, `Monitoring (machine list)`, `Cells`, `Countries`, `Locations`, `Brands`, `Production schedules`, `Supervisors`, `Tool List and Tool Life (machine tabs)`, `useMachineLive`, `Customers / Users list`, `Add / edit production schedule`, `Machine accuracy`, `Operations Center`, `Machine diagnostics`, `Clientele`, `Lines`, `Branches`, `Controllers`, `User sessions`, `Parts`, `Add / edit branch`, `Machine PLC node IDs`, `Operator wise production schedule`, `MainLayout`, `Operator tasks`, `Breaks`, `Home (Dashboard)`, `Cities`, `States`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Loader()` (e.g. with `Shared components used` and `UI states`) actually correct?**
  _`Loader()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `bootstrap`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _43 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `unwrapList` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `prop-types`, `BarLineChart.jsx`, `Productivity.jsx`, `Speedometer.jsx`, `LicenceKeyGenerator.jsx`, `AxisValuesCard.jsx`, `MultiSelectPicker`, `react`, `ProtectedRoute`, `AddPart.jsx`, `BreakFormModal.jsx`, `AccountCenterPage.jsx`, `machineTypeLabel`, `AddProductionSchedule.jsx`, `CountryFormModal.jsx`, `pages.jsx`, `OperatorTaskEditor.jsx`, `MachineDiagnostics.jsx`, `dateTime.js`, `operationsSettings.js`, `package.json`, `UserGuide.jsx`, `MachinePlcVariables.jsx`, `routes.js`, `dateTime.js`, `healthSensors.js`, `VirtualScreen.jsx`, `StateFormModal.jsx`, `OperationsCenter.jsx`, `AddMachine.jsx`, `DiagnosticsPlcVariables.jsx`, `BrandFormModal.jsx`, `App shell (session, logout, theme)`, `IntelligencePanels.jsx`, `react-bootstrap`, `MonitorMachineCard.jsx`, `Home.jsx`, `modeReasonForm.js`, `ModelFormModal.jsx`, `toast`, `VirtualScreenParts.jsx`, `ReasonFormModal.jsx`, `HolidayFormModal.jsx`, `ControllerFormModal.jsx`, `MachineAccuracyEditor.jsx`, `ShiftFormModal.jsx`, `useMachineLive`, `operatorScheduleSettings.js`, `MachineHeatmap.jsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `liveSocket.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1476923076923077 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` and `Production Schedule (Single/Multiple Day jobs)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._