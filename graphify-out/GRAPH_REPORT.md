# Graph Report - 7th-sense-client  (2026-12-08)

## Corpus Check
- 407 files · ~254,579 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .scss 4, .template 1)

## Summary
- 2674 nodes · 9335 edges · 144 communities (142 shown, 2 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 669 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b312819`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- react
- Loader
- BarLineChart.jsx
- liveSocket.js
- Productivity.jsx
- AddMachine.jsx
- react-hook-form
- AxisValuesCard.jsx
- Speedometer.jsx
- Project Docs & Conventions
- machineLocation.js
- ProtectedRoute
- AddPart.jsx
- reportSettings.js
- theme.js
- AddProductionSchedule.jsx
- StateFormModal.jsx
- Runtime Dependencies
- intelligenceSettings.js
- BrandFormModal.jsx
- 0001. Single-page app with React 19 and Vite
- ConfirmModal
- OperatorTaskEditor.jsx
- 0016. Account Center is superadmin only; Users lists company members only
- devDependencies
- jsconfig Aliases
- MachineDiagnostics.jsx
- ClienteleFormModal.jsx
- IntelligencePanels.jsx
- package.json
- DatePicker.jsx
- CountryFormModal.jsx
- Login Logo Asset
- MachinePlcVariables.jsx
- UserGuide.jsx
- react-bootstrap
- 0023. One list, row and form for the name-under-a-parent organization levels
- ModeReasonModal.jsx
- All machines
- healthSensors.js
- userShopService.js
- BreakFormModal.jsx
- VirtualScreen.jsx
- unwrapList
- ReasonFormModal.jsx
- AddCustomer.jsx
- reasonPages.js
- OperationsCenter.jsx
- operationsSettings.js
- licenceKeyService.js
- LoginBackdropParts.jsx
- AuthProvider.jsx
- MainLayout.jsx
- DiagnosticsPlcVariables.jsx
- SortableHead
- dateTime.js
- Holidays / week off
- 0020. Virtual Screen: one REST snapshot polled every 5 s
- ModelFormModal.jsx
- toast
- diagnosticsSettings.js
- machineLocation.js
- machines.js
- My sessions
- 0014. Business Setup renamed Account Center; old Account Center item removed
- userLineService.js
- 0008. Folder structure by page and by concern
- Page flows
- routes.js
- 0006. React-Bootstrap with SCSS design tokens
- withQuery
- app.js
- Countries
- customerService.js
- MachineAccuracyEditor.jsx
- HolidayFormModal.jsx
- DateRangePicker.jsx
- 0003. Server state via service modules and useLoad, Context only for the session
- MainLayout
- ShiftFormModal.jsx
- Breaks
- 0022. Ponytail plugin for Claude Code, under this repo's rules
- ControllerFormModal.jsx
- OperatorTaskSetup.jsx
- Login.jsx
- ModeGanttChart.jsx
- Productivity
- Parts
- toast.js
- 0005. Forms with react-hook-form and zod
- Login
- 0009. Page-wise flow documentation in docs/pages
- catalogService.js
- Customers / Users list
- Production schedules
- Machine accuracy
- Operations Center
- MonitorMachineCard.jsx
- userCityService.js
- 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page
- adr/README.md
- Machine diagnostics
- MonitoringMachines.jsx
- 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before
- User guide
- operatorScheduleSettings.js
- App.jsx
- Brands
- 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day
- Machine PLC node IDs
- Monitoring (machine list)
- App shell (session, logout, theme)
- Machine models
- Operator wise production schedule
- Clientele
- Operator tasks
- Supervisors
- Shifts
- scripts
- User sessions
- Reports (OEE, Downtime, Production)
- Add / edit branch
- Home (Dashboard)
- FieldLabel.jsx
- States
- Add / edit production schedule
- Locations
- 0019. Monitoring: machine list, then the machine's tabs with a back arrow
- Controllers
- ControllerList.jsx
- unwrap
- validators.js
- ThemeShowcase.jsx
- loginAs.js
- 0015. Clientele is a Masters page, not an Account Center tab
- Add / edit customer or user
- ChartTooltip.jsx
- ProductionScheduleList.jsx
- PlannedTab.jsx
- zod
- MonitoringMachine
- 0013. Monitoring starts with a machine list; All Machines is set-up only
- 0024. Operations Center: a second dashboard beside Home, on the existing APIs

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

## Communities (144 total, 2 thin omitted)

### Community 0 - "react"
Cohesion: 0.15
Nodes (24): prop-types, react, IconAction(), StatusBadge(), ACTION_ICONS, OrgUserContext, BranchRow(), BrandRow() (+16 more)

### Community 1 - "Loader"
Cohesion: 0.11
Nodes (30): State & storage, State & storage, Loader(), ACCOUNT_CENTER_PATHS, ACCOUNT_CENTER_TABS, MANAGERS, SUPERADMIN_ONLY, MONITORING_PATHS (+22 more)

### Community 2 - "BarLineChart.jsx"
Cohesion: 0.15
Nodes (44): Shared components used, Downtime Report, OEE Report, Shared components used, recharts, AreaGrowthChart(), BarLineChart(), ChartFrame() (+36 more)

### Community 3 - "liveSocket.js"
Cohesion: 0.14
Nodes (33): useMachineLive(), applyAnswer(), applyStatus(), applyValues(), checkSession(), connectionListeners, disconnectLive(), EMPTY_STATE (+25 more)

### Community 4 - "Productivity.jsx"
Cohesion: 0.09
Nodes (42): ModeTimelineCard(), readoutClock, readoutTime, chartMessage(), dayLabel, pickedMachineIds(), Productivity(), programIn() (+34 more)

### Community 5 - "AddMachine.jsx"
Cohesion: 0.09
Nodes (40): Save machine (add / edit form), MACHINE_HEALTH_ALL, MACHINE_HEALTH_SENSORS, MACHINE_SYSTEM_TYPES, SECURITY_MODES, AddMachine(), byName(), Field() (+32 more)

### Community 6 - "react-hook-form"
Cohesion: 0.18
Nodes (18): Other, DEFAULT_DURATION, DURATION_VALUES, durationLabel(), editSchema, GENERATE_INITIAL_VALUES, generateSchema, LICENCE_DURATIONS (+10 more)

### Community 7 - "AxisValuesCard.jsx"
Cohesion: 0.11
Nodes (29): API calls on this page, Axis Values (X, Y, Z), Decisions, Live updates, Machine health, Shared components used, State & storage, UI states (+21 more)

### Community 8 - "Speedometer.jsx"
Cohesion: 0.24
Nodes (9): STATUS_COLORS, TRACK_COLOR, clamp(), Needle(), PIE_PROPS, polar(), Speedometer(), TRACK_RADIUS (+1 more)

### Community 9 - "Project Docs & Conventions"
Cohesion: 0.11
Nodes (22): Frontend Engineering Agent Configuration, API Integration via Axios apiClient, 7thSense UI/UX & Navigation Review (frozen sim data), AI Insights & Copilot (frozen insights), OEE (Availability / Performance / Quality), Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup), CLAUDE.md Project Instructions, API Response Envelope {statusCode, success, message, data} (+14 more)

### Community 10 - "machineLocation.js"
Cohesion: 0.18
Nodes (18): ADR-0028, hasLocationPicks(), ADR-0025, LINE_LEVEL, locationFilterOptions(), locationPickChips(), matchesLocationFilter(), pickLocationFilter() (+10 more)

### Community 11 - "ProtectedRoute"
Cohesion: 0.08
Nodes (26): 0002. React Router with one route table and role guards, Alternatives considered, Consequences, Context, Decision, About, Decisions, State & storage (+18 more)

### Community 12 - "AddPart.jsx"
Cohesion: 0.09
Nodes (42): Add / edit part, API calls on this page, Decisions, Save part (add / edit form), Shared components used, State & storage, UI states, Upload part drawing (+34 more)

### Community 13 - "reportSettings.js"
Cohesion: 0.07
Nodes (64): Export CSV, useLoad(), MACHINE_NOUN, PRODUCTIVITY_DATE_MIN, SCHEDULE_MODES, SHIFT_NOUN, DowntimeReport(), DowntimeReportBody() (+56 more)

### Community 14 - "theme.js"
Cohesion: 0.16
Nodes (20): Change theme, Change theme, Change theme, Change theme, @/assets/scss/theme-light.scss?inline, THEME, useTheme(), saveMyTheme() (+12 more)

### Community 15 - "AddProductionSchedule.jsx"
Cohesion: 0.11
Nodes (32): On page load, On page load, On page load, Save production schedule (add / edit form), On page load, AddProductionSchedule(), byLabel(), EMPTY_LISTS (+24 more)

### Community 16 - "StateFormModal.jsx"
Cohesion: 0.16
Nodes (19): country-region-data, MultiSelectPicker(), summary(), toGroups(), ALL_COUNTRIES, byName, findLibraryCountry(), getLibraryStateNames() (+11 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, bootstrap, bootstrap-icons, country-region-data, @fontsource-variable/roboto, @hookform/resolvers, libphonenumber-js (+9 more)

### Community 18 - "intelligenceSettings.js"
Cohesion: 0.11
Nodes (32): PRODUCTION_TIME_KEY, UNFINISHED_WARNING, addModeSeconds(), alarmRows(), analyse(), availabilityTrend(), buildInsights(), chronicAlarm() (+24 more)

### Community 19 - "BrandFormModal.jsx"
Cohesion: 0.32
Nodes (9): brandSchema, INITIAL_VALUES, MAX_LENGTH, toBrandPayload(), toFormValues(), BrandFormModal(), FIELD_HELP, createBrand() (+1 more)

### Community 20 - "0001. Single-page app with React 19 and Vite"
Cohesion: 0.33
Nodes (5): 0001. Single-page app with React 19 and Vite, Alternatives considered, Consequences, Context, Decision

### Community 21 - "ConfirmModal"
Cohesion: 0.18
Nodes (17): ConfirmModal(), ADR-0014, MySessions(), ADR-0014, UserSessions(), ShiftSetup(), MySessions, ShiftSetup (+9 more)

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
Cohesion: 0.16
Nodes (18): ADR-0013, On page load, buildChecks(), buildVerdict(), DIAGNOSTICS_REFRESH_MS, socketCheck(), DiagnosticsVariables(), dateTime (+10 more)

### Community 27 - "ClienteleFormModal.jsx"
Cohesion: 0.14
Nodes (27): Save clientele (add / edit form), libphonenumber-js, COUNTRIES, DEFAULT_COUNTRY, DEFAULT_TIME_ZONE, ENABLED_COUNTRIES, getCountryCode(), getDialCode() (+19 more)

### Community 28 - "IntelligencePanels.jsx"
Cohesion: 0.08
Nodes (60): Decision, Decision, modeTypeOf(), machineMonitorPath(), MONITOR_REFRESH_MS, monitoringSearchPath(), customerOptionLabel(), dayTitle (+52 more)

### Community 29 - "package.json"
Cohesion: 0.08
Nodes (23): name, private, type, version, axios, bootstrap, bootstrap-icons, eslint (+15 more)

### Community 30 - "DatePicker.jsx"
Cohesion: 0.15
Nodes (21): ChartDateFilter(), clamp(), DateCalendar(), DatePicker(), dayLabel, keyToDay(), monthGrid(), monthName (+13 more)

### Community 31 - "CountryFormModal.jsx"
Cohesion: 0.19
Nodes (17): @hookform/resolvers, customerLabel(), OrgCustomerField(), countrySchema, INITIAL_VALUES, toCountryPayloads(), CountryFormModal(), NOUN (+9 more)

### Community 32 - "Login Logo Asset"
Cohesion: 0.67
Nodes (3): 7th Sense Brand Orange (#f79420 / #f7941d), 7th Sense Login Logo (SVG), Stylized Orange '7' Line Mark (#f79420)

### Community 33 - "MachinePlcVariables.jsx"
Cohesion: 0.11
Nodes (34): Change a node ID, Reset to default, CONTROLLER_VERSION_TYPES, countOf(), ADR-0020, MachinePlcVariables(), NO_VALUES, withoutKeys() (+26 more)

### Community 34 - "UserGuide.jsx"
Cohesion: 0.18
Nodes (18): navLinks(), NUMBERED_STEPS, OpenLink(), SectionCard(), SECTIONS, SetupStep(), textOf(), UserGuide() (+10 more)

### Community 35 - "react-bootstrap"
Cohesion: 0.09
Nodes (25): Decision, react-bootstrap, ORG_LEVEL, ORGANIZATION_TABS, byName(), OrgLevelList(), REASON_KIND, About (+17 more)

### Community 36 - "0023. One list, row and form for the name-under-a-parent organization levels"
Cohesion: 0.40
Nodes (4): 0023. One list, row and form for the name-under-a-parent organization levels, Alternatives considered, Consequences, Context

### Community 37 - "ModeReasonModal.jsx"
Cohesion: 0.18
Nodes (24): Add a downtime or idle reason, clockFormat, dateValue(), dayFormat, firstFreeSpan(), floorMinute(), formatClock(), formatDay() (+16 more)

### Community 38 - "All machines"
Cohesion: 0.20
Nodes (10): All machines, API calls on this page, Decisions, Delete machine, Edit machine, Filter by location, On page load, Shared components used (+2 more)

### Community 39 - "healthSensors.js"
Cohesion: 0.07
Nodes (57): niceTicks(), STEP_MULTIPLES, MACHINE_MODES, buildDay(), dailyRows(), dayLabel, dayLoad(), dayStates() (+49 more)

### Community 40 - "userShopService.js"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete user shop, Shared components used, Shops, State & storage, UI states

### Community 41 - "BreakFormModal.jsx"
Cohesion: 0.23
Nodes (12): Save break (add / edit form), StatusToggle(), BREAK_NAME_SUGGESTIONS, breakSchema, INITIAL_VALUES, MAX_LENGTH, toBreakPayload(), toFormValues() (+4 more)

### Community 42 - "VirtualScreen.jsx"
Cohesion: 0.06
Nodes (48): What the screen shows, 7th Sense Logo (seven-logo.svg), 7th Sense Brand Identity, Brand Orange #f7941d, Stylized '7' Line Mark (nested strokes with dot accents), ADR-0009, ADR-0021, LIVE_CHANNELS (+40 more)

### Community 43 - "unwrapList"
Cohesion: 0.17
Nodes (21): On page load, On page load, On page load, On page load, On page load, On page load, unwrapList(), getBranchById() (+13 more)

### Community 44 - "ReasonFormModal.jsx"
Cohesion: 0.23
Nodes (12): INITIAL_VALUES, MAX_LENGTH, REASON_STATUS, reasonSchema, toFormValues(), toReasonPayload(), ReasonFormModal(), FIELD_HELP (+4 more)

### Community 45 - "AddCustomer.jsx"
Cohesion: 0.10
Nodes (37): ALL_MACHINE_ROLES, DEFAULT_THEME, THEMES, getCountryName(), getStateName(), FILTER_NAMES, FILTER_OPTIONS, getCustomerSchema() (+29 more)

### Community 46 - "reasonPages.js"
Cohesion: 0.16
Nodes (19): API calls on this page, Decisions, Delete downtime reason, Delete idle reason, Downtime / idle reasons, On page load, Save downtime reason (add / edit form), Save idle reason (add / edit form) (+11 more)

### Community 47 - "OperationsCenter.jsx"
Cohesion: 0.12
Nodes (42): Decision, On page load, Findings, On page load, Shared components used, What the screen shows, ChartCard(), chartMessage() (+34 more)

### Community 48 - "operationsSettings.js"
Cohesion: 0.13
Nodes (31): unfinishedRate(), hasLocation(), ACTION_LIMIT, alarmActions(), biggestLoss(), buildActions(), expiryAlert(), fleetActions() (+23 more)

### Community 49 - "licenceKeyService.js"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Delete licence key, Generate licence keys, Licence keys, Save licence key (add / edit form), Save licence keys (add / edit form), Shared components used (+2 more)

### Community 50 - "LoginBackdropParts.jsx"
Cohesion: 0.08
Nodes (43): BOTTOM_DRIVER, BOTTOM_MIDDLE, DATABASE, GEARS, LoginBackdrop(), MACHINES, PARTICLES, PIPES (+35 more)

### Community 51 - "AuthProvider.jsx"
Cohesion: 0.07
Nodes (31): ADR-0027, 0004. Axios client with the HttpOnly session cookie, Alternatives considered, Consequences, Context, Decision, 0021. Virtual Screen: live values over Socket.IO, REST for derived data, Alternatives considered (+23 more)

### Community 52 - "MainLayout.jsx"
Cohesion: 0.20
Nodes (13): 0010. Organization levels on one tabbed page, a route per tab, Alternatives considered, Consequences, Context, Decision, isAlsoActive(), linkClass(), navLeafShape (+5 more)

### Community 53 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.13
Nodes (19): PLC variables, dayClock, DiagnosticsPlcVariables(), Fact(), ADR-0034, NO_VALUES, plcReason(), plcState() (+11 more)

### Community 54 - "SortableHead"
Cohesion: 0.10
Nodes (55): Rules & edge cases, Shared components used, UI states, UI states, UI states, ARIA_SORT, SortableHead(), NoResults() (+47 more)

### Community 55 - "dateTime.js"
Cohesion: 0.16
Nodes (19): centerOption(), HOURS, MINUTES, TimeColumn(), TimePanel(), TimePicker(), ThemeShowcase(), DATE_RANGE_PLACEHOLDER (+11 more)

### Community 56 - "Holidays / week off"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete holiday, Holidays / week off, Shared components used, State & storage, UI states

### Community 57 - "0020. Virtual Screen: one REST snapshot polled every 5 s"
Cohesion: 0.40
Nodes (5): 0020. Virtual Screen: one REST snapshot polled every 5 s, Alternatives considered, Consequences, Context, Decision

### Community 58 - "ModelFormModal.jsx"
Cohesion: 0.26
Nodes (12): Save model (add / edit form), ControllerOptions(), groupByBrand(), INITIAL_VALUES, modelSchema, NAME_MAX_LENGTH, toFormValues(), toModelPayload() (+4 more)

### Community 59 - "toast"
Cohesion: 0.17
Nodes (20): Save branch (add / edit form), BRANCH_STATUS, AddBranch(), labelClass(), branchSchema, INITIAL_VALUES, optional(), REQUIRED_FIELDS (+12 more)

### Community 60 - "diagnosticsSettings.js"
Cohesion: 0.18
Nodes (16): Check machine (is the machine on?), CHECK_LABELS, CHECK_STATUS, ADR-0034, LIVE_INTERVALS, MACHINE_STATE, machineStateLook(), NETWORK_ROWS (+8 more)

### Community 61 - "machineLocation.js"
Cohesion: 0.22
Nodes (14): 0028. Machine location fields and list filters come from the customer's filters, Alternatives considered, Consequences, Context, Decision, Pick the location (Location card), FIELD_HELP, clearLocationLevel() (+6 more)

### Community 62 - "machines.js"
Cohesion: 0.33
Nodes (8): Action queue rules, What the screen shows, MACHINE_STATUS, MachineCard(), locationLabel(), MachineMode(), MachineRow(), MonitorMachineRow()

### Community 63 - "My sessions"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Log out all other sessions, Log out one session, My sessions, On page load, Shared components used, State & storage

### Community 64 - "0014. Business Setup renamed Account Center; old Account Center item removed"
Cohesion: 0.40
Nodes (5): 0014. Business Setup renamed Account Center; old Account Center item removed, Alternatives considered, Consequences, Context, Decision

### Community 65 - "userLineService.js"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete user line, Lines, Shared components used, State & storage, UI states

### Community 66 - "0008. Folder structure by page and by concern"
Cohesion: 0.33
Nodes (5): 0008. Folder structure by page and by concern, Alternatives considered, Consequences, Context, Decision

### Community 67 - "Page flows"
Cohesion: 0.14
Nodes (14): Dashboard, Masters, Masters › Downtime, Masters › Organization, Masters › Shift, Masters › Users, Operations, Operations › Monitoring (+6 more)

### Community 68 - "routes.js"
Cohesion: 0.19
Nodes (13): react-router-dom, UNKNOWN_MODE_COLOR, ADR-0014, ADR-0024, ROUTES, Forbidden(), dayLabel(), weekdayLabel() (+5 more)

### Community 69 - "0006. React-Bootstrap with SCSS design tokens"
Cohesion: 0.33
Nodes (5): 0006. React-Bootstrap with SCSS design tokens, Alternatives considered, Consequences, Context, Decision

### Community 70 - "withQuery"
Cohesion: 0.11
Nodes (31): Decision, On page load, Save user cell (add / edit form), Save user city (add / edit form), Save user line (add / edit form), Save user location (add / edit form), Save user shop (add / edit form), On page load (+23 more)

### Community 71 - "app.js"
Cohesion: 0.27
Nodes (14): CUSTOMER_ROLE_ID, ROLE_LABELS, ROLES, USER_STATUS, ACCOUNT_KIND, ACCOUNT_PAGES, isAccountOfKind(), customerMobile() (+6 more)

### Community 72 - "Countries"
Cohesion: 0.20
Nodes (9): API calls on this page, Countries, Decisions, Delete user country, On page load, Save user country (add / edit form), Shared components used, State & storage (+1 more)

### Community 73 - "customerService.js"
Cohesion: 0.22
Nodes (13): On page load, Choose the user's machines (Access card), On page load, Save user (add / edit form), On page load, On page load, AddCustomer(), createUser() (+5 more)

### Community 74 - "MachineAccuracyEditor.jsx"
Cohesion: 0.33
Nodes (10): MachineAccuracyEditor(), ACCURACY_MAX_LENGTH, accuracySchema, INITIAL_VALUES, toAccuracyName(), toFormValues(), usageLabel(), MachineAccuracyRow() (+2 more)

### Community 75 - "HolidayFormModal.jsx"
Cohesion: 0.25
Nodes (12): Save holiday (add / edit form), HOLIDAY_TYPES, holidaySchema, INITIAL_VALUES, MAX_LENGTH, toFormValues(), toHolidayPayload(), HolidayFormModal() (+4 more)

### Community 76 - "DateRangePicker.jsx"
Cohesion: 0.26
Nodes (13): DateRangePicker(), DEFAULT_PRESETS, earlier(), later(), normalizeRange(), RangePanel(), sameRange(), assignRef() (+5 more)

### Community 77 - "0003. Server state via service modules and useLoad, Context only for the session"
Cohesion: 0.40
Nodes (4): 0003. Server state via service modules and useLoad, Context only for the session, Alternatives considered, Consequences, Context

### Community 78 - "MainLayout"
Cohesion: 0.05
Nodes (35): API calls on this page, Branches, Decisions, Delete branch, On page load, Save branch (add / edit form), Shared components used, UI states (+27 more)

### Community 79 - "ShiftFormModal.jsx"
Cohesion: 0.13
Nodes (31): Save shift (add / edit form), ALL_WEEKDAYS, SHIFT_STATUS, SHIFT_TYPES, WEEKDAYS, itemMinutes(), ScheduleJobFields(), Clock() (+23 more)

### Community 80 - "Breaks"
Cohesion: 0.25
Nodes (7): API calls on this page, Breaks, Decisions, Delete break, Shared components used, State & storage, UI states

### Community 81 - "0022. Ponytail plugin for Claude Code, under this repo's rules"
Cohesion: 0.33
Nodes (5): 0022. Ponytail plugin for Claude Code, under this repo's rules, Alternatives considered, Consequences, Context, Decision

### Community 82 - "ControllerFormModal.jsx"
Cohesion: 0.29
Nodes (10): Save controller (add / edit form), controllerSchema, INITIAL_VALUES, MAX_LENGTH, toControllerPayload(), toFormValues(), ControllerFormModal(), FIELD_HELP (+2 more)

### Community 83 - "OperatorTaskSetup.jsx"
Cohesion: 0.42
Nodes (8): machineTypeDetail(), machineTypeLabel(), OperatorTaskRow(), ADR-0015, matchesSearch(), OperatorTaskSetup(), OperatorTaskSetup, deleteOperatorTask()

### Community 84 - "Login.jsx"
Cohesion: 0.13
Nodes (24): BrandLogo(), LOGO_MARKUP, LiveClock(), Footer(), AppShell(), Sidebar(), displayName(), Topbar() (+16 more)

### Community 85 - "ModeGanttChart.jsx"
Cohesion: 0.17
Nodes (11): 0007. Recharts for charts, plain SVG for the Gantt, Alternatives considered, Consequences, Context, Decision, clockMinutes, clockWithSeconds, ModeGanttChart() (+3 more)

### Community 86 - "Productivity"
Cohesion: 0.25
Nodes (8): API calls on this page, Change the Machine Modes period, Decisions, Live updates, Productivity, Shared components used, State & storage, UI states

### Community 87 - "Parts"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, Delete part, On page load, Parts, Shared components used, State & storage, UI states

### Community 88 - "toast.js"
Cohesion: 0.19
Nodes (14): TOAST_DEFAULTS, LicenceKeySetup(), matchesSearch(), STATUS_FILTERS, LicenceKeySetup, deleteLicenceKey(), dismiss(), emit() (+6 more)

### Community 89 - "0005. Forms with react-hook-form and zod"
Cohesion: 0.33
Nodes (5): 0005. Forms with react-hook-form and zod, Alternatives considered, Consequences, Context, Decision

### Community 90 - "Login"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Log out other device and continue (conflict modal), Login, Shared components used, State & storage, Submit login form, UI states

### Community 91 - "0009. Page-wise flow documentation in docs/pages"
Cohesion: 0.33
Nodes (5): 0009. Page-wise flow documentation in docs/pages, Alternatives considered, Consequences, Context, Decision

### Community 92 - "catalogService.js"
Cohesion: 0.39
Nodes (7): On page load, On page load, On page load, getBrands(), getControllers(), getModels(), getMachineById()

### Community 93 - "Customers / Users list"
Cohesion: 0.22
Nodes (9): API calls on this page, Customers / Users list, Decisions, Delete user, Save user (add / edit form), Shared components used, State & storage, UI states (+1 more)

### Community 94 - "Production schedules"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, Delete production schedule, On page load, Production schedules, Shared components used, State & storage, UI states

### Community 95 - "Machine accuracy"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Delete machine accuracy, Machine accuracy, On page load, Save machine accuracy (add / edit form), Shared components used, State & storage (+1 more)

### Community 96 - "Operations Center"
Cohesion: 0.25
Nodes (8): API calls on this page, Change the date or the customer, Decisions, Operations Center, Rules & edge cases, Shared components used, State & storage, UI states

### Community 97 - "MonitorMachineCard.jsx"
Cohesion: 0.32
Nodes (9): MachineCycles(), MachineOee(), NoValue(), OEE_PARTS, oeeVariant(), wholePercent(), MachineSilhouette(), MonitorMachineCard() (+1 more)

### Community 98 - "userCityService.js"
Cohesion: 0.25
Nodes (7): API calls on this page, Cities, Decisions, Delete user city, Shared components used, State & storage, UI states

### Community 99 - "0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page"
Cohesion: 0.40
Nodes (5): 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 100 - "adr/README.md"
Cohesion: 0.12
Nodes (5): Architecture Decision Records, Client documentation, How to use Postman, How to view the API docs in Chrome (Swagger UI), How to view the page flow docs

### Community 101 - "Machine diagnostics"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Machine diagnostics, Shared components used, State & storage, The checks, UI states, Watch variables live

### Community 102 - "MonitoringMachines.jsx"
Cohesion: 0.31
Nodes (10): Decision, MONITORING_SEARCH_PARAM, MachineList(), MachineViewToggle(), useMachines(), MACHINE_VIEWS, useMachineView(), MonitoringMachines() (+2 more)

### Community 103 - "0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before"
Cohesion: 0.50
Nodes (4): 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before, Alternatives considered, Consequences, Context

### Community 104 - "User guide"
Cohesion: 0.22
Nodes (8): Decisions, On page load, Rules & edge cases, Sections, Shared components used, State & storage, UI states, User guide

### Community 105 - "operatorScheduleSettings.js"
Cohesion: 0.44
Nodes (9): OperatorJobRow(), dateLabel(), EMPTY_FILTERS, filterOptions(), machineLabel(), matchesSearch(), partLabel(), periodLabel() (+1 more)

### Community 106 - "App.jsx"
Cohesion: 0.36
Nodes (7): App(), Toaster(), ICONS, ToastItem(), OrgUserProvider(), getToasts(), subscribeToasts()

### Community 107 - "Brands"
Cohesion: 0.22
Nodes (9): API calls on this page, Brands, Decisions, Delete brand, On page load, Save brand (add / edit form), Shared components used, State & storage (+1 more)

### Community 108 - "0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day"
Cohesion: 0.50
Nodes (4): 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day, Alternatives considered, Consequences, Context

### Community 109 - "Machine PLC node IDs"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Live value, Machine PLC node IDs, On page load, Rules & edge cases, State & storage, Test a node ID (+2 more)

### Community 110 - "Monitoring (machine list)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Monitoring (machine list), Open productivity / health, Rules & edge cases, Shared components used, State & storage, UI states

### Community 111 - "App shell (session, logout, theme)"
Cohesion: 0.22
Nodes (9): API calls on this page, App shell (session, logout, theme), Click Log out, Decisions, On page load, Shared components used, State & storage, UI states (+1 more)

### Community 112 - "Machine models"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete model, Machine models, Shared components used, State & storage, UI states

### Community 113 - "Operator wise production schedule"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, On page load, Operator wise production schedule, Search (apply filters), Shared components used, State & storage, UI states

### Community 114 - "Clientele"
Cohesion: 0.29
Nodes (7): API calls on this page, Clientele, Decisions, Delete clientele, Shared components used, State & storage, UI states

### Community 115 - "Operator tasks"
Cohesion: 0.10
Nodes (19): API calls on this page, Decisions, Delete operator task, New task (add to the task list), On page load, Operator tasks, Save operator task (add / edit form), Shared components used (+11 more)

### Community 116 - "Supervisors"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete user supervisor, Shared components used, State & storage, Supervisors, UI states

### Community 117 - "Shifts"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete shift, Shared components used, Shifts, State & storage, UI states

### Community 118 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:theme, dev, lint, preview

### Community 119 - "User sessions"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Log out one session / Log out all, On page load, Shared components used, State & storage, User sessions

### Community 120 - "Reports (OEE, Downtime, Production)"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, On page load / any filter change, Production Report, Reports (OEE, Downtime, Production), Rules & edge cases, State & storage, UI states

### Community 121 - "Add / edit branch"
Cohesion: 0.29
Nodes (6): Add / edit branch, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 122 - "Home (Dashboard)"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Home (Dashboard), On page load, Pick another day or customer, State & storage, UI states

### Community 123 - "FieldLabel.jsx"
Cohesion: 0.28
Nodes (5): InfoTooltip(), MAX_LENGTH, MAX_QUANTITY, FIELD_HELP, optionShape

### Community 125 - "States"
Cohesion: 0.22
Nodes (8): API calls on this page, Decisions, Delete user state, Save user state (add / edit form), Shared components used, State & storage, States, UI states

### Community 126 - "Add / edit production schedule"
Cohesion: 0.29
Nodes (6): Add / edit production schedule, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 127 - "Locations"
Cohesion: 0.25
Nodes (7): API calls on this page, Decisions, Delete user location, Locations, Shared components used, State & storage, UI states

### Community 128 - "0019. Monitoring: machine list, then the machine's tabs with a back arrow"
Cohesion: 0.50
Nodes (4): 0019. Monitoring: machine list, then the machine's tabs with a back arrow, Alternatives considered, Consequences, Context

### Community 129 - "Controllers"
Cohesion: 0.29
Nodes (7): API calls on this page, Controllers, Decisions, Delete controller, Shared components used, State & storage, UI states

### Community 130 - "ControllerList.jsx"
Cohesion: 0.52
Nodes (6): byBrandThenName(), byName(), ControllerList(), matchesSearch(), ControllerList, deleteController()

### Community 131 - "unwrap"
Cohesion: 0.09
Nodes (40): On page load, On page load, On page load, On page load, On page load, apiClient, pendingGets, sharedGet() (+32 more)

### Community 132 - "validators.js"
Cohesion: 0.32
Nodes (7): fileRule(), isBlank(), matches(), PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PATTERNS, required()

### Community 133 - "ThemeShowcase.jsx"
Cohesion: 0.29
Nodes (6): EXCEPTIONS, FILTERS, KPIS, MACHINES, TABS, ThemeShowcase

### Community 134 - "loginAs.js"
Cohesion: 0.09
Nodes (24): 0017. Log in as customer in a new tab, on the tab's own API path, Alternatives considered, Consequences, Context, Decision, 0018. Log in as customer opens the dashboard directly (no /login-as page), Alternatives considered, Consequences (+16 more)

### Community 135 - "0015. Clientele is a Masters page, not an Account Center tab"
Cohesion: 0.40
Nodes (5): 0015. Clientele is a Masters page, not an Account Center tab, Alternatives considered, Consequences, Context, Decision

### Community 136 - "Add / edit customer or user"
Cohesion: 0.33
Nodes (6): Add / edit customer or user, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 138 - "ProductionScheduleList.jsx"
Cohesion: 0.27
Nodes (7): matchesSearch(), ProductionScheduleList(), scheduleDates(), ProductionScheduleList, deleteProductionSchedule(), formatOrdinalDate(), ordinal()

### Community 139 - "PlannedTab.jsx"
Cohesion: 0.36
Nodes (5): MONITORING_MACHINE_TABS, TAB_SCREENS, PlannedTab(), ToolLife(), ToolList()

### Community 140 - "zod"
Cohesion: 0.50
Nodes (3): zod, INITIAL_VALUES, loginSchema

### Community 141 - "MonitoringMachine"
Cohesion: 0.14
Nodes (15): 0012. Monitoring: Productivity and Machine Health on one tabbed page, Alternatives considered, Consequences, Context, Decision, API calls on this page, Decisions, On page load (+7 more)

### Community 142 - "0013. Monitoring starts with a machine list; All Machines is set-up only"
Cohesion: 0.40
Nodes (5): 0013. Monitoring starts with a machine list; All Machines is set-up only, Alternatives considered, Consequences, Context, Decision

### Community 143 - "0024. Operations Center: a second dashboard beside Home, on the existing APIs"
Cohesion: 0.50
Nodes (4): 0024. Operations Center: a second dashboard beside Home, on the existing APIs, Alternatives considered, Consequences, Context

## Ambiguous Edges - Review These
- `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` → `Production Schedule (Single/Multiple Day jobs)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **44 isolated node(s):** `bootstrap`, `@types/react`, `@types/react-dom`, `eslint`, `sass` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 620 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `Loader`, `BarLineChart.jsx`, `liveSocket.js`, `ControllerList.jsx`, `AddMachine.jsx`, `react-hook-form`, `AxisValuesCard.jsx`, `Speedometer.jsx`, `Productivity.jsx`, `machineLocation.js`, `PlannedTab.jsx`, `AddPart.jsx`, `reportSettings.js`, `theme.js`, `AddProductionSchedule.jsx`, `StateFormModal.jsx`, `ProductionScheduleList.jsx`, `ProtectedRoute`, `BrandFormModal.jsx`, `ConfirmModal`, `OperatorTaskEditor.jsx`, `MachineDiagnostics.jsx`, `ClienteleFormModal.jsx`, `IntelligencePanels.jsx`, `package.json`, `DatePicker.jsx`, `CountryFormModal.jsx`, `ThemeShowcase.jsx`, `MachinePlcVariables.jsx`, `UserGuide.jsx`, `react-bootstrap`, `ModeReasonModal.jsx`, `healthSensors.js`, `BreakFormModal.jsx`, `VirtualScreen.jsx`, `ReasonFormModal.jsx`, `AddCustomer.jsx`, `OperationsCenter.jsx`, `operationsSettings.js`, `LoginBackdropParts.jsx`, `AuthProvider.jsx`, `MainLayout.jsx`, `DiagnosticsPlcVariables.jsx`, `SortableHead`, `dateTime.js`, `ModelFormModal.jsx`, `toast`, `diagnosticsSettings.js`, `routes.js`, `app.js`, `MachineAccuracyEditor.jsx`, `HolidayFormModal.jsx`, `DateRangePicker.jsx`, `ShiftFormModal.jsx`, `ControllerFormModal.jsx`, `OperatorTaskSetup.jsx`, `Login.jsx`, `ModeGanttChart.jsx`, `toast.js`, `MonitoringMachines.jsx`, `operatorScheduleSettings.js`, `App.jsx`, `FieldLabel.jsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Loader()` (e.g. with `Shared components used` and `UI states`) actually correct?**
  _`Loader()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `bootstrap`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Loader` be split into smaller, more focused modules?**
  _Cohesion score 0.10810810810810811 - nodes in this community are weakly interconnected._
- **Why does `ProtectedRoute()` connect `ProtectedRoute` to `Controllers`, `Loader`, `loginAs.js`, `AxisValuesCard.jsx`, `Add / edit customer or user`, `AddPart.jsx`, `MonitoringMachine`, `All machines`, `userShopService.js`, `reasonPages.js`, `licenceKeyService.js`, `Holidays / week off`, `My sessions`, `userLineService.js`, `routes.js`, `Countries`, `MainLayout`, `Breaks`, `Productivity`, `Parts`, `Customers / Users list`, `Production schedules`, `Machine accuracy`, `Operations Center`, `userCityService.js`, `Machine diagnostics`, `User guide`, `Brands`, `Machine PLC node IDs`, `Monitoring (machine list)`, `App shell (session, logout, theme)`, `Machine models`, `Operator wise production schedule`, `Clientele`, `Operator tasks`, `Supervisors`, `Shifts`, `User sessions`, `Reports (OEE, Downtime, Production)`, `Add / edit branch`, `Home (Dashboard)`, `States`, `Add / edit production schedule`, `Locations`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `BarLineChart.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14805194805194805 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` and `Production Schedule (Single/Multiple Day jobs)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._