import { Button, Col, Form } from 'react-bootstrap'
import PropTypes from 'prop-types'
import FieldLabel from '@/components/common/FieldLabel'
import { levelOptions, pickLevel } from '@/utils/organizationTree'
import { clearLocationLevel, dropHiddenLowerLevels, hiddenLowerLevel } from './machineLocation'
import { FIELD_HELP } from './machineHelp'

// First option of a level's select: "None" to leave it out, or why there is nothing to pick
const placeholderText = ({ level, options, organization, error }) => {
  if (error) return `${level.label} unavailable`
  if (options.length) return `No ${level.label.toLowerCase()}`
  return organization[level.key]?.length ? `No ${level.plural} under the levels picked` : `No ${level.plural} for this customer`
}

// The machine's location on the Add / Edit Machine form: a dependent select per level the customer
// uses (`levels`, from its filters), every one optional, or, without filters, the optional Line select.
// `value` is the whole path (machineLocation.js EMPTY_LOCATION): picking a level fills the levels above
// it, hidden ones included, and clears those below (organizationTree.js pickLevel); clearing a level
// also drops the hidden levels its pick filled in (clearLocationLevel). A place saved below every level
// shown (the customer's filters changed since) is kept, with a note and a Clear button.
function MachineLocationFields({ levels, hasFilters, organization, paths, loading, error, needsCustomer, value, onChange, errors }) {
  // The levels are the customer's: say so until they are known instead of showing a select
  if (needsCustomer || loading) {
    return (
      <Col xs={12}>
        <p className="text-body-secondary mb-0">
          {needsCustomer ? 'Select a customer to see its location filters (the levels chosen on the customer).' : 'Loading the customer’s location filters…'}
        </p>
      </Col>
    )
  }

  const hidden = hiddenLowerLevel(value, levels)
  const hiddenName = hidden && (organization[hidden.key]?.find((row) => String(row.id) === value[hidden.key])?.name ?? `#${value[hidden.key]}`)
  const changeLevel = (key, id) => onChange(id ? pickLevel(value, paths, key, id) : clearLocationLevel(value, levels, key))

  return (
    <>
      {levels.map((level) => {
        const options = levelOptions(organization, paths, value, level.key)
        return (
          <Form.Group key={level.key} as={Col} md={6} lg={4} controlId={`location-${level.key}`}>
            <FieldLabel help={FIELD_HELP.location}>
              <i className={`bi ${level.icon} me-1 text-body-secondary`} aria-hidden="true" />
              {level.label}
            </FieldLabel>
            <Form.Select
              value={value[level.key] ?? ''}
              onChange={(event) => changeLevel(level.key, event.target.value)}
              disabled={Boolean(error)}
              isInvalid={Boolean(errors?.[level.key])}
            >
              <option value="">{placeholderText({ level, options, organization, error })}</option>
              {options.map((row) => (
                <option key={row.id} value={String(row.id)}>
                  {row.name}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors?.[level.key]?.message}</Form.Control.Feedback>
          </Form.Group>
        )
      })}
      {hasFilters && !error && (
        <Col xs={12}>
          <Form.Text>Every level is optional: pick only the ones that apply. Picking a lower level fills the levels above it.</Form.Text>
        </Col>
      )}
      {!hasFilters && !error && (
        <Col xs={12}>
          <Form.Text>
            This customer has no location filters, so only a line can be picked. Tick the levels (Country, State, Location…) on the customer
            (Account Center › Customer › Edit › Filters) to place its machines by them.
          </Form.Text>
        </Col>
      )}
      {hidden && (
        <Col xs={12}>
          <div className="ts-location-note">
            <i className="bi bi-info-circle text-primary" aria-hidden="true" />
            <span className="flex-grow-1">
              Also placed at {hidden.label.toLowerCase()} <b>{hiddenName}</b>, which is no longer one of this customer&apos;s filters. It is
              kept unless you clear it or change a level above.
            </span>
            <Button variant="ghost" size="sm" onClick={() => onChange(dropHiddenLowerLevels(value, levels))}>
              Clear
            </Button>
          </div>
        </Col>
      )}
    </>
  )
}

MachineLocationFields.propTypes = {
  levels: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      plural: PropTypes.string.isRequired,
      icon: PropTypes.string.isRequired,
    }),
  ).isRequired,
  hasFilters: PropTypes.bool.isRequired,
  organization: PropTypes.object.isRequired,
  paths: PropTypes.object.isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string.isRequired,
  needsCustomer: PropTypes.bool.isRequired,
  value: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
  errors: PropTypes.object,
}

export default MachineLocationFields
