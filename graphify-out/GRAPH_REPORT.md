# Graph Report - 7th-sense-client  (2026-12-02)

## Corpus Check
- 406 files · ~251,171 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .scss 4, .template 1)

## Summary
- 2632 nodes · 9259 edges · 138 communities (134 shown, 4 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 667 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `134e07f6`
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
- react-bootstrap
- Project Docs & Conventions
- MachineLocationFilter.jsx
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
- react-bootstrap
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
- getUsers
- routes.js
- 0023. One list, row and form for the name-under-a-parent organization levels
- dateTime.js
- All machines
- healthSensors.js
- userShopService.js
- BreakFormModal.jsx
- VirtualScreen.jsx
- unwrap
- Licence keys
- AddCustomer.jsx
- reasonPages.js
- PlantIntelligence.jsx
- operationsSettings.js
- DiagnosticsPlcVariables.jsx
- BrandFormModal.jsx
- AuthProvider.jsx
- User guide
- formatClock12
- SortableHead
- machines.js
- Holidays / week off
- modeReasonForm.js
- ModelFormModal.jsx
- toast
- DiagnosticsPlcVariables.jsx
- machineLocation.js
- modeTypeOf
- My sessions
- 0014. Business Setup renamed Account Center; old Account Center item removed
- Add / edit part
- 0008. Folder structure by page and by concern
- Monitoring (machine list)
- HolidayFormModal.jsx
- 0006. React-Bootstrap with SCSS design tokens
- Cells
- ControllerFormModal.jsx
- Countries
- withQuery
- vite.config.js
- MachineAccuracyEditor.jsx
- 0015. Clientele is a Masters page, not an Account Center tab
- 0003. Server state via service modules and useLoad, Context only for the session
- MainLayout
- ShiftFormModal.jsx
- LoginClock.jsx
- 0022. Ponytail plugin for Claude Code, under this repo's rules
- Supervisors
- sharedGet
- Topbar.jsx
- ModeGanttChart.jsx
- IntelligencePanels.jsx
- ReportParts.jsx
- toast.js
- 0005. Forms with react-hook-form and zod
- Login
- 0009. Page-wise flow documentation in docs/pages
- ConfirmModal
- Customers / Users list
- Add / edit production schedule
- Machine accuracy
- Operations Center
- Machine health
- unwrapList
- 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page
- adr/README.md
- Machine diagnostics
- MonitoringMachines.jsx
- Lines
- ReasonFormModal.jsx
- Productivity
- operatorScheduleSettings.js
- Machine models
- Sidebar.jsx
- User sessions
- OpsFloorMap.jsx
- Add / edit branch
- Machine PLC node IDs
- Operator wise production schedule
- Clientele
- Operator tasks
- Speedometer.jsx
- 0028. Machine location fields and list filters come from the customer's filters
- scripts
- 0010. Organization levels on one tabbed page, a route per tab
- Reports (OEE, Downtime, Production)
- Breaks
- Home (Dashboard)
- Cities
- States
- Virtual Screen (machine tab)
- Client documentation
- productivity.md
- Controllers
- ProductionScheduleList.jsx
- Shifts
- Add / edit machine
- userCityService.js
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

## Communities (138 total, 4 thin omitted)

### Community 0 - "react"
Cohesion: 0.17
Nodes (22): Shared components used, prop-types, react, IconAction(), StatusBadge(), ACTION_ICONS, BrandRow(), BreakRow() (+14 more)

### Community 1 - "pages.jsx"
Cohesion: 0.10
Nodes (22): byBrandThenName(), byName(), ControllerList(), matchesSearch(), REASON_KIND, About, AddPart, AddProductionSchedule (+14 more)

### Community 2 - "BarLineChart.jsx"
Cohesion: 0.18
Nodes (40): Shared components used, Downtime Report, Shared components used, recharts, AreaGrowthChart(), BarLineChart(), ChartFrame(), axisPropTypes (+32 more)

### Community 3 - "liveSocket.js"
Cohesion: 0.14
Nodes (33): useMachineLive(), applyAnswer(), applyStatus(), applyValues(), checkSession(), connectionListeners, disconnectLive(), EMPTY_STATE (+25 more)

### Community 4 - "Productivity.jsx"
Cohesion: 0.09
Nodes (38): ModeTimelineCard(), readoutClock, readoutTime, chartMessage(), dayLabel, pickedMachineIds(), Productivity(), programIn() (+30 more)

### Community 5 - "AddMachine.jsx"
Cohesion: 0.13
Nodes (29): AddMachine(), byName(), Field(), loadAccuracies(), loadBrands(), loadControllers(), loadCustomers(), loadModels() (+21 more)

### Community 6 - "react-hook-form"
Cohesion: 0.17
Nodes (18): Other, StatusToggle(), DEFAULT_DURATION, DURATION_VALUES, editSchema, GENERATE_INITIAL_VALUES, generateSchema, LICENCE_DURATIONS (+10 more)

### Community 7 - "AxisValuesCard.jsx"
Cohesion: 0.17
Nodes (21): Axis Values (X, Y, Z), AXIS_DECIMALS, AXIS_MAX_RAW_VALUES, AXIS_MIN_ZOOM_MS, AXIS_RANGES, AXIS_REFRESH_MAX_MINUTES, AXIS_REFRESH_MS, AXIS_SETS (+13 more)

### Community 8 - "react-bootstrap"
Cohesion: 0.11
Nodes (36): State & storage, State & storage, customerLabel(), ALL_MACHINE_ROLES, CUSTOMER_ROLE_ID, MANAGERS, ROLE_LABELS, ROLES (+28 more)

### Community 9 - "Project Docs & Conventions"
Cohesion: 0.11
Nodes (22): Frontend Engineering Agent Configuration, API Integration via Axios apiClient, 7thSense UI/UX & Navigation Review (frozen sim data), AI Insights & Copilot (frozen insights), OEE (Availability / Performance / Quality), Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup), CLAUDE.md Project Instructions, API Response Envelope {statusCode, success, message, data} (+14 more)

