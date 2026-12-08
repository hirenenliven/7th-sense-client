import { useId } from 'react'
import { Database, DataPipe, Gear, Machine, ModeDonutWidget, ModeTimelineWidget, OeeWidget, SpindleGaugeWidget } from './LoginBackdropParts'
import { meshGear } from './loginBackdropGeometry'

// The 7th Sense data flow behind the login form: CNC machines on the shop floor (left) stream their
// data into the database (bottom), which feeds the dashboards (right: OEE / parts per hour, mode
// time, spindle load, mode timeline). Meshing gear trains in two corners, a blueprint grid that
// fades out around the form. Purely decorative; colours come from .ts-login-* tokens, motion
// stops under prefers-reduced-motion.
const VIEW = { width: 1600, height: 900 }

// Gear trains: each follower is placed and phased from the gear that drives it
const TOP_DRIVER = { key: 'top-1', x: 1560, y: 60, teeth: 24, module: 12, phase: 0, spin: 'cw' }
const TOP_MIDDLE = meshGear(TOP_DRIVER, 'top-2', 12, 140)
const BOTTOM_DRIVER = { key: 'bottom-1', x: 40, y: 900, teeth: 20, module: 10, phase: 4, spin: 'ccw' }
const GEARS = [TOP_DRIVER, TOP_MIDDLE, meshGear(TOP_MIDDLE, 'top-3', 10, 200), BOTTOM_DRIVER, meshGear(BOTTOM_DRIVER, 'bottom-2', 12, -30)]

const MACHINES = [
  { key: 'cnc-1', x: 60, y: 210, label: 'CNC-01 · IN PRODUCTION', status: 'good', running: true },
  { key: 'cnc-2', x: 60, y: 490, label: 'CNC-02 · IDLE', status: 'amber', running: false },
]

const DATABASE = { x: 800, y: 722, label: 'MACHINE DATA' }

// Machine control panels → database, then database → each widget's left edge
const PIPES = [
  { key: 'in-1', inbound: true, points: [[320, 320], [470, 320], [470, 740], [722, 740]] },
  { key: 'in-2', inbound: true, points: [[320, 600], [420, 600], [420, 770], [722, 770]] },
  { key: 'out-1', points: [[878, 740], [1040, 740], [1040, 395], [1120, 395]] },
  { key: 'out-2', points: [[878, 770], [1070, 770], [1070, 553], [1120, 553]] },
  { key: 'out-3', points: [[878, 800], [1100, 800], [1100, 678], [1120, 678]] },
]

function LoginBackdrop() {
  const id = useId()
  const blurId = `${id}-blur`
  const minorId = `${id}-grid-minor`
  const majorId = `${id}-grid-major`
  const fadeId = `${id}-fade`
  const maskId = `${id}-mask`
  const vignetteId = `${id}-vignette`

  return (
    <svg className="ts-login-backdrop" viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="40" />
        </filter>
        <pattern id={minorId} width="40" height="40" patternUnits="userSpaceOnUse">
          <path className="ts-login-grid-minor" d="M 40 0 H 0 V 40" />
        </pattern>
        <pattern id={majorId} width="200" height="200" patternUnits="userSpaceOnUse">
          <path className="ts-login-grid-major" d="M 200 0 H 0 V 200" />
        </pattern>
        {/* Clear in the middle (behind the form), full strength towards the edges */}
        <radialGradient id={fadeId} cx="50%" cy="50%" r="60%">
          <stop offset="25%" className="ts-login-fade-hide" />
          <stop offset="100%" className="ts-login-fade-show" />
        </radialGradient>
        {/* Darkens the far corners a little, drawing the eye to the form */}
        <radialGradient id={vignetteId} cx="50%" cy="50%" r="75%">
          <stop offset="55%" className="ts-login-stop-vignette-clear" />
          <stop offset="100%" className="ts-login-stop-vignette" />
        </radialGradient>
        <mask id={maskId}>
          <rect width={VIEW.width} height={VIEW.height} fill={`url(#${fadeId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect width={VIEW.width} height={VIEW.height} fill={`url(#${minorId})`} />
        <rect width={VIEW.width} height={VIEW.height} fill={`url(#${majorId})`} />
      </g>

      <rect className="ts-login-glow" x="570" y="160" width="460" height="580" rx="190" filter={`url(#${blurId})`} />

      {GEARS.map(({ key, ...gear }) => (
        <Gear key={key} {...gear} />
      ))}

      {PIPES.map(({ key, ...pipe }) => (
        <DataPipe key={key} {...pipe} />
      ))}

      {MACHINES.map(({ key, ...machine }) => (
        <Machine key={key} {...machine} />
      ))}

      <Database {...DATABASE} />

      <OeeWidget x={1120} y={320} />
      <ModeDonutWidget x={1120} y={488} />
      <SpindleGaugeWidget x={1316} y={488} />
      <ModeTimelineWidget x={1120} y={636} />

      <rect width={VIEW.width} height={VIEW.height} fill={`url(#${vignetteId})`} />
    </svg>
  )
}

export default LoginBackdrop
