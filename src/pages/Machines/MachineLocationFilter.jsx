import { useId, useMemo } from 'react'
import { Button, Col, Form, Row } from 'react-bootstrap'
import PropTypes from 'prop-types'
import { formatCount } from '@/pages/Productivity/productivitySettings'
import { hasLocationPicks, locationFilterOptions, locationPickChips, pickLocationFilter } from './machineLocation'

const levelShape = PropTypes.shape({
  key: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  plural: PropTypes.string.isRequired,
  icon: PropTypes.string.isRequired,
})

const pickCount = (picks, levels) => levels.filter((level) => picks[level.key]).length

// Toolbar button that opens the location filter panel; the orange count says how many levels are picked
export function LocationFilterToggle({ levels, value, open, onToggle, controls }) {
  const count = pickCount(value, levels)
  return (
    <Button
      variant="ghost"
      className={`ts-filter-toggle${count ? ' is-active' : ''}`}
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controls}
    >
      <i className="bi bi-funnel me-2" aria-hidden="true" />
      Location
      {count > 0 && <span className="ts-filter-count ms-2">{count}</span>}
      <i className="bi bi-chevron-down ms-2 ts-filter-toggle-caret" aria-hidden="true" />
    </Button>
  )
}

LocationFilterToggle.propTypes = {
  levels: PropTypes.arrayOf(levelShape).isRequired,
  value: PropTypes.object.isRequired,
  open: PropTypes.bool.isRequired,
  onToggle: PropTypes.func.isRequired,
  controls: PropTypes.string,
}

// Location filter of a machine list (machineLocation.js, ADR 0028): one select per level of the
// customer's filters (`levels`), for one company's `machines` (every customer has its own levels).
// Open: an inset panel of labelled selects, each offering the values the machines have under the levels
// picked above with their machine count, the result count and Clear all. Closed with picks: the picks as
// removable chips. Picking a level fills the levels above it and clears those below. `value` = picks by
// level key, `onChange(next)`; `shown` / `total` = machines in the list after / before filtering.
function MachineLocationFilter({ id, machines, levels, value, onChange, open, shown, total }) {
  const fallbackId = useId()
  const panelId = id ?? fallbackId
  const options = useMemo(() => locationFilterOptions(machines, levels, value), [machines, levels, value])
  const chips = useMemo(() => locationPickChips(machines, levels, value), [machines, levels, value])
  const active = hasLocationPicks(value)

  if (!levels.length) return null
  const pick = (key, picked) => onChange(pickLocationFilter(value, machines, key, picked, levels))
  const clearAll = () => onChange({})

  if (!open) {
    if (!chips.length) return null
    return (
      <div className="ts-filter-applied" aria-label="Location filters applied">
        <span className="ts-filter-applied-label">Location</span>
        <ul className="ts-multi-chips">
          {chips.map(({ level, name }) => (
            <li key={level.key} className="ts-multi-chip" title={`${level.label}: ${name}`}>
              <i className={`bi ${level.icon} text-body-secondary`} aria-hidden="true" />
              <span className="text-truncate">
                <span className="text-body-secondary">{level.label}:</span> {name}
              </span>
              <button type="button" className="ts-multi-chip-remove" onClick={() => pick(level.key, '')} aria-label={`Remove ${level.label} ${name}`}>
                <i className="bi bi-x" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
        <Button variant="link" size="sm" onClick={clearAll}>
          Clear all
        </Button>
      </div>
    )
  }

  return (
    <section className="ts-filter-panel" id={panelId} aria-label="Filter by location">
      <div className="ts-filter-panel-head">
        <div>
          <div className="ts-filter-panel-title">
            <i className="bi bi-geo-alt text-primary" aria-hidden="true" />
            Filter by location
          </div>
          <div className="ts-filter-panel-note">The levels chosen on the customer. Each list shows what is left under the picks above it.</div>
        </div>
        {total != null && (
          <span className="ts-filter-panel-result">
            {active ? `${formatCount(shown)} of ${formatCount(total)} machines` : `${formatCount(total)} machines`}
          </span>
        )}
        <Button variant="link" size="sm" onClick={clearAll} disabled={!active}>
          Clear all
        </Button>
      </div>
      <Row className="g-3">
        {levels.map((level) => {
          const picked = value[level.key] ?? ''
          const levelOptions = options[level.key]
          return (
            <Form.Group key={level.key} as={Col} xs={12} sm={6} lg={4} xxl={3} className="ts-filter-field" controlId={`${panelId}-${level.key}`}>
              <Form.Label>
                <i className={`bi ${level.icon}`} aria-hidden="true" />
                {level.label}
              </Form.Label>
              <Form.Select className={picked ? 'is-active' : undefined} value={picked} onChange={(event) => pick(level.key, event.target.value)}>
                <option value="">{levelOptions.length ? `All ${level.plural}` : `No ${level.plural} here`}</option>
                {levelOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name} ({formatCount(option.count)})
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          )
        })}
      </Row>
    </section>
  )
}

MachineLocationFilter.propTypes = {
  id: PropTypes.string,
  machines: PropTypes.arrayOf(PropTypes.object).isRequired,
  levels: PropTypes.arrayOf(levelShape).isRequired,
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  shown: PropTypes.number,
  total: PropTypes.number,
}

export default MachineLocationFilter
