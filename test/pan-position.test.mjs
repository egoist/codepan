import assert from 'node:assert'
import panPosition, { parsePanWidths } from '../src/utils/pan-position.js'

const pans = ['html', 'js', 'output']

// No widths: equal shares (previous behaviour)
assert.deepStrictEqual(parsePanWidths(pans, undefined), { html: 100 / 3, js: 100 / 3, output: 100 / 3 })
const mid = panPosition(pans, 'js')
assert.ok(Math.abs(parseFloat(mid.left) - 100 / 3) < 1e-9)
assert.ok(Math.abs(parseFloat(mid.right) - 100 / 3) < 1e-9)

// Named widths
assert.deepStrictEqual(parsePanWidths(['js', 'output'], 'js:60,output:40'), { js: 60, output: 40 })
assert.deepStrictEqual(panPosition(['js', 'output'], 'output', 'js:60,output:40'), { left: '60%', right: '0%' })
assert.deepStrictEqual(panPosition(['js', 'output'], 'js', 'output:40,js:60'), { left: '0%', right: '40%' })

// Relative weights normalize to 100
assert.deepStrictEqual(parsePanWidths(['js', 'output'], 'js:3,output:1'), { js: 75, output: 25 })

// Positional widths follow visible order
assert.deepStrictEqual(parsePanWidths(['js', 'console', 'output'], '50,20,30'), { js: 50, console: 20, output: 30 })

// Unmentioned pans share the average of mentioned weights
assert.deepStrictEqual(parsePanWidths(pans, 'js:60'), { html: 20, js: 60, output: 20 })

// Invalid entries are ignored
assert.deepStrictEqual(parsePanWidths(['js', 'output'], 'bogus:90,js:-5,output:abc'), { js: 50, output: 50 })
assert.deepStrictEqual(parsePanWidths(['js', 'output'], ''), { js: 50, output: 50 })

// Unknown pan has no position
assert.deepStrictEqual(panPosition(pans, 'css', 'js:60'), {})

// Non-canonical visible order still lays out canonically
assert.deepStrictEqual(
  panPosition(['output', 'js', 'html'], 'js'),
  panPosition(['html', 'js', 'output'], 'js')
)
const positional = parsePanWidths(['output', 'html', 'js'], '60,40')
assert.ok(positional.output > 0)
assert.ok(Math.abs(positional.html + positional.js + positional.output - 100) < 1e-9)

// Mentioned widths totalling 100: unmentioned pans keep a minimum share
// instead of collapsing to zero width
const full = parsePanWidths(pans, 'js:60,output:40')
assert.ok(full.html > 0)
assert.ok(Math.abs(full.js / full.output - 60 / 40) < 1e-9)
assert.ok(Math.abs(full.html + full.js + full.output - 100) < 1e-9)

console.log('pan-position: all tests passed')
