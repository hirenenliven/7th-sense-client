# Graph Report - 7th-sense-client  (2026-12-02)

## Corpus Check
- 406 files · ~251,312 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .scss 4, .template 1)

## Summary
- 2633 nodes · 9260 edges · 133 communities (128 shown, 5 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 667 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c155722`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- pages.jsx
- BarLineChart.jsx
- liveSocket.js
- Productivity.jsx
- AddMachine.jsx
- react-hook-form
- AxisValuesCard.jsx
- CustomerList.jsx
- Project Docs & Conventions
- machineLocation.js
- ProtectedRoute
- AddPart.jsx
- reportSettings.js
- Login.jsx
- AddProductionSchedule.jsx
- Page flows
- Runtime Dependencies
- intelligenceSettings.js
- StateFormModal.jsx
- 0001. Single-page app with React 19 and Vite
- UserSessions.jsx
- OperatorTaskEditor.jsx
- 0016. Account Center is superadmin only; Users lists company members only
- devDependencies
- jsconfig Aliases
- MachineDiagnostics.jsx
- TimePicker.jsx
- ChartCard
- package.json
- App shell (session, logout, theme)
- UserGuide.jsx
- Login Logo Asset
- MachinePlcVariables.jsx
- ClienteleFormModal.jsx
- routes.js
- 0023. One list, row and form for the name-under-a-parent organization levels
- dateTime.js
- All machines
- healthSensors.js
- userShopService.js
- BreakFormModal.jsx
- VirtualScreen.jsx
- sharedGet
- organizationTree.js
- AddCustomer.jsx
- reasonPages.js
- PlantIntelligence.jsx
- operationsSettings.js
- DiagnosticsPlcVariables.jsx
- BrandFormModal.jsx
- AuthProvider.jsx
- User guide
- DiagnosticsPlcVariables.jsx
- SortableHead
- VirtualScreenParts.jsx
- Holidays / week off
- modeReasonForm.js
- ModelFormModal.jsx
- toast
- DiagnosticsPlcVariables.jsx
- MachineLocationFields.jsx
- modeTypeOf
- MainLayout
- 0014. Business Setup renamed Account Center; old Account Center item removed
- app-shell.md
- 0008. Folder structure by page and by concern
- userLocationService.js
- HolidayFormModal.jsx
- 0006. React-Bootstrap with SCSS design tokens
- MachinePlcVariables
- ControllerFormModal.jsx
- Countries
- unwrap
- vite.config.js
- MachineAccuracyEditor.jsx
- Brands
- 0003. Server state via service modules and useLoad, Context only for the session
- Branches
- ShiftFormModal.jsx
- LoginClock.jsx
- 0022. Ponytail plugin for Claude Code, under this repo's rules
- session.js
- ModelList.jsx
- Topbar.jsx
- 0007. Recharts for charts, plain SVG for the Gantt
- IntelligencePanels.jsx
- Parts
- remove
- 0005. Forms with react-hook-form and zod
- Login
- 0009. Page-wise flow documentation in docs/pages
- useAuth
- Customers / Users list
- Production schedules
- Machine accuracy
- Operations Center
- validators.js
- orgLevels.js
- 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page
- adr/README.md
- Machine diagnostics
- MonitoringMachines.jsx
- 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before
- 0013. Monitoring starts with a machine list; All Machines is set-up only
- useLoad
- operatorScheduleSettings.js
- 0024. Operations Center: a second dashboard beside Home, on the existing APIs
- 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day
- User sessions
- OpsFloorMap.jsx
- Machine PLC node IDs
- Operator wise production schedule
- Clientele
- Operator tasks
- Speedometer.jsx
- scripts
- Reports (OEE, Downtime, Production)
- Home (Dashboard)
- withQuery
- States
- Virtual Screen (machine tab)
- Client documentation
- Controllers
- ProductionScheduleList.jsx
- Shifts
- Add / edit machine
- loginAs.js
- 7th Sense Logo (seven-logo.svg)
- chartLegend.jsx
- ChartTooltip.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 154 edges
2. `prop-types` - 133 edges
3. `unwrap()` - 123 edges
4. `react-bootstrap` - 122 edges
5. `Loader()` - 97 edges
6. `useAuth()` - 94 edges
7. `withQuery()` - 88 edges
8. `sharedGet()` - 80 edges
9. `ProtectedRoute()` - 60 edges
10. `SortableHead()` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Production Report` --references--> `BarLineChart()`  [INFERRED]
  docs/pages/reports.md → src/components/charts/BarLineChart.jsx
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

## Communities (133 total, 5 thin omitted)

### Community 0 - "react"
Cohesion: 0.16
Nodes (26): prop-types, react, IconAction(), StatusBadge(), ACTION_ICONS, OrgUserContext, useOrgUser(), BranchRow() (+18 more)

### Community 1 - "pages.jsx"
Cohesion: 0.06
Nodes (35): machineTypeDetail(), machineTypeLabel(), OperatorTaskRow(), ADR-0015, matchesSearch(), OperatorTaskSetup(), REASON_KIND, About (+27 more)

### Community 2 - "BarLineChart.jsx"
Cohesion: 0.17
Nodes (41): Shared components used, Downtime Report, OEE Report, Shared components used, recharts, AreaGrowthChart(), BarLineChart(), ChartFrame() (+33 more)

### Community 3 - "liveSocket.js"
Cohesion: 0.13
Nodes (34): useMachineLive(), notifyUnauthorized(), applyAnswer(), applyStatus(), applyValues(), checkSession(), connectionListeners, disconnectLive() (+26 more)

### Community 4 - "Productivity.jsx"
Cohesion: 0.08
Nodes (41): ModeTimelineCard(), readoutClock, readoutTime, chartMessage(), dayLabel, pickedMachineIds(), Productivity(), programIn() (+33 more)

### Community 5 - "AddMachine.jsx"
Cohesion: 0.09
Nodes (41): Save machine (add / edit form), CONTROLLER_VERSION_TYPES, MACHINE_HEALTH_ALL, MACHINE_HEALTH_SENSORS, MACHINE_SYSTEM_TYPES, SECURITY_MODES, AddMachine(), byName() (+33 more)

### Community 6 - "react-hook-form"
Cohesion: 0.10
Nodes (31): API calls on this page, Decisions, Delete licence key, Generate licence keys, Licence keys, On page load, Save licence key (add / edit form), Save licence keys (add / edit form) (+23 more)

### Community 7 - "AxisValuesCard.jsx"
Cohesion: 0.11
Nodes (29): API calls on this page, Axis Values (X, Y, Z), Decisions, Live updates, Machine health, Shared components used, State & storage, UI states (+21 more)

### Community 8 - "CustomerList.jsx"
Cohesion: 0.11
Nodes (33): On page load, customerLabel(), ALL_MACHINE_ROLES, ROLE_LABELS, USER_STATUS, OrgUserProvider(), ACCOUNT_KIND, ACCOUNT_PAGES (+25 more)

### Community 9 - "Project Docs & Conventions"
Cohesion: 0.11
Nodes (22): Frontend Engineering Agent Configuration, API Integration via Axios apiClient, 7thSense UI/UX & Navigation Review (frozen sim data), AI Insights & Copilot (frozen insights), OEE (Availability / Performance / Quality), Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup), CLAUDE.md Project Instructions, API Response Envelope {statusCode, success, message, data} (+14 more)

