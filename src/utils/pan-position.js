// Parse the `widths` query parameter into a map of pan name -> width
// percentage. Supported forms:
//   ?widths=js:60,output:40   (named, order-independent)
//   ?widths=60,40             (positional, in visible-pan order)
// Values are percentages; if they don't add up to 100 they are normalized
// proportionally, so `js:3,output:1` and `js:75,output:25` mean the same
// thing. Pans that are not mentioned split whatever percentage remains
// (or a small equal share when the mentioned values already fill 100). Invalid entries
// (unknown pan, non-numeric, zero or negative) are ignored; when nothing
// valid remains, every pan gets an equal share.
export const parsePanWidths = (pans, widths) => {
  const equal = {}
  for (const pan of pans) {
    equal[pan] = 100 / pans.length
  }
  if (!widths || typeof widths !== 'string') {
    return equal
  }

  const weights = {}
  const entries = widths.split(',')
  entries.forEach((entry, index) => {
    const parts = entry.split(':').map(part => part.trim())
    let pan
    let value
    if (parts.length === 2) {
      pan = parts[0]
      value = parseFloat(parts[1])
    } else if (parts.length === 1) {
      pan = pans[index]
      value = parseFloat(parts[0])
    }
    if (pan && pans.indexOf(pan) !== -1 && isFinite(value) && value > 0) {
      weights[pan] = value
    }
  })

  const specified = Object.keys(weights)
  if (specified.length === 0) {
    return equal
  }

  const specifiedTotal = specified.reduce((sum, pan) => sum + weights[pan], 0)
  const unspecified = pans.filter(pan => !(pan in weights))
  if (unspecified.length > 0) {
    const remainder = 100 - specifiedTotal
    const share = remainder > 0 ? remainder / unspecified.length : 5
    for (const pan of unspecified) {
      weights[pan] = share
    }
  }
  const total = pans.reduce((sum, pan) => sum + weights[pan], 0)

  const result = {}
  for (const pan of pans) {
    result[pan] = weights[pan] / total * 100
  }
  return result
}

export default (pans, pan, widths) => {
  const panWidths = parsePanWidths(pans, widths)
  const index = pans.indexOf(pan)
  if (index === -1) {
    return {}
  }
  let left = 0
  for (let i = 0; i < index; i++) {
    left += panWidths[pans[i]]
  }
  const right = 100 - left - panWidths[pan]
  return {
    left: `${left}%`,
    right: `${right}%`
  }
}
