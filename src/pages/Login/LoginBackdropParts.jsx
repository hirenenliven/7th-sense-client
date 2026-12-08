import { useId } from 'react'
import { gearPath, pointAt, xy } from './loginBackdropGeometry'

// Pieces of the login backdrop (LoginBackdrop.jsx): gears, CNC machines, the database, the data
// pipes and the dashboard widgets. All SVG, coordinates in the backdrop's 1600 × 900 viewBox.
// Rotating parts are drawn around their own origin and their box is symmetric about it (gears by
// their even tooth count, the needle by an unpainted circle), so a CSS rotate about the centre of
// the fill box turns them about their axle.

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

// ----------------------------------------------------------------------------- Machines

const STACK = ['red', 'amber', 'good']

// A CNC machining centre: enclosure with window (spindle, tool, workpiece), control panel with a
// live screen, stack light on top. `running` moves the spindle and throws sparks.
export function Machine({ x, y, label, status, running }) {
  return (
    <g className="ts-login-machine" transform={`translate(${x} ${y})`}>
      <line className="ts-login-machine-line" x1="33" y1="-4" x2="33" y2="0" />
      {STACK.map((color, index) => (
        <rect
          key={color}
          className={color === status ? `ts-login-stack-on ts-login-stack-${color}` : 'ts-login-stack-off'}
          x="26"
          y={-46 + index * 14}
          width="14"
          height="12"
          rx="2"
        />
      ))}
      <rect x="20" y="0" width="160" height="30" rx="6" />
      <rect x="0" y="30" width="200" height="170" rx="10" />
      <rect className="ts-login-machine-window" x="20" y="52" width="120" height="118" rx="6" />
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
      <rect x="210" y="46" width="50" height="126" rx="6" />
      <rect className="ts-login-machine-window" x="217" y="56" width="36" height="28" rx="3" />
      <path className="ts-login-screen-wave" pathLength="100" d="M 220 72 L 225 66 L 230 76 L 235 62 L 240 74 L 245 68 L 250 71" />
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

// Database cylinder (where the machine data is stored); a write light blinks on each disk in turn
export function Database({ x, y, label }) {
  const rx = 78
  const ry = 16
  const band = 28
  return (
    <g className="ts-login-db" transform={`translate(${x} ${y})`}>
      {DISKS.map((disk) => (
        <path key={disk} d={`M ${-rx} ${disk * band} V ${(disk + 1) * band} A ${rx} ${ry} 0 0 0 ${rx} ${(disk + 1) * band} V ${disk * band}`} />
      ))}
      <ellipse cx="0" cy="0" rx={rx} ry={ry} />
      <g>
        {DISKS.map((disk) => (
          <circle key={disk} className="ts-login-db-led" cx={rx - 18} cy={disk * band + band / 2 + 8} r="3.5" />
        ))}
      </g>
      <text className="ts-login-label" x={rx + 16} y="-4" fontSize="13">
        {label}
      </text>
    </g>
  )
}

// ----------------------------------------------------------------------------- Data pipes

// A pipe with data packets running along it: `inbound` (machine → database) or outbound
export function DataPipe({ d, inbound }) {
  return (
    <g>
      <path className="ts-login-pipe" d={d} />
      <path className={inbound ? 'ts-login-flow ts-login-flow-in' : 'ts-login-flow ts-login-flow-out'} pathLength="100" d={d} />
    </g>
  )
}

// ----------------------------------------------------------------------------- Dashboard widgets

function Widget({ x, y, width, height, title, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect className="ts-login-widget" width={width} height={height} rx="10" />
      <text className="ts-login-label" x="14" y="22" fontSize="12">
        {title}
      </text>
      <g className="ts-login-widget-body">{children}</g>
    </g>
  )
}

const PARTS = [52, 68, 61, 80, 74, 88, 70, 92, 84, 66, 78, 90]
const OEE = [62, 66, 64, 71, 69, 75, 72, 78, 76, 74, 80, 83]

// OEE trend over parts-per-hour bars
export function OeeWidget({ x, y }) {
  const left = 14
  const bottom = 136
  const slot = 352 / PARTS.length
  const centre = (index) => left + slot * index + slot / 2
  const line = OEE.map((value, index) => `${centre(index).toFixed(1)} ${(bottom - value).toFixed(1)}`).join(' L ')
  return (
    <Widget x={x} y={y} width={380} height={150} title="OEE · PARTS / HR">
      <circle className="ts-login-live" cx="362" cy="18" r="4" />
      {[56, 86, 116].map((lineY) => (
        <line key={lineY} className="ts-login-chart-grid" x1={left} y1={lineY} x2={366} y2={lineY} />
      ))}
      <g>
        {PARTS.map((value, index) => (
          <rect key={index} className="ts-login-bar" x={centre(index) - 9} y={bottom - value * 0.9} width="18" height={value * 0.9} rx="2" />
        ))}
      </g>
      <path className="ts-login-oee-line" pathLength="100" d={`M ${line}`} />
    </Widget>
  )
}

// Time per machine mode, as on Home's "Where the time went"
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
    </Widget>
  )
}

const GAUGE_RADIUS = 56
const arc = (from, to) => `M ${xy(pointAt(from, GAUGE_RADIUS))} A ${GAUGE_RADIUS} ${GAUGE_RADIUS} 0 0 1 ${xy(pointAt(to, GAUGE_RADIUS))}`

// Spindle load gauge (as on the Virtual Screen): green / amber / red zones, swinging needle
export function SpindleGaugeWidget({ x, y }) {
  return (
    <Widget x={x} y={y} width={184} height={130} title="SPINDLE LOAD">
      <g transform="translate(92 108)">
        <path className="ts-login-gauge-zone ts-login-stroke-production" d={arc(180, 288)} />
        <path className="ts-login-gauge-zone ts-login-stroke-idle" d={arc(291, 330)} />
        <path className="ts-login-gauge-zone ts-login-stroke-downtime" d={arc(333, 360)} />
        <g className="ts-login-needle">
          <circle className="ts-login-needle-reach" r={GAUGE_RADIUS - 10} />
          <line x1="0" y1="0" x2="0" y2={-GAUGE_RADIUS + 10} />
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
        <rect x={TRACK.x} y={TRACK.y} width={TRACK.width} height={TRACK.height} rx="3" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <g className="ts-login-timeline">{segments}</g>
      </g>
      {Array.from({ length: 9 }, (_, index) => (
        <line key={index} className="ts-login-chart-grid" x1={TRACK.x + index * 44} y1="60" x2={TRACK.x + index * 44} y2="66" />
      ))}
      <line className="ts-login-now" x1={TRACK.x + TRACK.width - 1} y1={TRACK.y - 4} x2={TRACK.x + TRACK.width - 1} y2={TRACK.y + TRACK.height + 4} />
    </Widget>
  )
}
