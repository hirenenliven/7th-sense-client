import { useId } from 'react'
import { gearPath, pointAt, roundedPath, xy } from './loginBackdropGeometry'

// Pieces of the login backdrop (LoginBackdrop.jsx): gears, CNC machines, the database, the data
// pipes and the dashboard widgets. All SVG, coordinates in the backdrop's 1600 × 900 viewBox.
// Rotating parts are drawn around their own origin and their box is symmetric about it (gears by
// their even tooth count, the needle by an unpainted circle), so a CSS rotate about the centre of
// the fill box turns them about their axle. Gradient stops take their colours from .ts-login-stop-*
// classes; a gradient fill is set as the fill attribute, so those shapes have no CSS fill.
//
// Data arrives in step: every pipe runs the same packet cycle ($ts-login-flow-speed), a packet
// reaching the end at the start of each cycle, and the database ripple, the widget ports and the
// widgets' updates (OEE chart and mode timeline step on, donut pulses) run on that same cycle.

export function Gear({ x, y, teeth, module, phase, spin }) {
  const pitch = (module * teeth) / 2
  return (
    <g transform={`translate(${x} ${y}) rotate(${phase})`}>
      <g className={`ts-login-gear ts-login-gear-${spin} ts-login-gear-n${teeth}`}>
        <path d={gearPath(teeth, module)} />
        <circle r={pitch * 0.62} />
        <circle r={module * 2} />
        {/* Three spokes across the web, hub to rim */}
        {[0, 60, 120].map((angle) => {
          const [x1, y1] = pointAt(angle, pitch * 0.62)
          return <line key={angle} x1={x1} y1={y1} x2={-x1} y2={-y1} />
        })}
      </g>
    </g>
  )
}

// A status light with a soft halo pulsing with it (`tone`: good, amber, red, orange)
function Glow({ cx, cy, r, tone, className = '' }) {
  return (
    <g className={`ts-login-glow-light ts-login-tone-${tone} ${className}`}>
      <circle className="ts-login-halo" cx={cx} cy={cy} r={r * 2.6} />
      <circle cx={cx} cy={cy} r={r} />
    </g>
  )
}

// ----------------------------------------------------------------------------- Machines

const STACK = ['red', 'amber', 'good']
const SCREEN_BARS = [
  { key: 'a', x: 221, height: 16 },
  { key: 'b', x: 230, height: 24 },
  { key: 'c', x: 239, height: 12 },
]

// Stack light on the machine's roof: the light of the current status glows
function StackLight({ status }) {
  return (
    <g>
      <line className="ts-login-machine-line" x1="33" y1="-4" x2="33" y2="0" />
      {STACK.map((color, index) =>
        color === status ? (
          <g key={color} className={`ts-login-glow-light ts-login-tone-${color}`}>
            <rect className="ts-login-halo" x="20" y={-52 + index * 14} width="26" height="24" rx="8" />
            <rect x="26" y={-46 + index * 14} width="14" height="12" rx="2" />
          </g>
        ) : (
          <rect key={color} className="ts-login-stack-off" x="26" y={-46 + index * 14} width="14" height="12" rx="2" />
        ),
      )}
    </g>
  )
}

// Control pendant beside the enclosure: a screen of load bars (green and lively while cutting, amber
// and slow when idle) and the e-stop. Its right edge (260, 110) is where the data pipe leaves the machine.
function ControlPanel({ running, fill }) {
  return (
    <g>
      <rect x="200" y="100" width="10" height="14" rx="2" />
      <rect x="210" y="46" width="50" height="126" rx="6" fill={fill} />
      <rect className="ts-login-machine-screen" x="216" y="54" width="38" height="40" rx="3" />
      <g className={running ? 'ts-login-screen-ink' : 'ts-login-screen-ink ts-login-screen-ink-idle'}>
        {SCREEN_BARS.map((bar) => (
          <rect key={bar.key} className={running ? 'ts-login-screen-bar' : 'ts-login-screen-bar ts-login-screen-bar-idle'} x={bar.x} y={88 - bar.height} width="6" height={bar.height} rx="1" />
        ))}
      </g>
      <circle className="ts-login-estop-ring" cx="235" cy="140" r="12" />
      <circle className="ts-login-estop" cx="235" cy="140" r="7" />
    </g>
  )
}