### Community 10 - "MachineLocationFilter.jsx"
Cohesion: 0.47
Nodes (5): ADR-0028, hasLocationPicks(), locationPickChips(), levelShape, MachineLocationFilter()

### Community 11 - "ProtectedRoute"
Cohesion: 0.07
Nodes (30): 0002. React Router with one route table and role guards, Alternatives considered, Consequences, Context, Decision, Coming soon (unbuilt sidebar links), Decisions, On page load (+22 more)

### Community 12 - "AddPart.jsx"
Cohesion: 0.09
Nodes (38): Save part (add / edit form), react-hook-form, AddPart(), byName(), checkDrawing, DrawingUpload(), MachinePicker(), summary() (+30 more)

### Community 13 - "reportSettings.js"
Cohesion: 0.08
Nodes (47): Export CSV, OEE_LIMITS, OEE_SERIES, DowntimeReportBody(), groupColumns, reasonColumns, reasonRows(), oeeColumns (+39 more)

### Community 14 - "Login.jsx"
Cohesion: 0.12
Nodes (26): @/assets/scss/theme-light.scss?inline, BREAKPOINTS, STORAGE_KEYS, THEME, SidebarContext, SidebarProvider(), useMediaQuery(), Login() (+18 more)

### Community 15 - "AddProductionSchedule.jsx"
Cohesion: 0.12
Nodes (27): Save production schedule (add / edit form), DatePicker(), AddProductionSchedule(), byLabel(), EMPTY_LISTS, ITEM_SELECTS, userLabel(), EMPTY_ITEM (+19 more)

