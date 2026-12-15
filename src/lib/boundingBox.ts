// this function is AI generated
export type BBox = [number, number, number, number] // minX, minY, maxX, maxY
export function getBoundingBox(points: number[][], size: number): BBox {
  if (points.length === 0) return [0, 0, 0, 0]

  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const p of points) {
    if (p[0] < minX) minX = p[0]
    if (p[0] > maxX) maxX = p[0]
    if (p[1] < minY) minY = p[1]
    if (p[1] > maxY) maxY = p[1]
  }

  const pad = size / 2 + 2
  return [minX - pad, minY - pad, maxX + pad, maxY + pad]
}

/** Overlap test for broad-phase filtering. Note the inverted comparisons. */
export function intersects(a: BBox, b: BBox): boolean {
  return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]
}
