import { useId } from 'react'
import { gearPath, pointAt, roundedPath, xy } from './loginBackdropGeometry'

// Pieces of the login backdrop (LoginBackdrop.jsx): gears, CNC machines, the database, the data
// pipes and the dashboard widgets. All SVG, coordinates in the backdrop's 1600 × 900 viewBox.
// Rotating parts are drawn around their own origin and their box is symmetric about it (gears by
// their even tooth count, the needle by an unpainted circle), so a CSS rotate about the centre of
// the fill box turns them about their axle. Gradient stops take their colours from .ts-login-stop-*
// classes; a gradient fill is set as the fill attribute, so those shapes have no CSS fill.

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

// A CNC machining centre: enclosure with window (spindle, tool, workpiece), control panel with a
// live screen, stack light on top. `running` moves the spindle, lights the work area and throws sparks.
export function Machine({ x, y, label, status, running }) {
  const id = useId()
  const bodyId = `${id}-body`
  const lightId = `${id}-light`
  return (
    <g className="ts-login-machine" transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-sheen" />
          <stop offset="1" className="ts-login-stop-body" />
        </linearGradient>
        <radialGradient id={lightId}>
          <stop offset="0" className="ts-login-stop-warm" />
          <stop offset="1" className="ts-login-stop-warm-clear" />
        </radialGradient>
      </defs>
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
      <rect x="20" y="0" width="160" height="30" rx="6" fill={`url(#${bodyId})`} />
      <rect x="0" y="30" width="200" height="170" rx="10" fill={`url(#${bodyId})`} />
      <rect className="ts-login-machine-window" x="20" y="52" width="120" height="118" rx="6" />
      {running && <ellipse className="ts-login-worklight" cx="80" cy="118" rx="58" ry="52" fill={`url(#${lightId})`} />}
      <g className={running ? 'ts-login-spindle' : undefined}>
        <rect x="68" y="52" width="24" height="34" rx="2" />
        <path d="M 74 86 H 86 L 83 104 H 77 Z" />
      </g>
      {running && (
        <g>
          <circle className="ts-login-spark" cx="70" cy="122" r="2.5" />
          <circle className="ts-login-spark" cx="90" cy="120" r="2.5" />
          <circle className="ts-login-spark" cx="80" cy="126" r="2" />
        </g>
      )}
      <rect x="52" y="130" width="56" height="20" rx="2" />
      <rect x="30" y="150" width="100" height="8" rx="2" />
      <line className="ts-login-machine-line" x1="155" y1="80" x2="155" y2="140" />
      <rect x="210" y="46" width="50" height="126" rx="6" fill={`url(#${bodyId})`} />
      <rect className="ts-login-machine-screen" x="217" y="56" width="36" height="28" rx="3" />
      <path className={running ? 'ts-login-screen-wave' : 'ts-login-screen-wave ts-login-screen-wave-idle'} pathLength="100" d="M 220 72 L 225 66 L 230 76 L 235 62 L 240 74 L 245 68 L 250 71" />
      <circle cx="227" cy="100" r="4" />
      <circle cx="243" cy="100" r="4" />
      <circle cx="227" cy="116" r="4" />
      <circle cx="243" cy="116" r="4" />
      <circle className="ts-login-estop" cx="235" cy="146" r="9" />
      <rect x="-6" y="200" width="272" height="14" rx="4" />
      <text className="ts-login-label" x="52" y="-22" fontSize="13">
        {label}
      </text>
    </g>
  )
}

// ----------------------------------------------------------------------------- Database

const DISKS = [0, 1, 2]

// Database cylinder (where the machine data is stored): a shine across the body, a write light
// blinking on each disk in turn and a ripple going out from the top as data lands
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
// along it: `inbound` (machine → database, orange) or outbound (database → dashboard, blue)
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
      <circle className="ts-login-port" cx={end[0]} cy={end[1]} r="5" />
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

const PARTS = [52, 68, 61, 80, 74, 88, 70, 92, 84, 66, 78, 90]
const OEE = [62, 66, 64, 71, 69, 75, 72, 78, 76, 74, 80, 83]

// OEE trend (line over a soft area) on parts-per-hour bars, the latest OEE as the headline
export function OeeWidget({ x, y }) {
  const areaId = useId()
  const left = 14
  const bottom = 136
  const slot = 352 / PARTS.length
  const centre = (index) => left + slot * index + slot / 2
  const line = OEE.map((value, index) => `${centre(index).toFixed(1)} ${(bottom - value).toFixed(1)}`).join(' L ')
  const area = `M ${line} L ${centre(OEE.length - 1).toFixed(1)} ${bottom} L ${centre(0).toFixed(1)} ${bottom} Z`
  return (
    <Widget x={x} y={y} width={380} height={150} title="OEE · PARTS / HR">
      <defs>
        <linearGradient id={areaId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ts-login-stop-orange" />
          <stop offset="1" className="ts-login-stop-orange-clear" />
        </linearGradient>
      </defs>
      <Glow cx={318} cy={18} r={3.5} tone="good" />
      <text className="ts-login-figure" x="366" y="24" fontSize="18" textAnchor="end">
        {OEE.at(-1)}%
      </text>
      {[56, 86, 116].map((lineY) => (
        <line key={lineY} className="ts-login-chart-grid" x1={left} y1={lineY} x2={366} y2={lineY} />
      ))}
      <g>
        {PARTS.map((value, index) => (
          <rect key={index} className="ts-login-bar" x={centre(index) - 9} y={bottom - value * 0.9} width="18" height={value * 0.9} rx="3" />
        ))}
      </g>
      <path className="ts-login-oee-area" d={area} fill={`url(#${areaId})`} />
      <path className="ts-login-oee-line" pathLength="100" d={`M ${line}`} />
      <circle className="ts-login-oee-dot" cx={centre(OEE.length - 1)} cy={bottom - OEE.at(-1)} r="4.5" />
    </Widget>
  )
}

// Time per machine mode, as on Home's "Where the time went"; the production share in the middle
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

// Machine mode timeline (the Productivity Gantt): coloured mode periods scrolling past "now"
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
        <g className="ts-login-timeline">{segments}</g>
      </g>
      {Array.from({ length: 9 }, (_, index) => (
        <line key={index} className="ts-login-chart-grid" x1={TRACK.x + index * 44} y1="60" x2={TRACK.x + index * 44} y2="66" />
      ))}
      <line className="ts-login-now" x1={TRACK.x + TRACK.width - 1} y1={TRACK.y - 5} x2={TRACK.x + TRACK.width - 1} y2={TRACK.y + TRACK.height + 5} />
      <Glow cx={TRACK.x + TRACK.width - 1} cy={TRACK.y - 7} r={2.5} tone="good" />
    </Widget>
  )
}