// Enclosure shared by both machines: stack light, head, body with the brand stripe, door with
// its window (the machine's working parts go inside), control pendant, base and label
function MachineFrame({ id, children, label, status, running }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-sheen" />
          <stop offset="1" className="ts-login-stop-body" />
        </linearGradient>
        <radialGradient id={`${id}-light`}>
          <stop offset="0" className="ts-login-stop-warm" />
          <stop offset="1" className="ts-login-stop-warm-clear" />
        </radialGradient>
      </defs>
      <StackLight status={status} />
      <rect x="20" y="0" width="160" height="30" rx="6" fill={`url(#${id}-body)`} />
      <rect x="0" y="30" width="200" height="170" rx="10" fill={`url(#${id}-body)`} />
      <rect className="ts-login-machine-stripe" x="3" y="35" width="194" height="4" rx="2" />
      <rect className="ts-login-machine-window" x="16" y="50" width="168" height="120" rx="6" />
      {running && <ellipse className="ts-login-worklight" cx="100" cy="112" rx="76" ry="52" fill={`url(#${id}-light)`} />}
      {children}
      <ControlPanel running={running} fill={`url(#${id}-body)`} />
      <rect x="-6" y="200" width="272" height="14" rx="4" fill={`url(#${id}-body)`} />
      <text className="ts-login-label" x="52" y="-22" fontSize="13">
        {label}
      </text>
    </>
  )
}

// Vertical machining centre: the spindle feeds its tool down onto a workpiece on the table,
// which traverses under it; sparks at the tool tip
function MachiningCentre({ running }) {
  return (
    <>
      <g className={running ? 'ts-login-spindle' : undefined}>
        <rect x="84" y="50" width="32" height="34" rx="3" />
        <path d="M 93 84 H 107 L 104 108 H 96 Z" />
      </g>
      {running && (
        <g>
          <circle className="ts-login-spark" cx="88" cy="114" r="2.5" />
          <circle className="ts-login-spark" cx="112" cy="113" r="2.5" />
          <circle className="ts-login-spark" cx="100" cy="118" r="2" />
        </g>
      )}
      <g className={running ? 'ts-login-table' : undefined}>
        <rect className="ts-login-workpiece" x="76" y="116" width="48" height="20" rx="2" />
        <rect x="32" y="136" width="136" height="12" rx="3" />
      </g>
    </>
  )
}

// CNC lathe: headstock with a 3-jaw chuck turning the bar, tailstock, tool on its turret. Cutting,
// the chuck spins and the turret feeds the tool along the bar, sparks where it cuts; idle, it still
// moves a little (the chuck turns slowly, the turret drifts), as between jobs.
function TurningCentre({ running }) {
  return (
    <>
      <rect x="22" y="64" width="26" height="80" rx="3" />
      <g transform="translate(70 100)">
        <g className={running ? 'ts-login-chuck' : 'ts-login-chuck ts-login-chuck-idle'}>
          <circle r="22" />
          {[90, 210, 330].map((angle) => {
            const [x1, y1] = pointAt(angle, 7)
            const [x2, y2] = pointAt(angle, 19)
            return <line key={angle} className="ts-login-machine-line" x1={x1} y1={y1} x2={x2} y2={y2} />
          })}
        </g>
      </g>
      <rect className="ts-login-workpiece" x="92" y="92" width="52" height="16" rx="3" />
      <rect x="146" y="82" width="32" height="36" rx="4" />
      <g className={running ? 'ts-login-turret' : 'ts-login-turret ts-login-turret-idle'}>
        <rect x="112" y="110" width="8" height="14" rx="2" />
        <circle cx="116" cy="138" r="14" />
        {running && (
          <g>
            <circle className="ts-login-spark" cx="110" cy="106" r="2.2" />
            <circle className="ts-login-spark" cx="122" cy="105" r="2.2" />
            <circle className="ts-login-spark" cx="116" cy="102" r="1.8" />
          </g>
        )}
      </g>
    </>
  )
}

