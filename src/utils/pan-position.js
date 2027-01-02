// Relative weight of a pan, pans without an explicit weight get 1,
// so the layout falls back to equal widths
const getWeight = (widths, pan) => {
  const weight = widths ? widths[pan] : undefined
  return typeof weight === 'number' && weight > 0 ? weight : 1
}

/**
 * Calculate the `left`/`right` style of a pan so all visible pans
 * fill the viewport.
 *
 * @param {string[]} pans Visible pans, in layout order
 * @param {string} pan The pan to position
 * @param {Object} [widths] Optional relative weight per pan,
 * parsed from the `widths` query parameter
 */
export default (pans, pan, widths) => {
  const index = pans.indexOf(pan)
  if (index === -1) {
    return
  }

  const raw = pans.map(current => getWeight(widths, current))
  // Scaling first keeps the sum finite even for very large query weights.
  const largest = Math.max(...raw)
  const weights = raw.map(weight => weight / largest)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  const leftWeight = weights
    .slice(0, index)
    .reduce((sum, weight) => sum + weight, 0)
  const rightWeight = weights
    .slice(index + 1)
    .reduce((sum, weight) => sum + weight, 0)

  // Keep the old behavior of emitting a bare `0` for the outer edges
  const suffix = weight =>
    weight === 0 ? 0 : `${weight * (100 / total)}%`

  return {
    left: suffix(leftWeight),
    right: suffix(rightWeight)
  }
}
