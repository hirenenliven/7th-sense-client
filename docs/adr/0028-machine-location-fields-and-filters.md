# 0028. Machine location fields and list filters come from the customer's filters

- **Date:** 2026-11-23
- **Status:** Proposed

## Context

The customer form lets the superadmin tick the organization levels a customer uses (Country, State, City, Branch, Location, Shop, Line, Cell, Supervisor; `filters`). No screen used them. The machine form had one "Machine Line No." select, and the machine lists, Shop floor and Plant Intelligence grouped and filtered by line only.

The server now saves a machine at the lowest level picked and returns its whole path plus its customer's filters (server ADR 0025).

## Decision

- **One module for the organization tree:** `utils/organizationTree.js` holds the nine levels (API key, filter name, machine id / name fields), `loadOrganization`, the row paths and the dependent-select rules (`levelOptions`, `pickLevel`: picking a level fills the levels above, hidden ones included, and clears those below). The user Access card's machine filter (`pages/Customers/machineFilter.js`) uses it for its seven levels; `machineMatches` now reads the machine's own path, as the server's access rule does.
- **Machine form:** a Location card (`MachineLocationFields.jsx`) shows one select per customer filter level, in hierarchy order, every one optional; a customer without filters keeps the optional Line select. The form value is the whole path, so a hidden level filled by a pick is sent; clearing a level also drops the hidden levels its pick filled in (`clearLocationLevel`), so a machine is never saved at a level the customer does not use. A place saved before the customer's filters changed is kept, with a note and a Clear button (`dropHiddenLowerLevels`: up to the lowest shown level picked). Changing the customer clears it. Levels come from `GET /machines/location-filters`, rows from the organization endpoints.
- **Lists:** `MachineLocationFilter.jsx`: a **Location** toggle in the toolbar (orange count of the levels picked) opens an inset panel of labelled selects, one per level of the customer's filters, options taken from the machines in the list with their machine counts (so only values that have machines), the result count and Clear all; closed, the picks show as removable chips. Clearing a level drops the hidden levels its pick filled in. It shows only when the list is one company's (customer / admin / members always, the superadmin after picking a customer), because every customer has its own levels. Used by All Machines and Monitoring (`MachineBrowser`) and the Plant Intelligence heatmap.
- **Labels:** `locationLabel(machine)` ("India › Gujarat › Sanand plant", the customer's levels now; the line without filters; the saved level's name when none of those apply) replaces the line wherever a machine was labelled or grouped by line: machine table / cards, Monitoring rows, the user form's machine picker groups, Shop floor groups, Plant Intelligence heatmap and "Locations compared", and the readiness alert (machines without a location).

## Alternatives considered

- **Load the organization for the list filters:** more requests, and options with no machines; the machines already carry their path.
- **Filter by one combined label select:** cannot filter country-wise while machines sit at different locations. Kept only as the heatmap's fallback when several companies are in view.
- **Show every level everywhere:** ignores the customer's choice and makes long, empty forms.

## Consequences

- A new organization level would need one row in `ORGANIZATION_LEVELS` (and the server's level list).
- With several customers in view (superadmin, no customer picked) there is no per-level location filter.
- `loadOrganization` also loads cells and supervisors (two more small requests on the user form and detail).
