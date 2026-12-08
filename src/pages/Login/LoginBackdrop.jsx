import { useId } from 'react'
import { Database, DataPipe, Gear, Machine, ModeDonutWidget, ModeTimelineWidget, OeeWidget, SpindleGaugeWidget } from './LoginBackdropParts'

// The 7th Sense data flow behind the login form: CNC machines on the shop floor (left: a machining
// centre and a lathe, both cutting) stream their readings into the database (bottom), which feeds the
// dashboards (right: OEE / parts per hour, mode time, spindle load, mode timeline), each update
// landing as a packet arrives. A half gear in two corners, rising data particles and a slow
// scan line over a blueprint grid that fades out around the form. Purely decorative; colours come
// from .ts-login-* tokens, motion stops under prefers-reduced-motion.
//
// Layout is symmetric about the form: machines (left) and widgets (right) are drawn 10 % larger and
// sit 24 units in from the sides, the database under the form. Everything is centred on y 400, 50
// units above the middle, as the form is ($ts-login-lift-* in _variables.scss), so the top of the
// page isn't left empty; the corner gears and the grid stay put.
const COLUMN_SCALE = 1.1
const VIEW = { width: 1600, height: 900 }

// One gear in each of two corners, centred on the screen edge so exactly half of it shows: right
// edge above the widgets, left edge under the machines (point-symmetric about the centre)
const GEARS = [
  { key: 'top-right', x: VIEW.width, y: 115, teeth: 12, module: 8, phase: 0, spin: 'cw' },
  { key: 'bottom-left', x: 0, y: VIEW.height - 115, teeth: 12, module: 8, phase: 0, spin: 'ccw' },
]

const MACHINES = [
  { key: 'cnc-1', x: 30, y: 151, type: 'mill', label: 'CNC-01 · VMC · IN PRODUCTION', status: 'good', running: true },
  { key: 'cnc-2', x: 30, y: 470, type: 'lathe', label: 'CNC-02 · LATHE · IN PRODUCTION', status: 'good', running: true },
]

// Data particles drifting up at the sides (odd ones orange, even ones blue)
const PARTICLES = [
  [420, 200], [560, 160], [580, 420], [440, 470], [600, 690], [420, 840], [560, 830], [540, 280],
  [1060, 200], [1180, 210], [1020, 420], [1120, 860], [1460, 840], [1540, 700], [1050, 640], [1260, 820],
]

// Widgets column: 380 × 404 before scaling, its top-left corner here
const WIDGETS = { x: 1158, y: 178 }

const DATABASE = { x: 800, y: 672, label: 'MACHINE DATA' }

// Machine control panels → database, then database → each widget's left edge
const PIPES = [
  { key: 'in-1', inbound: true, points: [[316, 272], [530, 272], [530, 690], [722, 690]] },
  { key: 'in-2', inbound: true, points: [[316, 591], [490, 591], [490, 720], [722, 720]] },
  { key: 'out-1', points: [[878, 690], [1040, 690], [1040, 260], [1158, 260]] },
  { key: 'out-2', points: [[878, 720], [1070, 720], [1070, 436], [1158, 436]] },
  { key: 'out-3', points: [[878, 750], [1100, 750], [1100, 576], [1158, 576]] },
]

function LoginBackdrop() {
  const id = useId()
  const blurId = `${id}-blur`
  const minorId = `${id}-grid-minor`
  const majorId = `${id}-grid-major`
  const fadeId = `${id}-fade`
  const maskId = `${id}-mask`
  const vignetteId = `${id}-vignette`
  const scanId = `${id}-scan`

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
        <linearGradient id={scanId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-scan-clear" />
          <stop offset=".5" className="ts-login-stop-scan" />
          <stop offset="1" className="ts-login-stop-scan-clear" />
        </linearGradient>
        <mask id={maskId}>
          <rect width={VIEW.width} height={VIEW.height} fill={`url(#${fadeId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect width={VIEW.width} height={VIEW.height} fill={`url(#${minorId})`} />
        <rect width={VIEW.width} height={VIEW.height} fill={`url(#${majorId})`} />
      </g>

      <rect className="ts-login-scan" width={VIEW.width} height="140" fill={`url(#${scanId})`} />

      <g>
        {PARTICLES.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="ts-login-particle" cx={cx} cy={cy} r="2" />
        ))}
      </g>

      <rect className="ts-login-glow" x="570" y="110" width="460" height="580" rx="190" filter={`url(#${blurId})`} />

      {GEARS.map(({ key, ...gear }) => (
        <Gear key={key} {...gear} />
      ))}

      {PIPES.map(({ key, ...pipe }) => (
        <DataPipe key={key} {...pipe} />
      ))}

      {MACHINES.map(({ key, ...machine }) => (
        <Machine key={key} scale={COLUMN_SCALE} {...machine} />
      ))}

      <Database {...DATABASE} />

      <g transform={`translate(${WIDGETS.x} ${WIDGETS.y}) scale(${COLUMN_SCALE})`}>
        <OeeWidget x={0} y={0} />
        <ModeDonutWidget x={0} y={170} />
        <SpindleGaugeWidget x={196} y={170} />
        <ModeTimelineWidget x={0} y={320} />
      </g>

      <rect width={VIEW.width} height={VIEW.height} fill={`url(#${vignetteId})`} />
    </svg>
  )
}

export default LoginBackdrop
