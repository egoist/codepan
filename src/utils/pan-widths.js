const validPans = ['html', 'css', 'js', 'console', 'output']

/**
 * Parse a `widths` query value like `js:2,console:1,output:1`
 * into a map of pan name to relative weight.
 *
 * Returns `null` when the value is empty or contains no valid entry,
 * in which case the default equal-width layout is used.
 *
 * @param {string} [value]
 * @returns {Object|null}
 */
export default value => {
  if (!value) {
    return null
  }

  const widths = {}

  for (const pair of String(value).split(',')) {
    const [name, weight] = pair.split(':').map(item => item && item.trim())

    if (validPans.indexOf(name) === -1) {
      continue
    }

    const parsed = Number(weight)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      continue
    }

    widths[name] = parsed
  }

  return Object.keys(widths).length > 0 ? widths : null
}
