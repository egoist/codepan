const assert = require('assert')
require('babel-register')({
  babelrc: false,
  plugins: ['transform-es2015-modules-commonjs']
})

const { default: parse, sortPans } = require('../src/utils/pan-widths')
const position = require('../src/utils/pan-position').default

const visible = sortPans(['output', ' js ', '', 'js', 'unknown'])
assert.deepStrictEqual(visible, ['js', 'output'])
assert.deepStrictEqual(sortPans(visible.concat('css')), ['css', 'js', 'output'])
assert.deepStrictEqual(position(visible, 'js'), { left: 0, right: '50%' })
assert.strictEqual(parse('css:-1,js:2:bad,output:NaN'), null)
const widths = parse('js:1,output:3')
assert.strictEqual(position(visible, 'output', widths).left, '25%')
assert.strictEqual(position(visible, 'js', widths).right, '75%')
const large = parse('js:1e308,output:1e308')
assert.strictEqual(position(visible, 'js', large).right, '50%')