### Community 16 - "Page flows"
Cohesion: 0.14
Nodes (14): Dashboard, Masters, Masters › Downtime, Masters › Organization, Masters › Shift, Masters › Users, Operations, Operations › Monitoring (+6 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, bootstrap, bootstrap-icons, country-region-data, @fontsource-variable/roboto, @hookform/resolvers, libphonenumber-js (+9 more)

### Community 18 - "intelligenceSettings.js"
Cohesion: 0.11
Nodes (37): monitoringSearchPath(), FleetTiles(), addModeSeconds(), alarmRows(), analyse(), availabilityTrend(), biggestTimeLoss(), buildInsights() (+29 more)

### Community 19 - "StateFormModal.jsx"
Cohesion: 0.10
Nodes (34): country-region-data, MultiSelectPicker(), summary(), toGroups(), OrgCustomerField(), ALL_COUNTRIES, byName, findLibraryCountry() (+26 more)

### Community 20 - "0001. Single-page app with React 19 and Vite"
Cohesion: 0.33
Nodes (5): 0001. Single-page app with React 19 and Vite, Alternatives considered, Consequences, Context, Decision

### Community 21 - "react-bootstrap"
Cohesion: 0.12
Nodes (23): Decision, react-bootstrap, Loader(), AccountCenterPage(), isTabActive(), TAB_SCREENS, OrganizationPage(), PlannedTab() (+15 more)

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
Nodes (17): ADR-0013, On page load, buildChecks(), buildVerdict(), DEFAULT_LIVE_INTERVAL, DIAGNOSTICS_REFRESH_MS, socketCheck(), dateTime (+9 more)

### Community 27 - "TimePicker.jsx"
Cohesion: 0.12
Nodes (22): assignRef(), PickerField(), POPPER_CONFIG, centerOption(), HOURS, MINUTES, TimeColumn(), TimePanel() (+14 more)

### Community 28 - "ChartCard"
Cohesion: 0.11
Nodes (37): Decision, Rules & edge cases, ChartCard(), UNKNOWN_MODE_COLOR, customerOptionLabel(), dayTitle, Home(), DayCard() (+29 more)

### Community 29 - "package.json"
Cohesion: 0.12
Nodes (18): name, private, type, version, axios, bootstrap, bootstrap-icons, eslint (+10 more)

### Community 30 - "App shell (session, logout, theme)"
Cohesion: 0.14
Nodes (14): API calls on this page, App shell (session, logout, theme), Change theme, Click Log out, Decisions, On page load, Shared components used, State & storage (+6 more)

### Community 31 - "UserGuide.jsx"
Cohesion: 0.18
Nodes (18): navLinks(), NUMBERED_STEPS, OpenLink(), SectionCard(), SECTIONS, SetupStep(), textOf(), UserGuide() (+10 more)

### Community 32 - "Login Logo Asset"
Cohesion: 0.67
Nodes (3): 7th Sense Brand Orange (#f79420 / #f7941d), 7th Sense Login Logo (SVG), Stylized Orange '7' Line Mark (#f79420)

### Community 33 - "MachinePlcVariables.jsx"
Cohesion: 0.13
Nodes (33): Live value, Reset to default, countOf(), ADR-0020, MachinePlcVariables(), NO_VALUES, withoutKeys(), withReader() (+25 more)

### Community 34 - "getUsers"
Cohesion: 0.12
Nodes (28): On page load, Save branch (add / edit form), On page load, On page load, Choose the user's machines (Access card), On page load, On page load, On page load (+20 more)

### Community 35 - "routes.js"
Cohesion: 0.16
Nodes (14): react-router-dom, ACCOUNT_CENTER_PATHS, ACCOUNT_CENTER_TABS, MONITOR_REFRESH_MS, MONITORING_MACHINE_TABS, MONITORING_PATHS, NAV_SECTIONS, ORG_LEVEL (+6 more)

### Community 36 - "0023. One list, row and form for the name-under-a-parent organization levels"
Cohesion: 0.40
Nodes (4): 0023. One list, row and form for the name-under-a-parent organization levels, Alternatives considered, Consequences, Context

### Community 37 - "dateTime.js"
Cohesion: 0.12
Nodes (39): ChartDateFilter(), clamp(), DateCalendar(), dayLabel, keyToDay(), monthGrid(), monthName, MONTHS (+31 more)

### Community 38 - "All machines"
Cohesion: 0.20
Nodes (10): All machines, API calls on this page, Decisions, Delete machine, Edit machine, Filter by location, On page load, Shared components used (+2 more)

### Community 39 - "healthSensors.js"
Cohesion: 0.07
Nodes (55): niceTicks(), STEP_MULTIPLES, MACHINE_MODES, buildDay(), dayLabel, dayLoad(), dayStates(), dayWindow() (+47 more)

### Community 40 - "userShopService.js"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user shop, Shared components used, Shops, State & storage, UI states

### Community 41 - "BreakFormModal.jsx"
Cohesion: 0.27
Nodes (11): Save break (add / edit form), SHIFT_STATUS, breakSchema, INITIAL_VALUES, MAX_LENGTH, toBreakPayload(), toFormValues(), BreakFormModal() (+3 more)

### Community 42 - "VirtualScreen.jsx"
Cohesion: 0.07
Nodes (45): What the screen shows, ADR-0009, ADR-0021, LIVE_CHANNELS, LIVE_CODES, LIVE_INTERVAL_MS, LIVE_RELOAD_EVENTS, SPINDLE_LOAD (+37 more)

### Community 43 - "unwrap"
Cohesion: 0.10
Nodes (28): On page load, Save clientele (add / edit form), Save machine (add / edit form), On page load, useLocationSetup(), apiClient, pendingGets, unauthorizedListeners (+20 more)

### Community 44 - "Licence keys"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Delete licence key, Generate licence keys, Licence keys, Save licence key (add / edit form), Save licence keys (add / edit form), Shared components used (+2 more)

### Community 45 - "AddCustomer.jsx"
Cohesion: 0.06
Nodes (67): Save user (add / edit form), libphonenumber-js, DEFAULT_THEME, THEMES, COUNTRIES, DEFAULT_COUNTRY, DEFAULT_TIME_ZONE, ENABLED_COUNTRIES (+59 more)

### Community 46 - "reasonPages.js"
Cohesion: 0.16
Nodes (18): API calls on this page, Decisions, Delete downtime reason, Delete idle reason, Downtime / idle reasons, On page load, Save downtime reason (add / edit form), Save idle reason (add / edit form) (+10 more)

### Community 47 - "PlantIntelligence.jsx"
Cohesion: 0.11
Nodes (33): Decision, Decision, On page load, API calls on this page, Change the period or the customer, Decisions, Findings, On page load (+25 more)

### Community 48 - "operationsSettings.js"
Cohesion: 0.12
Nodes (30): FLEET_MODES, hasLocation(), ACTION_LIMIT, alarmActions(), biggestLoss(), buildActions(), buildReadiness(), expiryAlert() (+22 more)

### Community 49 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.18
Nodes (15): Check machine (is the machine on?), CHECK_LABELS, CHECK_STATUS, ADR-0021, MACHINE_STATE, machineStateLook(), NETWORK_ROWS, networkRowLabel() (+7 more)

### Community 50 - "BrandFormModal.jsx"
Cohesion: 0.14
Nodes (18): API calls on this page, Brands, Decisions, Delete brand, On page load, Save brand (add / edit form), Shared components used, State & storage (+10 more)

### Community 51 - "AuthProvider.jsx"
Cohesion: 0.09
Nodes (27): 0004. Axios client with the HttpOnly session cookie, Alternatives considered, Consequences, Context, Decision, 0021. Virtual Screen: live values over Socket.IO, REST for derived data, Alternatives considered, Consequences (+19 more)

### Community 52 - "User guide"
Cohesion: 0.25
Nodes (8): Decisions, On page load, Rules & edge cases, Sections, Shared components used, State & storage, UI states, User guide

### Community 53 - "formatClock12"
Cohesion: 0.42
Nodes (9): SHIFT_TYPES, Clock(), minutesBetween(), ShiftCard(), toMinutes(), typeLabel(), formatClock12(), formatHoursMinutes() (+1 more)

### Community 54 - "SortableHead"
Cohesion: 0.09
Nodes (61): Decision, UI states, ARIA_SORT, SortableHead(), TableNoResults(), pageItems(), TablePagination(), PAGE_SIZES (+53 more)

### Community 55 - "machines.js"
Cohesion: 0.22
Nodes (9): CONTROLLER_VERSION_TYPES, MACHINE_HEALTH_ALL, MACHINE_HEALTH_SENSORS, MACHINE_STATUS, MACHINE_SYSTEM_TYPES, SECURITY_MODES, ALL_IDS, HealthSensorPicker() (+1 more)

### Community 56 - "Holidays / week off"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete holiday, Holidays / week off, Shared components used, State & storage, UI states

### Community 57 - "modeReasonForm.js"
Cohesion: 0.18
Nodes (24): Add a downtime or idle reason, clockFormat, dateValue(), dayFormat, firstFreeSpan(), floorMinute(), formatClock(), formatDay() (+16 more)

### Community 58 - "ModelFormModal.jsx"
Cohesion: 0.26
Nodes (12): Save model (add / edit form), ControllerOptions(), groupByBrand(), INITIAL_VALUES, modelSchema, NAME_MAX_LENGTH, toFormValues(), toModelPayload() (+4 more)

### Community 59 - "toast"
Cohesion: 0.16
Nodes (18): BRANCH_STATUS, labelClass(), branchSchema, INITIAL_VALUES, optional(), REQUIRED_FIELDS, toBranchPayload(), toFormValues() (+10 more)

### Community 60 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.14
Nodes (21): Shared components used, NoResults(), dayClock, DiagnosticsPlcVariables(), Fact(), ADR-0021, NO_VALUES, plcReason() (+13 more)

### Community 61 - "machineLocation.js"
Cohesion: 0.15
Nodes (23): Decision, Pick the location (Location card), FIELD_HELP, clearLocationLevel(), dropHiddenLowerLevels(), formLevels(), hiddenLowerLevel(), ADR-0025 (+15 more)

### Community 62 - "modeTypeOf"
Cohesion: 0.17
Nodes (22): On page load, Action queue rules, What the screen shows, modeTypeOf(), MachineBrowser(), matchesSearch(), locationLabel(), LocationFilterToggle() (+14 more)

### Community 63 - "My sessions"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Log out all other sessions, Log out one session, My sessions, On page load, Shared components used, State & storage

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
Cohesion: 0.19
Nodes (15): Save holiday (add / edit form), ALL_WEEKDAYS, BREAK_NAME_SUGGESTIONS, HOLIDAY_TYPES, WEEKDAYS, holidaySchema, INITIAL_VALUES, MAX_LENGTH (+7 more)

### Community 69 - "0006. React-Bootstrap with SCSS design tokens"
Cohesion: 0.33
Nodes (5): 0006. React-Bootstrap with SCSS design tokens, Alternatives considered, Consequences, Context, Decision

### Community 70 - "Cells"
Cohesion: 0.29
Nodes (7): API calls on this page, Cells, Decisions, Delete user cell, Shared components used, State & storage, UI states

### Community 71 - "ControllerFormModal.jsx"
Cohesion: 0.20
Nodes (13): Save controller (add / edit form), zod, controllerSchema, INITIAL_VALUES, MAX_LENGTH, toControllerPayload(), toFormValues(), ControllerFormModal() (+5 more)

### Community 72 - "Countries"
Cohesion: 0.22
Nodes (9): API calls on this page, Countries, Decisions, Delete user country, On page load, Save user country (add / edit form), Shared components used, State & storage (+1 more)

### Community 73 - "withQuery"
Cohesion: 0.16
Nodes (25): chartMessage(), clockLabel, customerOptionLabel(), dayLabel, dayTitle, ADR-0024, OperationsCenter(), orNull() (+17 more)

### Community 74 - "vite.config.js"
Cohesion: 0.29
Nodes (4): vite, @vitejs/plugin-react, __dirname, SASS_SILENCED

### Community 75 - "MachineAccuracyEditor.jsx"
Cohesion: 0.24
Nodes (12): FieldLabel(), InfoTooltip(), MachineAccuracyEditor(), ACCURACY_MAX_LENGTH, accuracySchema, INITIAL_VALUES, toAccuracyName(), toFormValues() (+4 more)

### Community 76 - "0015. Clientele is a Masters page, not an Account Center tab"
Cohesion: 0.50
Nodes (4): 0015. Clientele is a Masters page, not an Account Center tab, Alternatives considered, Consequences, Context

### Community 77 - "0003. Server state via service modules and useLoad, Context only for the session"
Cohesion: 0.40
Nodes (4): 0003. Server state via service modules and useLoad, Context only for the session, Alternatives considered, Consequences, Context

### Community 78 - "MainLayout"
Cohesion: 0.05
Nodes (42): About, Decisions, State & storage, UI states, API calls on this page, Branches, Decisions, Delete branch (+34 more)

### Community 79 - "ShiftFormModal.jsx"
Cohesion: 0.23
Nodes (16): Save shift (add / edit form), clock(), EMPTY_BREAK_ROW, INITIAL_VALUES, MAX_BREAKS, MAX_LENGTH, offset(), shiftSchema() (+8 more)

### Community 80 - "LoginClock.jsx"
Cohesion: 0.53
Nodes (5): LoginClock(), formatOrdinalDate(), formatTime12(), formatWeekday(), ordinal()

### Community 81 - "0022. Ponytail plugin for Claude Code, under this repo's rules"
Cohesion: 0.33
Nodes (5): 0022. Ponytail plugin for Claude Code, under this repo's rules, Alternatives considered, Consequences, Context, Decision

### Community 82 - "Supervisors"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user supervisor, Shared components used, State & storage, Supervisors, UI states

### Community 83 - "sharedGet"
Cohesion: 0.16
Nodes (18): Decision, On page load, On page load, On page load, sharedGet(), getBrands(), getControllers(), getModels() (+10 more)

### Community 84 - "Topbar.jsx"
Cohesion: 0.16
Nodes (17): BrandLogo(), LOGO_MARKUP, LiveClock(), Footer(), AppShell(), displayName(), Topbar(), env (+9 more)

### Community 85 - "ModeGanttChart.jsx"
Cohesion: 0.17
Nodes (11): 0007. Recharts for charts, plain SVG for the Gantt, Alternatives considered, Consequences, Context, Decision, clockMinutes, clockWithSeconds, ModeGanttChart() (+3 more)

### Community 86 - "IntelligencePanels.jsx"
Cohesion: 0.16
Nodes (20): scoreTone(), Change(), ExecutiveSummaryCard(), lastSeenLabel, OutlookCard(), Sparkline(), TimeLossCard(), ALARM_LIMIT (+12 more)

### Community 87 - "ReportParts.jsx"
Cohesion: 0.14
Nodes (18): MACHINE_NOUN, PRODUCTIVITY_DATE_MIN, SCHEDULE_MODES, SHIFT_NOUN, shiftOption(), DowntimeReport(), OeeReport(), ReportFilterPanel() (+10 more)

### Community 88 - "toast.js"
Cohesion: 0.20
Nodes (14): TOAST_DEFAULTS, byBrandControllerName(), compareText(), matchesSearch(), ModelList(), ModelList, deleteModel(), dismiss() (+6 more)

### Community 89 - "0005. Forms with react-hook-form and zod"
Cohesion: 0.33
Nodes (5): 0005. Forms with react-hook-form and zod, Alternatives considered, Consequences, Context, Decision

### Community 90 - "Login"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Log out other device and continue (conflict modal), Login, Shared components used, State & storage, Submit login form, UI states

### Community 91 - "0009. Page-wise flow documentation in docs/pages"
Cohesion: 0.33
Nodes (5): 0009. Page-wise flow documentation in docs/pages, Alternatives considered, Consequences, Context, Decision

### Community 92 - "ConfirmModal"
Cohesion: 0.18
Nodes (13): UI states, UI states, ConfirmModal(), LicenceKeySetup(), matchesSearch(), STATUS_FILTERS, MachineList(), ShiftSetup() (+5 more)

### Community 93 - "Customers / Users list"
Cohesion: 0.22
Nodes (9): API calls on this page, Customers / Users list, Decisions, Delete user, Save user (add / edit form), Shared components used, State & storage, UI states (+1 more)

### Community 94 - "Add / edit production schedule"
Cohesion: 0.33
Nodes (6): Add / edit production schedule, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 95 - "Machine accuracy"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Delete machine accuracy, Machine accuracy, On page load, Save machine accuracy (add / edit form), Shared components used, State & storage (+1 more)

### Community 96 - "Operations Center"
Cohesion: 0.25
Nodes (8): API calls on this page, Change the date or the customer, Decisions, Operations Center, Rules & edge cases, Shared components used, State & storage, UI states

### Community 97 - "Machine health"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Live updates, Machine health, Shared components used, State & storage, UI states, Zoom the axis charts

### Community 98 - "unwrapList"
Cohesion: 0.10
Nodes (40): On page load, Save user cell (add / edit form), On page load, On page load, Save user line (add / edit form), On page load, Save user location (add / edit form), On page load (+32 more)

### Community 99 - "0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page"
Cohesion: 0.40
Nodes (5): 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 101 - "Machine diagnostics"
Cohesion: 0.20
Nodes (10): API calls on this page, Decisions, Machine diagnostics, PLC variables (OPC UA), State & storage, The checks, UI states, Watch variables live (+2 more)

### Community 102 - "MonitoringMachines.jsx"
Cohesion: 0.09
Nodes (26): 0013. Monitoring starts with a machine list; All Machines is set-up only, Alternatives considered, Consequences, Context, Decision, 0019. Monitoring: machine list, then the machine's tabs with a back arrow, Alternatives considered, Consequences (+18 more)

### Community 103 - "Lines"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user line, Lines, Shared components used, State & storage, UI states

### Community 104 - "ReasonFormModal.jsx"
Cohesion: 0.27
Nodes (10): @hookform/resolvers, INITIAL_VALUES, MAX_LENGTH, REASON_STATUS, reasonSchema, toFormValues(), toReasonPayload(), ReasonFormModal() (+2 more)

### Community 105 - "Productivity"
Cohesion: 0.16
Nodes (14): 0020. Virtual Screen: one REST snapshot polled every 5 s, Alternatives considered, Consequences, Context, Decision, API calls on this page, Change the Machine Modes period, Decisions (+6 more)

### Community 106 - "operatorScheduleSettings.js"
Cohesion: 0.49
Nodes (8): OperatorJobRow(), dateLabel(), EMPTY_FILTERS, filterOptions(), machineLabel(), matchesSearch(), partLabel(), periodLabel()

### Community 107 - "Machine models"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete model, Machine models, Shared components used, State & storage, UI states

### Community 108 - "Sidebar.jsx"
Cohesion: 0.35
Nodes (9): Sidebar(), isAlsoActive(), linkClass(), navLeafShape, SidebarItem(), filterNavByRole(), flattenNav(), hasActiveChild() (+1 more)

### Community 109 - "User sessions"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Log out one session / Log out all, On page load, Shared components used, State & storage, User sessions

### Community 110 - "OpsFloorMap.jsx"
Cohesion: 0.35
Nodes (11): machineMonitorPath(), fleetModeCounts(), secondsInMode(), floorGroups(), machineInChip(), chipTone(), MachineTile(), OpsFloorMap() (+3 more)

### Community 111 - "Add / edit branch"
Cohesion: 0.33
Nodes (6): Add / edit branch, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 112 - "Machine PLC node IDs"
Cohesion: 0.25
Nodes (8): API calls on this page, Change a node ID, Decisions, Machine PLC node IDs, On page load, Rules & edge cases, State & storage, Test a node ID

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

### Community 117 - "0028. Machine location fields and list filters come from the customer's filters"
Cohesion: 0.50
Nodes (4): 0028. Machine location fields and list filters come from the customer's filters, Alternatives considered, Consequences, Context

### Community 118 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:theme, dev, lint, preview

### Community 119 - "0010. Organization levels on one tabbed page, a route per tab"
Cohesion: 0.40
Nodes (5): 0010. Organization levels on one tabbed page, a route per tab, Alternatives considered, Consequences, Context, Decision

### Community 120 - "Reports (OEE, Downtime, Production)"
Cohesion: 0.20
Nodes (9): API calls on this page, Decisions, OEE Report, On page load / any filter change, Production Report, Reports (OEE, Downtime, Production), Rules & edge cases, State & storage (+1 more)

### Community 121 - "Breaks"
Cohesion: 0.29
Nodes (7): API calls on this page, Breaks, Decisions, Delete break, Shared components used, State & storage, UI states

### Community 122 - "Home (Dashboard)"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Home (Dashboard), On page load, Pick another day or customer, State & storage, UI states

### Community 123 - "Cities"
Cohesion: 0.29
Nodes (7): API calls on this page, Cities, Decisions, Delete user city, Shared components used, State & storage, UI states

### Community 125 - "States"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete user state, Save user state (add / edit form), Shared components used, State & storage, States, UI states

### Community 126 - "Virtual Screen (machine tab)"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Live values (Socket.IO), On page load, Rules & edge cases, Shared components used, State & storage, UI states (+1 more)

### Community 127 - "Client documentation"
Cohesion: 0.50
Nodes (4): Client documentation, How to use Postman, How to view the API docs in Chrome (Swagger UI), How to view the page flow docs

### Community 128 - "productivity.md"
Cohesion: 0.10
Nodes (17): 0012. Monitoring: Productivity and Machine Health on one tabbed page, Alternatives considered, Consequences, Context, Decision, 0024. Operations Center: a second dashboard beside Home, on the existing APIs, Alternatives considered, Consequences (+9 more)

### Community 129 - "Controllers"
Cohesion: 0.29
Nodes (7): API calls on this page, Controllers, Decisions, Delete controller, Shared components used, State & storage, UI states

### Community 130 - "ProductionScheduleList.jsx"
Cohesion: 0.52
Nodes (6): matchesSearch(), ProductionScheduleList(), scheduleDates(), ScheduleRow(), ProductionScheduleList, deleteProductionSchedule()

### Community 131 - "Shifts"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete shift, Shared components used, Shifts, State & storage, UI states

### Community 132 - "Add / edit machine"
Cohesion: 0.33
Nodes (6): Add / edit machine, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 133 - "userCityService.js"
Cohesion: 0.50
Nodes (4): Save user city (add / edit form), createUserCity(), deleteUserCity(), updateUserCity()

### Community 134 - "loginAs.js"
Cohesion: 0.09
Nodes (23): ADR-0027, 0017. Log in as customer in a new tab, on the tab's own API path, Alternatives considered, Consequences, Context, Decision, 0018. Log in as customer opens the dashboard directly (no /login-as page), Alternatives considered (+15 more)

### Community 135 - "7th Sense Logo (seven-logo.svg)"
Cohesion: 0.67
Nodes (4): 7th Sense Logo (seven-logo.svg), 7th Sense Brand Identity, Brand Orange #f7941d, Stylized '7' Line Mark (nested strokes with dot accents)

## Ambiguous Edges - Review These
- `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` → `Production Schedule (Single/Multiple Day jobs)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **44 isolated node(s):** `bootstrap`, `@types/react`, `@types/react-dom`, `eslint`, `sass` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 597 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ProtectedRoute()` connect `ProtectedRoute` to `Controllers`, `Shifts`, `Add / edit machine`, `loginAs.js`, `react-bootstrap`, `react-bootstrap`, `App shell (session, logout, theme)`, `routes.js`, `All machines`, `userShopService.js`, `Licence keys`, `reasonPages.js`, `PlantIntelligence.jsx`, `BrandFormModal.jsx`, `User guide`, `Holidays / week off`, `My sessions`, `Add / edit part`, `Monitoring (machine list)`, `Cells`, `Countries`, `MainLayout`, `Supervisors`, `Customers / Users list`, `Add / edit production schedule`, `Machine accuracy`, `Operations Center`, `Machine health`, `Machine diagnostics`, `MonitoringMachines.jsx`, `Lines`, `Productivity`, `Machine models`, `User sessions`, `Add / edit branch`, `Machine PLC node IDs`, `Operator wise production schedule`, `Clientele`, `Operator tasks`, `Reports (OEE, Downtime, Production)`, `Breaks`, `Home (Dashboard)`, `Cities`, `States`, `Virtual Screen (machine tab)`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Loader()` (e.g. with `Shared components used` and `UI states`) actually correct?**
  _`Loader()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `bootstrap`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `pages.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09846153846153846 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `pages.jsx`, `BarLineChart.jsx`, `liveSocket.js`, `Productivity.jsx`, `AddMachine.jsx`, `loginAs.js`, `react-hook-form`, `react-bootstrap`, `AxisValuesCard.jsx`, `MachineLocationFilter.jsx`, `ProductionScheduleList.jsx`, `AddPart.jsx`, `reportSettings.js`, `Login.jsx`, `AddProductionSchedule.jsx`, `ProtectedRoute`, `StateFormModal.jsx`, `react-bootstrap`, `OperatorTaskEditor.jsx`, `MachineDiagnostics.jsx`, `TimePicker.jsx`, `ChartCard`, `package.json`, `UserGuide.jsx`, `MachinePlcVariables.jsx`, `dateTime.js`, `healthSensors.js`, `BreakFormModal.jsx`, `VirtualScreen.jsx`, `AddCustomer.jsx`, `PlantIntelligence.jsx`, `operationsSettings.js`, `BrandFormModal.jsx`, `AuthProvider.jsx`, `formatClock12`, `SortableHead`, `modeReasonForm.js`, `ModelFormModal.jsx`, `toast`, `DiagnosticsPlcVariables.jsx`, `HolidayFormModal.jsx`, `ControllerFormModal.jsx`, `withQuery`, `MachineAccuracyEditor.jsx`, `ShiftFormModal.jsx`, `LoginClock.jsx`, `Topbar.jsx`, `ModeGanttChart.jsx`, `IntelligencePanels.jsx`, `ReportParts.jsx`, `toast.js`, `ConfirmModal`, `MonitoringMachines.jsx`, `ReasonFormModal.jsx`, `operatorScheduleSettings.js`, `Sidebar.jsx`, `OpsFloorMap.jsx`, `Speedometer.jsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `liveSocket.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1361344537815126 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` and `Production Schedule (Single/Multiple Day jobs)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._