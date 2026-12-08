// Geometry for the login backdrop (LoginBackdrop.jsx, LoginBackdropParts.jsx): points on a
// circle and the gear outline / meshing maths.

const rad = (deg) => (deg * Math.PI) / 180
export const pointAt = (angleDeg, radius) => [Math.cos(rad(angleDeg)) * radius, Math.sin(rad(angleDeg)) * radius]
export const xy = ([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`

// Spur gear outline around (0, 0): pitch radius = module × teeth / 2, a tooth centred on 0°.
// Teeth are a little thinner than the gaps, so meshing teeth never overlap.
export const gearPath = (teeth, module) => {
  const pitch = (module * teeth) / 2
  const outer = pitch + module * 0.9
  const root = pitch - module * 1.1
  const step = 360 / teeth
  const points = []
  for (let index = 0; index < teeth; index += 1) {
    const centre = index * step
    points.push(
      xy(pointAt(centre - step * 0.26, root)),
      xy(pointAt(centre - step * 0.14, outer)),
      xy(pointAt(centre + step * 0.14, outer)),
      xy(pointAt(centre + step * 0.26, root)),
    )
  }
  return `M ${points.join(' L ')} Z`
}

// A gear meshing with `driver` at `angle` (degrees, from the driver's centre): same module,
// centres a pitch radius apart each, turned so a driver tooth sits in one of its gaps, spinning
// the other way. Speeds follow from the CSS duration = teeth × one tooth's time.
export const meshGear = (driver, key, teeth, angle) => {
  const distance = (driver.module * (driver.teeth + teeth)) / 2
  const [dx, dy] = pointAt(angle, distance)
  return {
    key,
    x: driver.x + dx,
    y: driver.y + dy,
    teeth,
    module: driver.module,
    phase: angle + 180 + 180 / teeth - ((driver.phase - angle) * driver.teeth) / teeth,
    spin: driver.spin === 'cw' ? 'ccw' : 'cw',
  }
}