### Community 10 - "machineLocation.js"
Cohesion: 0.19
Nodes (15): ADR-0028, ADR-0025, LINE_LEVEL, locationFilterOptions(), locationPickChips(), matchesLocationFilter(), pickLocationFilter(), savedLevel() (+7 more)

### Community 11 - "ProtectedRoute"
Cohesion: 0.08
Nodes (28): 0002. React Router with one route table and role guards, Alternatives considered, Consequences, Context, Decision, 0017. Log in as customer in a new tab, on the tab's own API path, Alternatives considered, Consequences (+20 more)

### Community 12 - "AddPart.jsx"
Cohesion: 0.08
Nodes (44): Add / edit part, API calls on this page, Decisions, Save part (add / edit form), Shared components used, State & storage, UI states, Upload part drawing (+36 more)

### Community 13 - "reportSettings.js"
Cohesion: 0.08
Nodes (52): Export CSV, hourLabel(), DowntimeReport(), DowntimeReportBody(), downtimeTiles(), groupColumns, reasonColumns, ReasonDonut() (+44 more)

### Community 14 - "Login.jsx"
Cohesion: 0.10
Nodes (30): Change theme, bootstrap-icons, @fontsource-variable/roboto, react-dom, @/assets/scss/theme-light.scss?inline, DEFAULT_THEME, THEME, THEMES (+22 more)

### Community 15 - "AddProductionSchedule.jsx"
Cohesion: 0.11
Nodes (34): Save production schedule (add / edit form), AddProductionSchedule(), byLabel(), EMPTY_LISTS, ITEM_SELECTS, userLabel(), EMPTY_ITEM, idText() (+26 more)