const MACHINE_BODIES = { mill: MachiningCentre, lathe: TurningCentre }

// A CNC machine on the shop floor (`type`: mill or lathe), drawn at `scale`. `running` sets it
// cutting: spindle and table / chuck and turret, sparks and the work light move; otherwise it
// stands still.
export function Machine({ x, y, scale = 1, type, label, status, running }) {
  const id = useId()
  const Body = MACHINE_BODIES[type]
  return (
    <g className="ts-login-machine" transform={`translate(${x} ${y}) scale(${scale})`}>
      <MachineFrame id={id} label={label} status={status} running={running}>
        <Body running={running} />
      </MachineFrame>
    </g>
  )
}

// ----------------------------------------------------------------------------- Database

const DISKS = [0, 1, 2]

// Database cylinder (where the machine data is stored): a shine across the body, a write light
// blinking on each disk in turn and a ripple going out from the top as each packet lands
export function Database({ x, y, label }) {
  const id = useId()
  const sheenId = `${id}-sheen`
  const rx = 78
  const ry = 16
  const band = 28
  return (
    <g className="ts-login-db" transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={sheenId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="ts-login-stop-body" />
          <stop offset=".35" className="ts-login-stop-sheen" />
          <stop offset="1" className="ts-login-stop-body" />
        </linearGradient>
      </defs>
      {DISKS.map((disk) => (
        <path key={disk} fill={`url(#${sheenId})`} d={`M ${-rx} ${disk * band} V ${(disk + 1) * band} A ${rx} ${ry} 0 0 0 ${rx} ${(disk + 1) * band} V ${disk * band}`} />
      ))}
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={`url(#${sheenId})`} />
      <ellipse className="ts-login-db-ripple" cx="0" cy="0" rx={rx} ry={ry} />
      <g>
        {DISKS.map((disk) => (
          <Glow key={disk} cx={rx - 18} cy={disk * band + band / 2 + 8} r={3.5} tone="orange" className="ts-login-db-led" />
        ))}
      </g>
      <text className="ts-login-label" x={rx + 16} y="-4" fontSize="13">
        {label}
      </text>
    </g>
  )
}

// ----------------------------------------------------------------------------- Data pipes

// A pipe through `points` (rounded corners, a port at each end) with glowing data packets running
// along it: `inbound` (machine → database, orange) or outbound (database → dashboard, blue). The
// far port of an outbound pipe flashes as each packet reaches its widget.
export function DataPipe({ points, inbound }) {
  const d = roundedPath(points, 18)
  const tone = inbound ? 'ts-login-flow-in' : 'ts-login-flow-out'
  const [start, end] = [points[0], points.at(-1)]
  return (
    <g>
      <path className="ts-login-pipe" d={d} />
      <path className={`ts-login-flow ts-login-flow-halo ${tone}`} pathLength="100" d={d} />
      <path className={`ts-login-flow ${tone}`} pathLength="100" d={d} />
      <circle className="ts-login-port" cx={start[0]} cy={start[1]} r="5" />
      <circle className={inbound ? 'ts-login-port' : 'ts-login-port ts-login-port-hit'} cx={end[0]} cy={end[1]} r="5" />
    </g>
  )
}

// ----------------------------------------------------------------------------- Dashboard widgets

function Widget({ x, y, width, height, title, children }) {
  const fillId = useId()
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-sheen" />
          <stop offset="1" className="ts-login-stop-body" />
        </linearGradient>
      </defs>
      <rect className="ts-login-widget" width={width} height={height} rx="10" fill={`url(#${fillId})`} />
      <rect className="ts-login-widget-accent" x="14" y="12" width="3" height="13" rx="1.5" />
      <text className="ts-login-label" x="24" y="23" fontSize="12">
        {title}
      </text>
      <g className="ts-login-widget-body">{children}</g>
    </g>
  )
}

