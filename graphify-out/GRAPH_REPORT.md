# Graph Report - 7th-sense-client  (2026-12-08)

## Corpus Check
- 408 files · ~253,336 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 11 file(s) not represented in the graph (top: (none) 6, .scss 4, .template 1)

## Summary
- 2663 nodes · 9325 edges · 139 communities (136 shown, 3 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 667 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `46920c78`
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
- customerName
- Project Docs & Conventions
- machineLocation.js
- ProtectedRoute
- AddPart.jsx
- reportSettings.js
- theme.js
- AddProductionSchedule.jsx
- useOrgUser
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
- IntelligencePanels.jsx
- package.json
- customerForm.js
- 0010. Organization levels on one tabbed page, a route per tab
- Login Logo Asset
- MachinePlcVariables
- UserGuide.jsx
- MachineHeatmap.jsx
- 0023. One list, row and form for the name-under-a-parent organization levels
- dateTime.js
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
- DiagnosticsPlcVariables.jsx
- LoginBackdropParts.jsx
- AuthProvider.jsx
- MainLayout
- DiagnosticsPlcVariables.jsx
- SortableHead
- ClienteleFormModal.jsx
- Holidays / week off
- modeReasonForm.js
- ModelFormModal.jsx
- toast
- DiagnosticsPlcVariables.jsx
- MachineLocationFields.jsx
- react-bootstrap
- My sessions
- 0014. Business Setup renamed Account Center; old Account Center item removed
- useMachineLive
- 0008. Folder structure by page and by concern
- Page flows
- HolidayFormModal.jsx
- 0006. React-Bootstrap with SCSS design tokens
- userCellService.js
- ControllerFormModal.jsx
- Countries
- unwrap
- MachineAccuracyEditor.jsx
- App.jsx
- formatClock12
- 0003. Server state via service modules and useLoad, Context only for the session
- Branches
- ShiftFormModal.jsx
- Breaks
- 0022. Ponytail plugin for Claude Code, under this repo's rules
- LiveClock.jsx
- OperatorTaskSetup.jsx
- Login.jsx
- machines.js
- SidebarProvider.jsx
- Parts
- remove
- 0005. Forms with react-hook-form and zod
- Login
- 0009. Page-wise flow documentation in docs/pages
- catalogService.js
- Customers / Users list
- Production schedules
- Machine accuracy
- Operations Center
- Machine health
- orgLevels.js
- 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page
- adr/README.md
- Machine diagnostics
- Tool List and Tool Life (machine tabs)
- 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before
- User guide
- getUsers
- operatorScheduleSettings.js
- DonutChart.jsx
- 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day
- validators.js
- Monitoring (machine list)
- App shell (session, logout, theme)
- Machine models
- Operator wise production schedule
- Clientele
- Operator tasks
- Supervisors
- Shifts
- scripts
- 0004. Axios client with the HttpOnly session cookie
- Shared components used
- Add / edit branch
- Home (Dashboard)
- Add / edit customer or user
- States
- Add / edit production schedule
- Client documentation
- productivity.md
- Controllers
- countryLibrary.js
- withQuery
- Add / edit machine
- 0007. Recharts for charts, plain SVG for the Gantt
- loginAs.js
- 0015. Clientele is a Masters page, not an Account Center tab
- 0028. Machine location fields and list filters come from the customer's filters
- ChartTooltip.jsx
- zod

## God Nodes (most connected - your core abstractions)
1. `react` - 155 edges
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
- `Delete machine accuracy` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/machine-accuracy.md → src/components/common/ConfirmModal.jsx
- `Log out one session` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/my-sessions.md → src/components/common/ConfirmModal.jsx
- `Delete operator task` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/operator-tasks.md → src/components/common/ConfirmModal.jsx
- `Delete task / Make inactive` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/task-list.md → src/components/common/ConfirmModal.jsx
- `Log out one session / Log out all` --references--> `ConfirmModal()`  [INFERRED]
  docs/pages/user-sessions.md → src/components/common/ConfirmModal.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Project convention documents (CLAUDE.md, frontend skills, THEME, README)** — claude, 7th_sense_frontend_skills, theme, readme [EXTRACTED 1.00]
- **Customer-scoped master data with role-based access** — claude_masters_customer_pattern, claude_role_based_access, claude_production_schedule, claude_licence_keys, claude_shifts_breaks [INFERRED 0.85]
- **Dark/light dual theme system** — theme_design_tokens, theme_light_theme_second_build, theme_theme_switching, 7thsense_ui_review [INFERRED 0.85]

## Communities (139 total, 3 thin omitted)

### Community 0 - "react"
Cohesion: 0.14
Nodes (27): prop-types, react, IconAction(), StatusBadge(), ICONS, ACTION_ICONS, OrgUserContext, useOrgUser() (+19 more)

### Community 1 - "pages.jsx"
Cohesion: 0.05
Nodes (53): react-router-dom, ACCOUNT_CENTER_PATHS, CUSTOMER_ROLE_ID, MANAGERS, ROLES, SUPERADMIN_ONLY, TOAST_DEFAULTS, ORG_LEVEL (+45 more)

### Community 2 - "BarLineChart.jsx"
Cohesion: 0.16
Nodes (30): recharts, axisPropTypes, renderXAxis(), renderYAxis(), seriesShape, ACTIVE_DOT, ANIMATION_MS, AREA_OPACITY (+22 more)

### Community 3 - "liveSocket.js"
Cohesion: 0.15
Nodes (25): Click Log out, logout(), applyAnswer(), applyStatus(), applyValues(), checkSession(), connectionListeners, disconnectLive() (+17 more)

### Community 4 - "Productivity.jsx"
Cohesion: 0.08
Nodes (42): ModeTimelineCard(), readoutClock, readoutTime, chartMessage(), dayLabel, pickedMachineIds(), Productivity(), programIn() (+34 more)

### Community 5 - "AddMachine.jsx"
Cohesion: 0.13
Nodes (29): AddMachine(), byName(), Field(), loadAccuracies(), loadBrands(), loadControllers(), loadCustomers(), loadModels() (+21 more)

### Community 6 - "react-hook-form"
Cohesion: 0.11
Nodes (29): API calls on this page, Decisions, Delete licence key, Generate licence keys, Licence keys, Save licence key (add / edit form), Save licence keys (add / edit form), Shared components used (+21 more)

### Community 7 - "AxisValuesCard.jsx"
Cohesion: 0.17
Nodes (21): Axis Values (X, Y, Z), AXIS_DECIMALS, AXIS_MAX_RAW_VALUES, AXIS_MIN_ZOOM_MS, AXIS_RANGES, AXIS_REFRESH_MAX_MINUTES, AXIS_REFRESH_MS, AXIS_SETS (+13 more)

### Community 8 - "customerName"
Cohesion: 0.52
Nodes (6): customerMobile(), customerName(), CustomerList(), matchesSearch(), CustomerRow(), loginAsUrl()

### Community 9 - "Project Docs & Conventions"
Cohesion: 0.11
Nodes (22): Frontend Engineering Agent Configuration, API Integration via Axios apiClient, 7thSense UI/UX & Navigation Review (frozen sim data), AI Insights & Copilot (frozen insights), OEE (Availability / Performance / Quality), Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup), CLAUDE.md Project Instructions, API Response Envelope {statusCode, success, message, data} (+14 more)