### Community 16 - "Page flows"
Cohesion: 0.14
Nodes (14): Dashboard, Masters, Masters › Downtime, Masters › Organization, Masters › Shift, Masters › Users, Operations, Operations › Monitoring (+6 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, bootstrap, bootstrap-icons, country-region-data, @fontsource-variable/roboto, @hookform/resolvers, libphonenumber-js (+9 more)

### Community 18 - "intelligenceSettings.js"
Cohesion: 0.11
Nodes (37): monitoringSearchPath(), timeByMode(), FleetTiles(), addModeSeconds(), alarmRows(), analyse(), availabilityTrend(), biggestTimeLoss() (+29 more)

### Community 19 - "StateFormModal.jsx"
Cohesion: 0.10
Nodes (35): country-region-data, MultiSelectPicker(), summary(), toGroups(), OrgCustomerField(), ALL_COUNTRIES, byName, findLibraryCountry() (+27 more)

### Community 20 - "0001. Single-page app with React 19 and Vite"
Cohesion: 0.33
Nodes (5): 0001. Single-page app with React 19 and Vite, Alternatives considered, Consequences, Context, Decision

### Community 21 - "UserSessions.jsx"
Cohesion: 0.18
Nodes (17): ROLES, formatSessionTime(), ADR-0014, MySessions(), matchesSearch(), SessionTable(), ADR-0014, UserSessions() (+9 more)

### Community 22 - "OperatorTaskEditor.jsx"
Cohesion: 0.17
Nodes (23): OperatorTaskEditor(), findTask(), groupModels(), INITIAL_VALUES, normalise(), operatorTaskSchema, REQUIRED_FIELDS, TASK_MAX_LENGTH (+15 more)

### Community 23 - "0016. Account Center is superadmin only; Users lists company members only"
Cohesion: 0.40
Nodes (5): 0016. Account Center is superadmin only; Users lists company members only, Alternatives considered, Consequences, Context, Decision

### Community 24 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, sass, @types/react (+3 more)

### Community 25 - "jsconfig Aliases"
Cohesion: 0.33
Nodes (5): compilerOptions, baseUrl, jsx, paths, include

### Community 26 - "MachineDiagnostics.jsx"
Cohesion: 0.17
Nodes (17): ADR-0013, On page load, buildChecks(), buildVerdict(), DIAGNOSTICS_REFRESH_MS, socketCheck(), dateTime, Fact() (+9 more)

### Community 27 - "TimePicker.jsx"
Cohesion: 0.12
Nodes (22): assignRef(), PickerField(), POPPER_CONFIG, centerOption(), HOURS, MINUTES, TimeColumn(), TimePanel() (+14 more)

### Community 28 - "ChartCard"
Cohesion: 0.11
Nodes (34): Decision, customerOptionLabel(), dayTitle, Home(), DayCard(), FleetCard(), KpiTile(), TileRow() (+26 more)

### Community 29 - "package.json"
Cohesion: 0.14
Nodes (15): name, private, type, version, axios, bootstrap, eslint, @eslint/js (+7 more)

### Community 30 - "App shell (session, logout, theme)"
Cohesion: 0.22
Nodes (9): API calls on this page, App shell (session, logout, theme), Click Log out, Decisions, On page load, Shared components used, State & storage, UI states (+1 more)

### Community 31 - "UserGuide.jsx"
Cohesion: 0.06
Nodes (49): 0010. Organization levels on one tabbed page, a route per tab, Alternatives considered, Consequences, Context, Decision, 0015. Clientele is a Masters page, not an Account Center tab, Alternatives considered, Consequences (+41 more)

### Community 32 - "Login Logo Asset"
Cohesion: 0.67
Nodes (3): 7th Sense Brand Orange (#f79420 / #f7941d), 7th Sense Login Logo (SVG), Stylized Orange '7' Line Mark (#f79420)

### Community 33 - "MachinePlcVariables.jsx"
Cohesion: 0.15
Nodes (24): Change a node ID, countOf(), ADR-0020, NO_VALUES, withRow(), clock, PlcVariableRow(), changedDraft() (+16 more)

### Community 34 - "ClienteleFormModal.jsx"
Cohesion: 0.16
Nodes (24): Save clientele (add / edit form), libphonenumber-js, COUNTRIES, DEFAULT_COUNTRY, ENABLED_COUNTRIES, getCountryCode(), getDialCode(), getStateCode() (+16 more)

### Community 35 - "routes.js"
Cohesion: 0.15
Nodes (18): react-router-dom, MONITOR_REFRESH_MS, MONITORING_MACHINE_TABS, MONITORING_SEARCH_PARAM, ADR-0014, ADR-0024, ROUTES, Forbidden() (+10 more)

### Community 36 - "0023. One list, row and form for the name-under-a-parent organization levels"
Cohesion: 0.40
Nodes (4): 0023. One list, row and form for the name-under-a-parent organization levels, Alternatives considered, Consequences, Context

### Community 37 - "dateTime.js"
Cohesion: 0.11
Nodes (42): On page load / any filter change, ChartDateFilter(), clamp(), DateCalendar(), DatePicker(), dayLabel, keyToDay(), monthGrid() (+34 more)

### Community 38 - "All machines"
Cohesion: 0.20
Nodes (10): All machines, API calls on this page, Decisions, Delete machine, Edit machine, Filter by location, On page load, Shared components used (+2 more)

### Community 39 - "healthSensors.js"
Cohesion: 0.07
Nodes (55): niceTicks(), STEP_MULTIPLES, MACHINE_MODES, buildDay(), dayLabel, dayLoad(), dayStates(), dayWindow() (+47 more)

### Community 40 - "userShopService.js"
Cohesion: 0.20
Nodes (11): API calls on this page, Decisions, Delete user shop, Save user shop (add / edit form), Shared components used, Shops, State & storage, UI states (+3 more)

### Community 41 - "BreakFormModal.jsx"
Cohesion: 0.26
Nodes (11): Save break (add / edit form), BREAK_NAME_SUGGESTIONS, breakSchema, INITIAL_VALUES, MAX_LENGTH, toBreakPayload(), toFormValues(), BreakFormModal() (+3 more)

### Community 42 - "VirtualScreen.jsx"
Cohesion: 0.10
Nodes (39): What the screen shows, ADR-0009, ADR-0021, LIVE_CHANNELS, LIVE_CODES, LIVE_INTERVAL_MS, LIVE_RELOAD_EVENTS, AlarmList() (+31 more)

### Community 43 - "sharedGet"
Cohesion: 0.12
Nodes (31): On page load, On page load, On page load, Choose the user's machines (Access card), On page load, On page load, On page load, useLocationSetup() (+23 more)

### Community 44 - "organizationTree.js"
Cohesion: 0.20
Nodes (18): On page load, On page load, On page load, On page load, On page load, On page load, On page load, On page load (+10 more)

### Community 45 - "AddCustomer.jsx"
Cohesion: 0.10
Nodes (37): Save user (add / edit form), DEFAULT_TIME_ZONE, getCountryName(), getStateName(), INDIA, TIME_ZONES, AddCustomer(), FILTER_NAMES (+29 more)

### Community 46 - "reasonPages.js"
Cohesion: 0.16
Nodes (19): API calls on this page, Decisions, Delete downtime reason, Delete idle reason, Downtime / idle reasons, On page load, Save downtime reason (add / edit form), Save idle reason (add / edit form) (+11 more)

### Community 47 - "PlantIntelligence.jsx"
Cohesion: 0.10
Nodes (50): Decision, On page load, API calls on this page, Change the period or the customer, Decisions, Findings, On page load, Plant Intelligence (+42 more)

### Community 48 - "operationsSettings.js"
Cohesion: 0.15
Nodes (23): Action queue rules, What the screen shows, unfinishedRate(), hasLocation(), ACTION_LIMIT, alarmActions(), buildActions(), expiryAlert() (+15 more)

### Community 49 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.24
Nodes (12): Check machine (is the machine on?), CHECK_LABELS, CHECK_STATUS, ADR-0034, MACHINE_STATE, machineStateLook(), NETWORK_ROWS, networkRowLabel() (+4 more)

### Community 50 - "BrandFormModal.jsx"
Cohesion: 0.19
Nodes (13): react-hook-form, zod, brandSchema, INITIAL_VALUES, MAX_LENGTH, toBrandPayload(), toFormValues(), BrandFormModal() (+5 more)

### Community 51 - "AuthProvider.jsx"
Cohesion: 0.11
Nodes (23): 0004. Axios client with the HttpOnly session cookie, Alternatives considered, Consequences, Context, Decision, 0027. Session message codes worded on the client, and a conflict modal at login, Alternatives considered, Consequences (+15 more)

### Community 52 - "User guide"
Cohesion: 0.25
Nodes (8): Decisions, On page load, Rules & edge cases, Sections, Shared components used, State & storage, UI states, User guide

### Community 53 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.17
Nodes (15): PLC variables, dayClock, DiagnosticsPlcVariables(), Fact(), ADR-0034, NO_VALUES, plcReason(), plcState() (+7 more)

### Community 54 - "SortableHead"
Cohesion: 0.12
Nodes (68): Decision, Shared components used, UI states, UI states, UI states, react-bootstrap, ConfirmModal(), Loader() (+60 more)

### Community 55 - "VirtualScreenParts.jsx"
Cohesion: 0.14
Nodes (6): SPINDLE_LOAD, BAR, DIAL, LOAD_GAUGE, STRIP, STRIP_LAYOUTS

### Community 56 - "Holidays / week off"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete holiday, Holidays / week off, On page load, Shared components used, State & storage, UI states

### Community 57 - "modeReasonForm.js"
Cohesion: 0.18
Nodes (24): Add a downtime or idle reason, clockFormat, dateValue(), dayFormat, firstFreeSpan(), floorMinute(), formatClock(), formatDay() (+16 more)

### Community 58 - "ModelFormModal.jsx"
Cohesion: 0.15
Nodes (19): API calls on this page, Decisions, Delete model, Machine models, Save model (add / edit form), Shared components used, State & storage, UI states (+11 more)

### Community 59 - "toast"
Cohesion: 0.13
Nodes (22): Add / edit branch, API calls on this page, Decisions, Save branch (add / edit form), Shared components used, State & storage, UI states, AddBranch() (+14 more)

### Community 60 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.22
Nodes (11): Shared components used, NoResults(), formatValue(), LIVE_INTERVALS, VARIABLE_FILTERS, variableState(), clock, dayClock (+3 more)

### Community 61 - "MachineLocationFields.jsx"
Cohesion: 0.23
Nodes (13): 0028. Machine location fields and list filters come from the customer's filters, Alternatives considered, Consequences, Context, Decision, Pick the location (Location card), FIELD_HELP, clearLocationLevel() (+5 more)

### Community 62 - "modeTypeOf"
Cohesion: 0.14
Nodes (28): Decision, On page load, clockMinutes, clockWithSeconds, ModeGanttChart(), TICK_STEPS, ticksFor(), MACHINE_MODE_TYPES (+20 more)

### Community 63 - "MainLayout"
Cohesion: 0.07
Nodes (29): About, Decisions, State & storage, UI states, API calls on this page, Breaks, Decisions, Delete break (+21 more)

### Community 64 - "0014. Business Setup renamed Account Center; old Account Center item removed"
Cohesion: 0.40
Nodes (5): 0014. Business Setup renamed Account Center; old Account Center item removed, Alternatives considered, Consequences, Context, Decision

### Community 65 - "app-shell.md"
Cohesion: 0.19
Nodes (5): 0020. Virtual Screen: one REST snapshot polled every 5 s, Alternatives considered, Consequences, Context, Decision

### Community 66 - "0008. Folder structure by page and by concern"
Cohesion: 0.33
Nodes (5): 0008. Folder structure by page and by concern, Alternatives considered, Consequences, Context, Decision

### Community 67 - "userLocationService.js"
Cohesion: 0.20
Nodes (11): API calls on this page, Decisions, Delete user location, Locations, Save user location (add / edit form), Shared components used, State & storage, UI states (+3 more)

### Community 68 - "HolidayFormModal.jsx"
Cohesion: 0.19
Nodes (16): Save holiday (add / edit form), ALL_WEEKDAYS, HOLIDAY_TYPES, SHIFT_STATUS, SHIFT_TYPES, WEEKDAYS, holidaySchema, INITIAL_VALUES (+8 more)

### Community 69 - "0006. React-Bootstrap with SCSS design tokens"
Cohesion: 0.33
Nodes (5): 0006. React-Bootstrap with SCSS design tokens, Alternatives considered, Consequences, Context, Decision

### Community 70 - "MachinePlcVariables"
Cohesion: 0.36
Nodes (10): Reset to default, MachinePlcVariables(), withoutKeys(), getMachinePlcVariables(), ADR-0020, path(), resetMachinePlcVariable(), resetMachinePlcVariables() (+2 more)

### Community 71 - "ControllerFormModal.jsx"
Cohesion: 0.26
Nodes (11): Save controller (add / edit form), @hookform/resolvers, controllerSchema, INITIAL_VALUES, MAX_LENGTH, toControllerPayload(), toFormValues(), ControllerFormModal() (+3 more)

### Community 72 - "Countries"
Cohesion: 0.20
Nodes (10): API calls on this page, Countries, Decisions, Delete user country, Save user country (add / edit form), Shared components used, State & storage, UI states (+2 more)

### Community 73 - "unwrap"
Cohesion: 0.18
Nodes (19): View customer (log in as), On page load, unwrap(), getSession(), login(), loginAs(), getCycleCounts(), getFinishCycles() (+11 more)

### Community 74 - "vite.config.js"
Cohesion: 0.29
Nodes (4): vite, @vitejs/plugin-react, __dirname, SASS_SILENCED

### Community 75 - "MachineAccuracyEditor.jsx"
Cohesion: 0.28
Nodes (11): FieldLabel(), InfoTooltip(), MachineAccuracyEditor(), ACCURACY_MAX_LENGTH, accuracySchema, INITIAL_VALUES, toAccuracyName(), toFormValues() (+3 more)

### Community 76 - "Brands"
Cohesion: 0.22
Nodes (9): API calls on this page, Brands, Decisions, Delete brand, On page load, Save brand (add / edit form), Shared components used, State & storage (+1 more)

### Community 77 - "0003. Server state via service modules and useLoad, Context only for the session"
Cohesion: 0.40
Nodes (4): 0003. Server state via service modules and useLoad, Context only for the session, Alternatives considered, Consequences, Context

### Community 78 - "Branches"
Cohesion: 0.25
Nodes (8): API calls on this page, Branches, Decisions, Delete branch, On page load, Save branch (add / edit form), Shared components used, UI states

### Community 79 - "ShiftFormModal.jsx"
Cohesion: 0.23
Nodes (16): Save shift (add / edit form), clock(), EMPTY_BREAK_ROW, INITIAL_VALUES, MAX_BREAKS, MAX_LENGTH, offset(), shiftSchema() (+8 more)

### Community 80 - "LoginClock.jsx"
Cohesion: 0.53
Nodes (5): LoginClock(), formatOrdinalDate(), formatTime12(), formatWeekday(), ordinal()

### Community 81 - "0022. Ponytail plugin for Claude Code, under this repo's rules"
Cohesion: 0.33
Nodes (5): 0022. Ponytail plugin for Claude Code, under this repo's rules, Alternatives considered, Consequences, Context, Decision

### Community 82 - "session.js"
Cohesion: 0.29
Nodes (6): ADR-0027, ADR-0014, REVOKE_REASONS, REVOKED_MESSAGES, SESSION_MODES, ADR-0014

### Community 83 - "ModelList.jsx"
Cohesion: 0.16
Nodes (23): On page load, On page load, On page load, BrandList(), byName(), matchesSearch(), byBrandThenName(), byName() (+15 more)

### Community 84 - "Topbar.jsx"
Cohesion: 0.13
Nodes (19): BrandLogo(), LOGO_MARKUP, LiveClock(), Footer(), AppShell(), displayName(), Topbar(), env (+11 more)

### Community 85 - "0007. Recharts for charts, plain SVG for the Gantt"
Cohesion: 0.40
Nodes (4): 0007. Recharts for charts, plain SVG for the Gantt, Alternatives considered, Consequences, Context

### Community 86 - "IntelligencePanels.jsx"
Cohesion: 0.19
Nodes (15): scoreTone(), biggestLoss(), oeeFactors(), CYCLE_SERIES, ModeLabel(), PulseCard(), Change(), ExecutiveSummaryCard() (+7 more)

### Community 87 - "Parts"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete part, On page load, Parts, Shared components used, State & storage, UI states

### Community 88 - "remove"
Cohesion: 0.50
Nodes (5): dismiss(), emit(), remove(), setToasts(), show()

### Community 89 - "0005. Forms with react-hook-form and zod"
Cohesion: 0.33
Nodes (5): 0005. Forms with react-hook-form and zod, Alternatives considered, Consequences, Context, Decision

### Community 90 - "Login"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Log out other device and continue (conflict modal), Login, Shared components used, State & storage, Submit login form, UI states

### Community 91 - "0009. Page-wise flow documentation in docs/pages"
Cohesion: 0.33
Nodes (5): 0009. Page-wise flow documentation in docs/pages, Alternatives considered, Consequences, Context, Decision

### Community 92 - "useAuth"
Cohesion: 0.15
Nodes (16): State & storage, State & storage, STORAGE_KEYS, AuthContext, useAuth(), MachineBrowser(), matchesSearch(), MachineList() (+8 more)

### Community 93 - "Customers / Users list"
Cohesion: 0.08
Nodes (24): API calls on this page, Change theme, Customer / user detail, Decisions, Shared components used, State & storage, UI states, Add / edit customer or user (+16 more)

### Community 94 - "Production schedules"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete production schedule, On page load, Production schedules, Shared components used, State & storage, UI states

### Community 95 - "Machine accuracy"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Delete machine accuracy, Machine accuracy, On page load, Save machine accuracy (add / edit form), Shared components used, State & storage (+1 more)

### Community 96 - "Operations Center"
Cohesion: 0.25
Nodes (8): API calls on this page, Change the date or the customer, Decisions, Operations Center, Rules & edge cases, Shared components used, State & storage, UI states

### Community 97 - "validators.js"
Cohesion: 0.32
Nodes (7): fileRule(), isBlank(), matches(), PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PATTERNS, required()

### Community 98 - "orgLevels.js"
Cohesion: 0.07
Nodes (35): API calls on this page, Cells, Decisions, Delete user cell, Save user cell (add / edit form), Shared components used, State & storage, UI states (+27 more)

### Community 99 - "0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page"
Cohesion: 0.40
Nodes (5): 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 101 - "Machine diagnostics"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Machine diagnostics, State & storage, The checks, UI states, Watch variables live

### Community 102 - "MonitoringMachines.jsx"
Cohesion: 0.10
Nodes (21): 0012. Monitoring: Productivity and Machine Health on one tabbed page, Alternatives considered, Consequences, Context, Decision, 0019. Monitoring: machine list, then the machine's tabs with a back arrow, Alternatives considered, Consequences (+13 more)

### Community 103 - "0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before"
Cohesion: 0.33
Nodes (5): 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before, Alternatives considered, Consequences, Context, Decision

### Community 104 - "0013. Monitoring starts with a machine list; All Machines is set-up only"
Cohesion: 0.40
Nodes (5): 0013. Monitoring starts with a machine list; All Machines is set-up only, Alternatives considered, Consequences, Context, Decision

### Community 105 - "useLoad"
Cohesion: 0.16
Nodes (17): API calls on this page, Change the Machine Modes period, Decisions, Live updates, Productivity, Shared components used, State & storage, UI states (+9 more)

### Community 106 - "operatorScheduleSettings.js"
Cohesion: 0.49
Nodes (8): OperatorJobRow(), dateLabel(), EMPTY_FILTERS, filterOptions(), machineLabel(), matchesSearch(), partLabel(), periodLabel()

### Community 107 - "0024. Operations Center: a second dashboard beside Home, on the existing APIs"
Cohesion: 0.40
Nodes (4): 0024. Operations Center: a second dashboard beside Home, on the existing APIs, Alternatives considered, Consequences, Context

### Community 108 - "0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day"
Cohesion: 0.40
Nodes (4): 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day, Alternatives considered, Consequences, Context

### Community 109 - "User sessions"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Log out one session / Log out all, On page load, Shared components used, State & storage, User sessions

### Community 110 - "OpsFloorMap.jsx"
Cohesion: 0.16
Nodes (18): API calls on this page, Decisions, Monitoring (machine list), Open productivity / health, Rules & edge cases, Shared components used, State & storage, UI states (+10 more)

### Community 112 - "Machine PLC node IDs"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Live value, Machine PLC node IDs, On page load, Rules & edge cases, State & storage, Test a node ID (+2 more)

### Community 113 - "Operator wise production schedule"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, On page load, Operator wise production schedule, Search (apply filters), Shared components used, State & storage, UI states

### Community 114 - "Clientele"
Cohesion: 0.29
Nodes (7): API calls on this page, Clientele, Decisions, Delete clientele, Shared components used, State & storage, UI states

### Community 115 - "Operator tasks"
Cohesion: 0.10
Nodes (19): API calls on this page, Decisions, Delete operator task, New task (add to the task list), On page load, Operator tasks, Save operator task (add / edit form), Shared components used (+11 more)

### Community 116 - "Speedometer.jsx"
Cohesion: 0.22
Nodes (10): SEGMENT_GAP, STATUS_COLORS, TRACK_COLOR, clamp(), Needle(), PIE_PROPS, polar(), Speedometer() (+2 more)

### Community 118 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:theme, dev, lint, preview

### Community 120 - "Reports (OEE, Downtime, Production)"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Production Report, Reports (OEE, Downtime, Production), Rules & edge cases, State & storage, UI states

### Community 122 - "Home (Dashboard)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Home (Dashboard), On page load, Pick another day or customer, Rules & edge cases, State & storage, UI states

### Community 123 - "withQuery"
Cohesion: 0.15
Nodes (17): Decision, On page load, API calls on this page, Cities, Decisions, Delete user city, Save user city (add / edit form), Shared components used (+9 more)

### Community 125 - "States"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Delete user state, Save user state (add / edit form), Shared components used, State & storage, States, UI states (+2 more)

### Community 126 - "Virtual Screen (machine tab)"
Cohesion: 0.25
Nodes (8): Decisions, Live values (Socket.IO), On page load, Rules & edge cases, Shared components used, State & storage, UI states, Virtual Screen (machine tab)

### Community 127 - "Client documentation"
Cohesion: 0.40
Nodes (4): Client documentation, How to use Postman, How to view the API docs in Chrome (Swagger UI), How to view the page flow docs

### Community 129 - "Controllers"
Cohesion: 0.29
Nodes (7): API calls on this page, Controllers, Decisions, Delete controller, Shared components used, State & storage, UI states

### Community 130 - "ProductionScheduleList.jsx"
Cohesion: 0.60
Nodes (5): matchesSearch(), ProductionScheduleList(), scheduleDates(), ScheduleRow(), deleteProductionSchedule()

### Community 131 - "Shifts"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete shift, On page load, Shared components used, Shifts, State & storage, UI states

### Community 132 - "Add / edit machine"
Cohesion: 0.33
Nodes (6): Add / edit machine, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 134 - "loginAs.js"
Cohesion: 0.15
Nodes (14): 0018. Log in as customer opens the dashboard directly (no /login-as page), Alternatives considered, Consequences, Context, Decision, 0021. Virtual Screen: live values over Socket.IO, REST for derived data, Alternatives considered, Consequences (+6 more)

### Community 135 - "7th Sense Logo (seven-logo.svg)"
Cohesion: 0.67
Nodes (4): 7th Sense Logo (seven-logo.svg), 7th Sense Brand Identity, Brand Orange #f7941d, Stylized '7' Line Mark (nested strokes with dot accents)

## Ambiguous Edges - Review These
- `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` → `Production Schedule (Single/Multiple Day jobs)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **44 isolated node(s):** `bootstrap`, `@types/react`, `@types/react-dom`, `eslint`, `sass` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 598 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ProtectedRoute()` connect `ProtectedRoute` to `Controllers`, `Shifts`, `Add / edit machine`, `react-hook-form`, `AxisValuesCard.jsx`, `AddPart.jsx`, `App shell (session, logout, theme)`, `routes.js`, `All machines`, `userShopService.js`, `reasonPages.js`, `PlantIntelligence.jsx`, `User guide`, `SortableHead`, `Holidays / week off`, `ModelFormModal.jsx`, `toast`, `MainLayout`, `userLocationService.js`, `Countries`, `Brands`, `Branches`, `Parts`, `useAuth`, `Customers / Users list`, `Production schedules`, `Machine accuracy`, `Operations Center`, `orgLevels.js`, `Machine diagnostics`, `MonitoringMachines.jsx`, `useLoad`, `User sessions`, `OpsFloorMap.jsx`, `Machine PLC node IDs`, `Operator wise production schedule`, `Clientele`, `Operator tasks`, `Reports (OEE, Downtime, Production)`, `Home (Dashboard)`, `withQuery`, `States`, `Virtual Screen (machine tab)`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Loader()` (e.g. with `Shared components used` and `UI states`) actually correct?**
  _`Loader()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `bootstrap`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pages.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06463414634146342 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `pages.jsx`, `BarLineChart.jsx`, `liveSocket.js`, `Productivity.jsx`, `AddMachine.jsx`, `react-hook-form`, `AxisValuesCard.jsx`, `CustomerList.jsx`, `machineLocation.js`, `ProtectedRoute`, `AddPart.jsx`, `reportSettings.js`, `Login.jsx`, `AddProductionSchedule.jsx`, `StateFormModal.jsx`, `UserSessions.jsx`, `OperatorTaskEditor.jsx`, `MachineDiagnostics.jsx`, `TimePicker.jsx`, `ChartCard`, `package.json`, `UserGuide.jsx`, `MachinePlcVariables.jsx`, `ClienteleFormModal.jsx`, `routes.js`, `dateTime.js`, `healthSensors.js`, `BreakFormModal.jsx`, `VirtualScreen.jsx`, `AddCustomer.jsx`, `PlantIntelligence.jsx`, `BrandFormModal.jsx`, `AuthProvider.jsx`, `DiagnosticsPlcVariables.jsx`, `SortableHead`, `VirtualScreenParts.jsx`, `modeReasonForm.js`, `ModelFormModal.jsx`, `toast`, `DiagnosticsPlcVariables.jsx`, `modeTypeOf`, `HolidayFormModal.jsx`, `ControllerFormModal.jsx`, `MachineAccuracyEditor.jsx`, `ShiftFormModal.jsx`, `LoginClock.jsx`, `ModelList.jsx`, `Topbar.jsx`, `IntelligencePanels.jsx`, `useAuth`, `useLoad`, `operatorScheduleSettings.js`, `OpsFloorMap.jsx`, `Speedometer.jsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `liveSocket.js` be split into smaller, more focused modules?**
  _Cohesion score 0.13174603174603175 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` and `Production Schedule (Single/Multiple Day jobs)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._