// One shift of readings; drawn twice so the chart can scroll on one hour per packet and loop
const PARTS = [52, 68, 61, 80, 74, 88, 70, 92, 84, 66, 78, 90]
const OEE = [62, 66, 64, 71, 69, 75, 72, 78, 76, 74, 80, 83]
const CHART = { left: 14, top: 36, bottom: 136, width: 352 }

// OEE trend (line over a soft area) on parts-per-hour bars; each packet that arrives scrolls the
// chart on by one hour, the new hour coming in on the right
export function OeeWidget({ x, y }) {
  const id = useId()
  const areaId = `${id}-area`
  const clipId = `${id}-clip`
  const slot = CHART.width / PARTS.length
  const parts = [...PARTS, ...PARTS]
  const oee = [...OEE, ...OEE]
  const centre = (index) => CHART.left + slot * index + slot / 2
  const line = oee.map((value, index) => `${centre(index).toFixed(1)} ${(CHART.bottom - value).toFixed(1)}`).join(' L ')
  const area = `M ${line} L ${centre(oee.length - 1).toFixed(1)} ${CHART.bottom} L ${centre(0).toFixed(1)} ${CHART.bottom} Z`
  return (
    <Widget x={x} y={y} width={380} height={150} title="OEE · PARTS / HR">
      <defs>
        <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-orange" />
          <stop offset="1" className="ts-login-stop-orange-clear" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x={CHART.left} y={CHART.top} width={CHART.width} height={CHART.bottom - CHART.top + 2} />
        </clipPath>
      </defs>
      <Glow cx={318} cy={18} r={3.5} tone="good" />
      <text className="ts-login-figure" x="366" y="24" fontSize="18" textAnchor="end">
        {OEE.at(-1)}%
      </text>
      {[56, 86, 116].map((lineY) => (
        <line key={lineY} className="ts-login-chart-grid" x1={CHART.left} y1={lineY} x2={CHART.left + CHART.width} y2={lineY} />
      ))}
      <g clipPath={`url(#${clipId})`}>
        <g className="ts-login-chart-scroll">
          {/* Unpainted: makes the group's box exactly two shifts wide, so each step is one hour */}
          <rect className="ts-login-chart-span" x={CHART.left} y={CHART.top} width={CHART.width * 2} height={CHART.bottom - CHART.top} />
          <path className="ts-login-oee-area" d={area} fill={`url(#${areaId})`} />
          {parts.map((value, index) => (
            <rect key={index} className="ts-login-bar" x={centre(index) - 9} y={CHART.bottom - value * 0.9} width="18" height={value * 0.9} rx="3" />
          ))}
          <path className="ts-login-oee-line" d={`M ${line}`} />
        </g>
      </g>
    </Widget>
  )
}

// Time per machine mode, as on Home's "Where the time went"; the production share in the middle.
// The ring pulses as each packet arrives.
const MODE_SHARES = [
  { mode: 'production', share: 58 },
  { mode: 'idle', share: 16 },
  { mode: 'hold', share: 8 },
  { mode: 'downtime', share: 10 },
  { mode: 'offline', share: 8 },
]

export function ModeDonutWidget({ x, y }) {
  let start = 0
  return (
    <Widget x={x} y={y} width={184} height={130} title="MODE TIME">
      <g className="ts-login-donut-pulse">
        <circle className="ts-login-donut-track" cx="92" cy="76" r="34" />
        <g transform="rotate(-90 92 76)">
          {MODE_SHARES.map(({ mode, share }) => {
            const slice = (
              <circle
                key={mode}
                className={`ts-login-donut ts-login-stroke-${mode}`}
                cx="92"
                cy="76"
                r="34"
                pathLength="100"
                strokeDasharray={`${share - 1.5} ${101.5 - share}`}
                strokeDashoffset={-start}
              />
            )
            start += share
            return slice
          })}
        </g>
      </g>
      <text className="ts-login-figure ts-login-fill-production" x="92" y="80" fontSize="16" textAnchor="middle">
        {MODE_SHARES[0].share}%
      </text>
      <text className="ts-login-label" x="92" y="93" fontSize="8" textAnchor="middle">
        RUN
      </text>
    </Widget>
  )
}