### Community 10 - "machineLocation.js"
Cohesion: 0.19
Nodes (17): ADR-0028, hasLocationPicks(), ADR-0025, LINE_LEVEL, locationFilterOptions(), locationPickChips(), matchesLocationFilter(), pickLocationFilter() (+9 more)

### Community 11 - "ProtectedRoute"
Cohesion: 0.06
Nodes (34): 0002. React Router with one route table and role guards, Alternatives considered, Consequences, Context, Decision, Coming soon (unbuilt sidebar links), Decisions, On page load (+26 more)

### Community 12 - "AddPart.jsx"
Cohesion: 0.05
Nodes (63): API calls on this page, Brands, Decisions, Delete brand, On page load, Save brand (add / edit form), Shared components used, State & storage (+55 more)

### Community 13 - "reportSettings.js"
Cohesion: 0.07
Nodes (64): Export CSV, useLoad(), scoreTone(), unfinishedRate(), OEE_DOMAIN, PRODUCTIVITY_DATE_MIN, DowntimeReport(), DowntimeReportBody() (+56 more)

### Community 14 - "theme.js"
Cohesion: 0.17
Nodes (20): Change theme, Change theme, Change theme, Change theme, @/assets/scss/theme-light.scss?inline, DEFAULT_THEME, useTheme(), saveMyTheme() (+12 more)

### Community 15 - "AddProductionSchedule.jsx"
Cohesion: 0.12
Nodes (28): Save production schedule (add / edit form), FieldLabel(), InfoTooltip(), AddProductionSchedule(), byLabel(), EMPTY_LISTS, ITEM_SELECTS, userLabel() (+20 more)

### Community 16 - "useOrgUser"
Cohesion: 0.22
Nodes (15): OrgCustomerField(), countrySchema, INITIAL_VALUES, toCountryPayloads(), CountryFormModal(), NOUN, sameName(), OrgLevelFormModal() (+7 more)

