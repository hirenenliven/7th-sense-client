import { useMemo, useState } from 'react'
import { CUSTOMER_ROLE_ID, SUPERADMIN_ONLY } from '@/constants/app'
import { MACHINE_STATUS } from '@/constants/machines'
import useAuth from '@/hooks/useAuth'
import useLoad from '@/hooks/useLoad'
import useOrgUser from '@/hooks/useOrgUser'
import { customerName } from '@/pages/Customers/customerFormat'
import { shiftOption } from '@/pages/Productivity/productivitySettings'
import { getMachines } from '@/services/machineService'
import { getShifts } from '@/services/shiftService'
import { todayIso } from '@/utils/dateTime'
import { ALL_PROGRAMS, SCHEDULE_WITHOUT, defaultReportRange } from './reportSettings'

const customerOptionLabel = (user) => (customerName(user) === '—' ? user.username : customerName(user))

// Picks that are still options (a pick is dropped when the customer changes)
const stillOffered = (picked, options) => picked.filter((id) => options.some((option) => option.value === id))

// Filters of a Reports page and their options. The superadmin picks a customer (empty = every
// customer); the machines are the active ones of that scope (none picked = all of them); shifts are
// offered once the customer is known (the superadmin's pick, everyone else's own company). The range
// starts on the last REPORT_DEFAULT_DAYS days; programs come from the report's response.
export default function useReportFilters() {
  const { hasRole } = useAuth()
  const isSuperadmin = hasRole(SUPERADMIN_ONLY)
  const { users } = useOrgUser()
  const [customerId, setCustomerIdState] = useState('')
  const [machineIds, setMachineIds] = useState([])
  const [shiftIds, setShiftIds] = useState([])
  const [range, setRange] = useState(() => defaultReportRange(todayIso()))
  const [program, setProgram] = useState(ALL_PROGRAMS)
  const [schedule, setSchedule] = useState(SCHEDULE_WITHOUT)

  const customers = useMemo(
    () =>
      users
        .filter((user) => user.roleId === CUSTOMER_ROLE_ID)
        .sort((a, b) => customerOptionLabel(a).localeCompare(customerOptionLabel(b), undefined, { sensitivity: 'base' }))
        .map((user) => ({ value: String(user.id), label: customerOptionLabel(user) })),
    [users],
  )

  const machinesState = useLoad(() => getMachines(isSuperadmin ? customerId : undefined), `report-machines|${customerId}`)
  const machineOptions = useMemo(
    () =>
      (machinesState.data ?? [])
        .filter((machine) => machine.status === MACHINE_STATUS.ACTIVE)
        .sort((a, b) => (a.customerName ?? '').localeCompare(b.customerName ?? '') || a.name.localeCompare(b.name, undefined, { numeric: true }))
        .map((machine) => ({
          value: String(machine.id),
          label: machine.name,
          // Every customer's machines: grouped by customer
          ...(isSuperadmin && !customerId ? { group: machine.customerName || 'No customer' } : {}),
        })),
    [machinesState.data, isSuperadmin, customerId],
  )

  const shiftScopeKnown = !isSuperadmin || customerId !== ''
  const shiftsState = useLoad(
    () => getShifts(isSuperadmin ? customerId : undefined),
    shiftScopeKnown ? `report-shifts|${customerId}` : null,
  )
  const shiftOptions = useMemo(() => (shiftsState.data ?? []).map(shiftOption), [shiftsState.data])

  const pickedMachineIds = stillOffered(machineIds, machineOptions)
  const pickedShiftIds = stillOffered(shiftIds, shiftOptions)

  const setCustomerId = (value) => {
    setCustomerIdState(value)
    setMachineIds([])
    setShiftIds([])
    setProgram(ALL_PROGRAMS)
  }

  const reset = () => {
    setCustomerId('')
    setRange(defaultReportRange(todayIso()))
    setSchedule(SCHEDULE_WITHOUT)
  }

  const query = {
    userId: isSuperadmin ? customerId : '',
    machineIds: pickedMachineIds,
    from: range.from,
    to: range.to,
    shiftIds: pickedShiftIds,
    program,
    schedule,
  }

  const pickedCustomer = customers.find((customer) => customer.value === customerId)
  const scopeLabel = !isSuperadmin
    ? 'your machines'
    : pickedCustomer
      ? `${pickedCustomer.label}’s machines`
      : 'every customer’s machines'

  return {
    isSuperadmin,
    customers,
    customerId,
    setCustomerId,
    machineOptions,
    machinesLoading: machinesState.loading,
    machineIds: pickedMachineIds,
    setMachineIds,
    shiftScopeKnown,
    shiftOptions,
    shiftIds: pickedShiftIds,
    setShiftIds,
    range,
    setRange,
    program,
    setProgram,
    schedule,
    setSchedule,
    reset,
    query,
    queryKey: JSON.stringify(query),
    scopeLabel,
  }
}