const GAUGE_RADIUS = 56
const arc = (from, to) => `M ${xy(pointAt(from, GAUGE_RADIUS))} A ${GAUGE_RADIUS} ${GAUGE_RADIUS} 0 0 1 ${xy(pointAt(to, GAUGE_RADIUS))}`
const GAUGE_TICKS = Array.from({ length: 11 }, (_, index) => 180 + index * 18)

// Spindle load gauge (as on the Virtual Screen): green / amber / red zones, ticks, swinging needle
export function SpindleGaugeWidget({ x, y }) {
  return (
    <Widget x={x} y={y} width={184} height={130} title="SPINDLE LOAD">
      <g transform="translate(92 108)">
        <path className="ts-login-gauge-zone ts-login-stroke-production" d={arc(180, 288)} />
        <path className="ts-login-gauge-zone ts-login-stroke-idle" d={arc(291, 330)} />
        <path className="ts-login-gauge-zone ts-login-stroke-downtime" d={arc(333, 360)} />
        {GAUGE_TICKS.map((angle) => {
          const [x1, y1] = pointAt(angle, GAUGE_RADIUS - 10)
          const [x2, y2] = pointAt(angle, GAUGE_RADIUS - (angle % 36 === 0 ? 17 : 14))
          return <line key={angle} className="ts-login-gauge-tick" x1={x1} y1={y1} x2={x2} y2={y2} />
        })}
        <g className="ts-login-needle">
          <circle className="ts-login-needle-reach" r={GAUGE_RADIUS - 12} />
          <line x1="0" y1="0" x2="0" y2={-GAUGE_RADIUS + 12} />
        </g>
        <circle className="ts-login-needle-pivot" r="5" />
      </g>
    </Widget>
  )
}

// Machine mode timeline (the Productivity Gantt): each packet steps the periods on past "now"
const TIMELINE = [
  { mode: 'production', width: 70 },
  { mode: 'idle', width: 18 },
  { mode: 'production', width: 54 },
  { mode: 'hold', width: 14 },
  { mode: 'production', width: 40 },
  { mode: 'downtime', width: 22 },
  { mode: 'setup', width: 16 },
  { mode: 'production', width: 62 },
  { mode: 'idle', width: 12 },
  { mode: 'production', width: 44 },
]
const TRACK = { x: 14, y: 34, width: 352, height: 18 }

export function ModeTimelineWidget({ x, y }) {
  const clipId = useId()
  let offset = 0
  const segments = [0, 1].flatMap((copy) =>
    TIMELINE.map(({ mode, width }, index) => {
      const segment = <rect key={`${copy}-${index}`} className={`ts-login-fill-${mode}`} x={TRACK.x + offset} y={TRACK.y} width={width - 1} height={TRACK.height} />
      offset += width
      return segment
    }),
  )
  return (
    <Widget x={x} y={y} width={380} height={84} title="MODE TIMELINE">
      <clipPath id={clipId}>
        <rect x={TRACK.x} y={TRACK.y} width={TRACK.width} height={TRACK.height} rx="4" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g className="ts-login-timeline">
          {/* Unpainted: makes the group's box exactly two copies wide */}
          <rect className="ts-login-chart-span" x={TRACK.x} y={TRACK.y} width={TRACK.width * 2} height={TRACK.height} />
          {segments}
        </g>
      </g>
      {Array.from({ length: 9 }, (_, index) => (
        <line key={index} className="ts-login-chart-grid" x1={TRACK.x + index * 44} y1="60" x2={TRACK.x + index * 44} y2="66" />
      ))}
      <line className="ts-login-now" x1={TRACK.x + TRACK.width - 1} y1={TRACK.y - 5} x2={TRACK.x + TRACK.width - 1} y2={TRACK.y + TRACK.height + 5} />
      <Glow cx={TRACK.x + TRACK.width - 1} cy={TRACK.y - 7} r={2.5} tone="good" />
    </Widget>
  )
}