### Community 17 - "Runtime Dependencies"
Cohesion: 0.12
Nodes (17): dependencies, axios, bootstrap, bootstrap-icons, country-region-data, @fontsource-variable/roboto, @hookform/resolvers, libphonenumber-js (+9 more)

### Community 18 - "intelligenceSettings.js"
Cohesion: 0.09
Nodes (42): Decision, Findings, On page load, What the screen shows, addModeSeconds(), ALARM_LIMIT, alarmRows(), analyse() (+34 more)

### Community 19 - "StateFormModal.jsx"
Cohesion: 0.23
Nodes (14): MultiSelectPicker(), summary(), toGroups(), fromStateKey(), INITIAL_VALUES, keepStatesOf(), stateSchema, toStateKey() (+6 more)

### Community 20 - "0001. Single-page app with React 19 and Vite"
Cohesion: 0.33
Nodes (5): 0001. Single-page app with React 19 and Vite, Alternatives considered, Consequences, Context, Decision

### Community 21 - "UserSessions.jsx"
Cohesion: 0.20
Nodes (16): formatSessionTime(), ADR-0014, MySessions(), matchesSearch(), SessionTable(), ADR-0014, UserSessions(), MySessions (+8 more)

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
Nodes (18): ADR-0013, On page load, buildChecks(), buildVerdict(), DIAGNOSTICS_REFRESH_MS, socketCheck(), trackChanges(), dateTime (+10 more)

### Community 27 - "TimePicker.jsx"
Cohesion: 0.14
Nodes (18): centerOption(), HOURS, MINUTES, TimeColumn(), TimePanel(), TimePicker(), EXCEPTIONS, FILTERS (+10 more)

### Community 28 - "IntelligencePanels.jsx"
Cohesion: 0.09
Nodes (49): Rules & edge cases, modeTypeOf(), machineMonitorPath(), MONITORING_MACHINE_TABS, MONITORING_PATHS, MONITORING_SEARCH_PARAM, monitoringSearchPath(), HourlyCard() (+41 more)

### Community 29 - "package.json"
Cohesion: 0.08
Nodes (24): name, private, type, version, axios, bootstrap, bootstrap-icons, eslint (+16 more)

### Community 30 - "customerForm.js"
Cohesion: 0.16
Nodes (22): COUNTRIES, DEFAULT_COUNTRY, DEFAULT_TIME_ZONE, ENABLED_COUNTRIES, getCountryName(), getStateCode(), getStateName(), INDIA (+14 more)

### Community 31 - "0010. Organization levels on one tabbed page, a route per tab"
Cohesion: 0.40
Nodes (5): 0010. Organization levels on one tabbed page, a route per tab, Alternatives considered, Consequences, Context, Decision

### Community 32 - "Login Logo Asset"
Cohesion: 0.67
Nodes (3): 7th Sense Brand Orange (#f79420 / #f7941d), 7th Sense Login Logo (SVG), Stylized Orange '7' Line Mark (#f79420)

### Community 33 - "MachinePlcVariables"
Cohesion: 0.08
Nodes (38): API calls on this page, Change a node ID, Decisions, Live value, Machine PLC node IDs, On page load, Reset to default, Rules & edge cases (+30 more)

### Community 34 - "UserGuide.jsx"
Cohesion: 0.17
Nodes (19): NAV_SECTIONS, navLinks(), NUMBERED_STEPS, OpenLink(), SectionCard(), SECTIONS, SetupStep(), textOf() (+11 more)

### Community 35 - "MachineHeatmap.jsx"
Cohesion: 0.42
Nodes (8): levelsOfFilters(), dayLabel(), weekdayLabel(), cellTitle(), MachineHeatmap(), METRICS, scoreClass(), scoreText()

### Community 36 - "0023. One list, row and form for the name-under-a-parent organization levels"
Cohesion: 0.40
Nodes (4): 0023. One list, row and form for the name-under-a-parent organization levels, Alternatives considered, Consequences, Context

### Community 37 - "dateTime.js"
Cohesion: 0.10
Nodes (45): On page load / any filter change, ChartDateFilter(), clamp(), DateCalendar(), DatePicker(), dayLabel, keyToDay(), monthGrid() (+37 more)

### Community 38 - "All machines"
Cohesion: 0.20
Nodes (10): All machines, API calls on this page, Decisions, Delete machine, Edit machine, Filter by location, On page load, Shared components used (+2 more)

### Community 39 - "healthSensors.js"
Cohesion: 0.07
Nodes (57): niceTicks(), STEP_MULTIPLES, clamp(), Speedometer(), buildDay(), dailyRows(), dayLabel, dayLoad() (+49 more)

### Community 40 - "userShopService.js"
Cohesion: 0.20
Nodes (11): API calls on this page, Decisions, Delete user shop, Save user shop (add / edit form), Shared components used, Shops, State & storage, UI states (+3 more)

### Community 41 - "BreakFormModal.jsx"
Cohesion: 0.19
Nodes (15): Save break (add / edit form), ALL_WEEKDAYS, BREAK_NAME_SUGGESTIONS, SHIFT_STATUS, SHIFT_TYPES, WEEKDAYS, breakSchema, INITIAL_VALUES (+7 more)

### Community 42 - "VirtualScreen.jsx"
Cohesion: 0.06
Nodes (49): What the screen shows, 7th Sense Logo (seven-logo.svg), 7th Sense Brand Identity, Brand Orange #f7941d, Stylized '7' Line Mark (nested strokes with dot accents), ADR-0009, ADR-0021, LIVE_CHANNELS (+41 more)

### Community 43 - "unwrapList"
Cohesion: 0.21
Nodes (19): On page load, On page load, On page load, On page load, On page load, On page load, On page load, unwrapList() (+11 more)

### Community 44 - "ReasonFormModal.jsx"
Cohesion: 0.30
Nodes (9): INITIAL_VALUES, MAX_LENGTH, REASON_STATUS, reasonSchema, toFormValues(), toReasonPayload(), ReasonFormModal(), FIELD_HELP (+1 more)

### Community 45 - "AddCustomer.jsx"
Cohesion: 0.11
Nodes (31): Save user (add / edit form), ALL_MACHINE_ROLES, ROLE_LABELS, THEMES, USER_STATUS, ACCOUNT_KIND, ACCOUNT_PAGES, isAccountOfKind() (+23 more)

### Community 46 - "reasonPages.js"
Cohesion: 0.16
Nodes (19): API calls on this page, Decisions, Delete downtime reason, Delete idle reason, Downtime / idle reasons, On page load, Save downtime reason (add / edit form), Save idle reason (add / edit form) (+11 more)

### Community 47 - "OperationsCenter.jsx"
Cohesion: 0.11
Nodes (52): Decision, Decision, On page load, Shared components used, ChartCard(), MONITOR_REFRESH_MS, customerOptionLabel(), dayTitle (+44 more)

### Community 48 - "operationsSettings.js"
Cohesion: 0.13
Nodes (26): FLEET_MODES, hasLocation(), ACTION_LIMIT, biggestLoss(), fleetActions(), fleetMode(), KNOWN_MODES, lowOeeActions() (+18 more)

### Community 49 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.24
Nodes (12): Check machine (is the machine on?), CHECK_LABELS, CHECK_STATUS, ADR-0034, MACHINE_STATE, machineStateLook(), NETWORK_ROWS, networkRowLabel() (+4 more)

### Community 50 - "LoginBackdropParts.jsx"
Cohesion: 0.12
Nodes (31): BOTTOM_DRIVER, DATABASE, GEARS, LoginBackdrop(), MACHINES, PIPES, TOP_DRIVER, TOP_MIDDLE (+23 more)

### Community 51 - "AuthProvider.jsx"
Cohesion: 0.13
Nodes (20): ADR-0027, 0027. Session message codes worded on the client, and a conflict modal at login, Alternatives considered, Consequences, Context, Decision, Session ended, customerLabel() (+12 more)

### Community 52 - "MainLayout"
Cohesion: 0.10
Nodes (26): About, Decisions, State & storage, UI states, API calls on this page, Change the period or the customer, Decisions, Plant Intelligence (+18 more)

### Community 53 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.17
Nodes (15): PLC variables, dayClock, DiagnosticsPlcVariables(), Fact(), ADR-0034, NO_VALUES, plcReason(), plcState() (+7 more)

### Community 54 - "SortableHead"
Cohesion: 0.10
Nodes (77): Decision, Shared components used, UI states, UI states, UI states, ConfirmModal(), Loader(), ARIA_SORT (+69 more)

### Community 55 - "ClienteleFormModal.jsx"
Cohesion: 0.20
Nodes (19): Save clientele (add / edit form), getCountryCode(), getDialCode(), getStates(), isEnabledCountry(), CLIENTELE_STATUS, clienteleSchema, INITIAL_VALUES (+11 more)

### Community 56 - "Holidays / week off"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete holiday, Holidays / week off, Shared components used, State & storage, UI states

### Community 57 - "modeReasonForm.js"
Cohesion: 0.14
Nodes (24): Add a downtime or idle reason, clockFormat, dateValue(), dayFormat, firstFreeSpan(), floorMinute(), formatClock(), formatDay() (+16 more)

### Community 58 - "ModelFormModal.jsx"
Cohesion: 0.26
Nodes (12): Save model (add / edit form), ControllerOptions(), groupByBrand(), INITIAL_VALUES, modelSchema, NAME_MAX_LENGTH, toFormValues(), toModelPayload() (+4 more)

### Community 59 - "toast"
Cohesion: 0.17
Nodes (19): On page load, Save branch (add / edit form), BRANCH_STATUS, AddBranch(), labelClass(), branchSchema, INITIAL_VALUES, optional() (+11 more)

### Community 60 - "DiagnosticsPlcVariables.jsx"
Cohesion: 0.22
Nodes (11): Shared components used, NoResults(), formatValue(), LIVE_INTERVALS, VARIABLE_FILTERS, variableState(), clock, dayClock (+3 more)

### Community 61 - "MachineLocationFields.jsx"
Cohesion: 0.33
Nodes (10): Decision, Pick the location (Location card), FIELD_HELP, clearLocationLevel(), dropHiddenLowerLevels(), hiddenLowerLevel(), MachineLocationFields(), placeholderText() (+2 more)

### Community 62 - "react-bootstrap"
Cohesion: 0.09
Nodes (41): Decision, Decision, State & storage, State & storage, react-bootstrap, ACCOUNT_CENTER_TABS, MACHINE_STATUS, AuthContext (+33 more)

### Community 63 - "My sessions"
Cohesion: 0.12
Nodes (15): API calls on this page, Decisions, Log out all other sessions, Log out one session, My sessions, On page load, Shared components used, State & storage (+7 more)

### Community 64 - "0014. Business Setup renamed Account Center; old Account Center item removed"
Cohesion: 0.40
Nodes (5): 0014. Business Setup renamed Account Center; old Account Center item removed, Alternatives considered, Consequences, Context, Decision

### Community 65 - "useMachineLive"
Cohesion: 0.21
Nodes (16): 0021. Virtual Screen: live values over Socket.IO, REST for derived data, Alternatives considered, Consequences, Context, Decision, useMachineLive(), notifyUnauthorized(), getLiveConnectError() (+8 more)

### Community 66 - "0008. Folder structure by page and by concern"
Cohesion: 0.33
Nodes (5): 0008. Folder structure by page and by concern, Alternatives considered, Consequences, Context, Decision

### Community 67 - "Page flows"
Cohesion: 0.14
Nodes (14): Dashboard, Masters, Masters › Downtime, Masters › Organization, Masters › Shift, Masters › Users, Operations, Operations › Monitoring (+6 more)

### Community 68 - "HolidayFormModal.jsx"
Cohesion: 0.22
Nodes (13): Save holiday (add / edit form), StatusToggle(), HOLIDAY_TYPES, holidaySchema, INITIAL_VALUES, MAX_LENGTH, toFormValues(), toHolidayPayload() (+5 more)

### Community 69 - "0006. React-Bootstrap with SCSS design tokens"
Cohesion: 0.33
Nodes (5): 0006. React-Bootstrap with SCSS design tokens, Alternatives considered, Consequences, Context, Decision

### Community 70 - "userCellService.js"
Cohesion: 0.20
Nodes (11): API calls on this page, Cells, Decisions, Delete user cell, Save user cell (add / edit form), Shared components used, State & storage, UI states (+3 more)

### Community 71 - "ControllerFormModal.jsx"
Cohesion: 0.29
Nodes (10): Save controller (add / edit form), controllerSchema, INITIAL_VALUES, MAX_LENGTH, toControllerPayload(), toFormValues(), ControllerFormModal(), FIELD_HELP (+2 more)

### Community 72 - "Countries"
Cohesion: 0.22
Nodes (9): API calls on this page, Countries, Decisions, Delete user country, On page load, Save user country (add / edit form), Shared components used, State & storage (+1 more)

### Community 73 - "unwrap"
Cohesion: 0.13
Nodes (30): On page load, Save machine (add / edit form), On page load, useLocationSetup(), sharedGet(), unwrap(), getSession(), login() (+22 more)

### Community 74 - "MachineAccuracyEditor.jsx"
Cohesion: 0.38
Nodes (9): MachineAccuracyEditor(), ACCURACY_MAX_LENGTH, accuracySchema, INITIAL_VALUES, toAccuracyName(), toFormValues(), usageLabel(), createMachineAccuracy() (+1 more)

### Community 75 - "App.jsx"
Cohesion: 0.26
Nodes (8): App(), Toaster(), ToastItem(), OrgUserProvider(), ADR-0018, takeLoginAsFromUrl(), getToasts(), subscribeToasts()

### Community 76 - "formatClock12"
Cohesion: 0.50
Nodes (8): Clock(), minutesBetween(), ShiftCard(), toMinutes(), typeLabel(), formatClock12(), formatHoursMinutes(), parseTime()

### Community 77 - "0003. Server state via service modules and useLoad, Context only for the session"
Cohesion: 0.40
Nodes (4): 0003. Server state via service modules and useLoad, Context only for the session, Alternatives considered, Consequences, Context

### Community 78 - "Branches"
Cohesion: 0.25
Nodes (8): API calls on this page, Branches, Decisions, Delete branch, On page load, Save branch (add / edit form), Shared components used, UI states

### Community 79 - "ShiftFormModal.jsx"
Cohesion: 0.23
Nodes (16): Save shift (add / edit form), clock(), EMPTY_BREAK_ROW, INITIAL_VALUES, MAX_BREAKS, MAX_LENGTH, offset(), shiftSchema() (+8 more)

### Community 80 - "Breaks"
Cohesion: 0.29
Nodes (7): API calls on this page, Breaks, Decisions, Delete break, Shared components used, State & storage, UI states

### Community 81 - "0022. Ponytail plugin for Claude Code, under this repo's rules"
Cohesion: 0.33
Nodes (5): 0022. Ponytail plugin for Claude Code, under this repo's rules, Alternatives considered, Consequences, Context, Decision

### Community 82 - "LiveClock.jsx"
Cohesion: 0.27
Nodes (9): LiveClock(), CLOCK_TICK_MS, LoginClock(), formatClockTime(), formatLongDate(), formatOrdinalDate(), formatTime12(), formatWeekday() (+1 more)

### Community 83 - "OperatorTaskSetup.jsx"
Cohesion: 0.38
Nodes (9): machineTypeDetail(), machineTypeLabel(), OperatorTaskRow(), ADR-0015, matchesSearch(), OperatorTaskSetup(), OperatorTaskSetup, deleteOperatorTask() (+1 more)

### Community 84 - "Login.jsx"
Cohesion: 0.25
Nodes (12): BrandLogo(), LOGO_MARKUP, displayName(), Topbar(), env, LANGUAGES, THEME, Login() (+4 more)

### Community 85 - "machines.js"
Cohesion: 0.13
Nodes (17): Decision, clockMinutes, clockWithSeconds, ModeGanttChart(), TICK_STEPS, ticksFor(), CONTROLLER_VERSION_TYPES, MACHINE_HEALTH_ALL (+9 more)

### Community 86 - "SidebarProvider.jsx"
Cohesion: 0.33
Nodes (5): BREAKPOINTS, STORAGE_KEYS, SidebarContext, SidebarProvider(), useMediaQuery()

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

### Community 92 - "catalogService.js"
Cohesion: 0.39
Nodes (7): On page load, On page load, On page load, getBrands(), getControllers(), getModels(), getMachineById()

### Community 93 - "Customers / Users list"
Cohesion: 0.20
Nodes (10): API calls on this page, Customers / Users list, Decisions, Delete user, Save user (add / edit form), Shared components used, State & storage, UI states (+2 more)

### Community 94 - "Production schedules"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete production schedule, On page load, Production schedules, Shared components used, State & storage, UI states

### Community 95 - "Machine accuracy"
Cohesion: 0.22
Nodes (9): API calls on this page, Decisions, Delete machine accuracy, Machine accuracy, On page load, Save machine accuracy (add / edit form), Shared components used, State & storage (+1 more)

### Community 96 - "Operations Center"
Cohesion: 0.20
Nodes (10): Action queue rules, API calls on this page, Change the date or the customer, Decisions, Operations Center, Rules & edge cases, Shared components used, State & storage (+2 more)

### Community 97 - "Machine health"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Live updates, Machine health, Shared components used, State & storage, UI states, Zoom the axis charts

### Community 98 - "orgLevels.js"
Cohesion: 0.08
Nodes (28): API calls on this page, Cities, Decisions, Delete user city, Save user city (add / edit form), Shared components used, State & storage, UI states (+20 more)

### Community 99 - "0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page"
Cohesion: 0.40
Nodes (5): 0011. Business Setup: Customer, Licence Key, Clientele and Machine Catalog on one tabbed page, Alternatives considered, Consequences, Context, Decision

### Community 101 - "Machine diagnostics"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Machine diagnostics, State & storage, The checks, UI states, Watch variables live

### Community 102 - "Tool List and Tool Life (machine tabs)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, On page load, Rules & edge cases, Shared components used, State & storage, Tool List and Tool Life (machine tabs), UI states

### Community 103 - "0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before"
Cohesion: 0.40
Nodes (4): 0026. Plant Intelligence becomes the owner's dashboard: executive summary against the period before, Alternatives considered, Consequences, Context

### Community 104 - "User guide"
Cohesion: 0.25
Nodes (8): Decisions, On page load, Rules & edge cases, Sections, Shared components used, State & storage, UI states, User guide

### Community 105 - "getUsers"
Cohesion: 0.19
Nodes (15): On page load, Choose the user's machines (Access card), On page load, On page load, On page load, On page load, On page load, On page load (+7 more)

### Community 106 - "operatorScheduleSettings.js"
Cohesion: 0.49
Nodes (8): OperatorJobRow(), dateLabel(), EMPTY_FILTERS, filterOptions(), machineLabel(), matchesSearch(), partLabel(), periodLabel()

### Community 107 - "DonutChart.jsx"
Cohesion: 0.29
Nodes (5): LEGEND_BOTTOM_PROPS, LEGEND_PROPS, MUTED_OPACITY, DonutCentre(), RADIUS

### Community 108 - "0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day"
Cohesion: 0.40
Nodes (4): 0025. Plant Intelligence: a period and per-machine dashboard, from one existing API per day, Alternatives considered, Consequences, Context

### Community 109 - "validators.js"
Cohesion: 0.32
Nodes (7): fileRule(), isBlank(), matches(), PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PATTERNS, required()

### Community 110 - "Monitoring (machine list)"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Monitoring (machine list), Open productivity / health, Rules & edge cases, Shared components used, State & storage, UI states

### Community 111 - "App shell (session, logout, theme)"
Cohesion: 0.29
Nodes (7): API calls on this page, App shell (session, logout, theme), Decisions, On page load, Shared components used, State & storage, UI states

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
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete user supervisor, Shared components used, State & storage, Supervisors, UI states

### Community 117 - "Shifts"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Delete shift, Shared components used, Shifts, State & storage, UI states

### Community 118 - "scripts"
Cohesion: 0.33
Nodes (6): scripts, build, build:theme, dev, lint, preview

### Community 119 - "0004. Axios client with the HttpOnly session cookie"
Cohesion: 0.33
Nodes (5): 0004. Axios client with the HttpOnly session cookie, Alternatives considered, Consequences, Context, Decision

### Community 120 - "Shared components used"
Cohesion: 0.20
Nodes (23): Shared components used, API calls on this page, Decisions, Downtime Report, OEE Report, Production Report, Reports (OEE, Downtime, Production), Rules & edge cases (+15 more)

### Community 121 - "Add / edit branch"
Cohesion: 0.33
Nodes (6): Add / edit branch, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 122 - "Home (Dashboard)"
Cohesion: 0.29
Nodes (7): API calls on this page, Decisions, Home (Dashboard), On page load, Pick another day or customer, State & storage, UI states

### Community 123 - "Add / edit customer or user"
Cohesion: 0.33
Nodes (6): Add / edit customer or user, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 125 - "States"
Cohesion: 0.25
Nodes (8): API calls on this page, Decisions, Delete user state, Save user state (add / edit form), Shared components used, State & storage, States, UI states

### Community 126 - "Add / edit production schedule"
Cohesion: 0.33
Nodes (6): Add / edit production schedule, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 127 - "Client documentation"
Cohesion: 0.50
Nodes (4): Client documentation, How to use Postman, How to view the API docs in Chrome (Swagger UI), How to view the page flow docs

### Community 128 - "productivity.md"
Cohesion: 0.09
Nodes (23): 0012. Monitoring: Productivity and Machine Health on one tabbed page, Alternatives considered, Consequences, Context, Decision, 0013. Monitoring starts with a machine list; All Machines is set-up only, Alternatives considered, Consequences (+15 more)

### Community 129 - "Controllers"
Cohesion: 0.29
Nodes (7): API calls on this page, Controllers, Decisions, Delete controller, Shared components used, State & storage, UI states

### Community 130 - "countryLibrary.js"
Cohesion: 0.40
Nodes (5): country-region-data, ALL_COUNTRIES, byName, findLibraryCountry(), getLibraryStateNames()

### Community 131 - "withQuery"
Cohesion: 0.08
Nodes (34): Decision, On page load, On page load, On page load, API calls on this page, Decisions, Delete user line, Lines (+26 more)

### Community 132 - "Add / edit machine"
Cohesion: 0.33
Nodes (6): Add / edit machine, API calls on this page, Decisions, Shared components used, State & storage, UI states

### Community 133 - "0007. Recharts for charts, plain SVG for the Gantt"
Cohesion: 0.40
Nodes (4): 0007. Recharts for charts, plain SVG for the Gantt, Alternatives considered, Consequences, Context

### Community 134 - "loginAs.js"
Cohesion: 0.10
Nodes (21): 0017. Log in as customer in a new tab, on the tab's own API path, Alternatives considered, Consequences, Context, Decision, 0018. Log in as customer opens the dashboard directly (no /login-as page), Alternatives considered, Consequences (+13 more)

### Community 135 - "0015. Clientele is a Masters page, not an Account Center tab"
Cohesion: 0.50
Nodes (4): 0015. Clientele is a Masters page, not an Account Center tab, Alternatives considered, Consequences, Context

### Community 136 - "0028. Machine location fields and list filters come from the customer's filters"
Cohesion: 0.50
Nodes (4): 0028. Machine location fields and list filters come from the customer's filters, Alternatives considered, Consequences, Context

### Community 138 - "zod"
Cohesion: 0.50
Nodes (3): zod, INITIAL_VALUES, loginSchema

## Ambiguous Edges - Review These
- `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` → `Production Schedule (Single/Multiple Day jobs)`  [AMBIGUOUS]
  CLAUDE.md · relation: conceptually_related_to

## Knowledge Gaps
- **44 isolated node(s):** `bootstrap`, `@types/react`, `@types/react-dom`, `eslint`, `sass` (+39 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 611 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `react` to `pages.jsx`, `BarLineChart.jsx`, `Productivity.jsx`, `AddMachine.jsx`, `react-hook-form`, `AxisValuesCard.jsx`, `machineLocation.js`, `ProtectedRoute`, `AddPart.jsx`, `reportSettings.js`, `theme.js`, `AddProductionSchedule.jsx`, `useOrgUser`, `StateFormModal.jsx`, `UserSessions.jsx`, `OperatorTaskEditor.jsx`, `MachineDiagnostics.jsx`, `TimePicker.jsx`, `IntelligencePanels.jsx`, `package.json`, `customerForm.js`, `UserGuide.jsx`, `MachineHeatmap.jsx`, `dateTime.js`, `healthSensors.js`, `BreakFormModal.jsx`, `VirtualScreen.jsx`, `ReasonFormModal.jsx`, `AddCustomer.jsx`, `OperationsCenter.jsx`, `operationsSettings.js`, `LoginBackdropParts.jsx`, `AuthProvider.jsx`, `MainLayout`, `DiagnosticsPlcVariables.jsx`, `SortableHead`, `ClienteleFormModal.jsx`, `ModelFormModal.jsx`, `toast`, `DiagnosticsPlcVariables.jsx`, `react-bootstrap`, `useMachineLive`, `HolidayFormModal.jsx`, `ControllerFormModal.jsx`, `MachineAccuracyEditor.jsx`, `App.jsx`, `formatClock12`, `ShiftFormModal.jsx`, `LiveClock.jsx`, `OperatorTaskSetup.jsx`, `Login.jsx`, `machines.js`, `SidebarProvider.jsx`, `operatorScheduleSettings.js`, `DonutChart.jsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Loader()` (e.g. with `Shared components used` and `UI states`) actually correct?**
  _`Loader()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `bootstrap`, `@types/react`, `@types/react-dom` to the rest of the system?**
  _44 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.13976240391334732 - nodes in this community are weakly interconnected._
- **Why does `ProtectedRoute()` connect `ProtectedRoute` to `Controllers`, `pages.jsx`, `withQuery`, `Add / edit machine`, `loginAs.js`, `react-hook-form`, `AddPart.jsx`, `MachinePlcVariables`, `All machines`, `userShopService.js`, `reasonPages.js`, `MainLayout`, `SortableHead`, `Holidays / week off`, `react-bootstrap`, `My sessions`, `userCellService.js`, `Countries`, `Branches`, `Breaks`, `Parts`, `Customers / Users list`, `Production schedules`, `Machine accuracy`, `Operations Center`, `Machine health`, `orgLevels.js`, `Machine diagnostics`, `Tool List and Tool Life (machine tabs)`, `User guide`, `Monitoring (machine list)`, `App shell (session, logout, theme)`, `Machine models`, `Operator wise production schedule`, `Clientele`, `Operator tasks`, `Supervisors`, `Shifts`, `Shared components used`, `Add / edit branch`, `Home (Dashboard)`, `Add / edit customer or user`, `States`, `Add / edit production schedule`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `pages.jsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0504828797190518 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Review Screens (Overview, Cockpit, Live Screen, Tools & Health, Reliability & Energy, Quality, AI Insights, Customer Care, Setup)` and `Production Schedule (Single/Multiple Day jobs)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._