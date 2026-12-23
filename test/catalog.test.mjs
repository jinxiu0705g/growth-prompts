import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { catalog, card } from '../scripts/build.mjs'
import helpers from '../docs/format.js'
const { formatPrompt, matchesPrompt } = helpers
const items = catalog()

test('each worked example produces a complete prompt with its own inputs', () => {
  for (const item of items) {
    const values = new Map(item.fields.map(f => [f.name, f.example]))
    const result = formatPrompt(item.template, values)
    assert.doesNotMatch(result, /\{\{|\}\}/)
    for (const text of values.values()) assert(result.includes(text), item.id)
    assert(item.checks.every(s => s.trim().length))
    assert(item.original.length && item.source.length)
  }
})

test('pasted placeholders, replacement tokens and line breaks remain literal', () => {
  const value = 'A {{next}} $&\n<em>B</em>'
  const data = new Map([['input', value], ['next', 'C']])
  assert.equal(formatPrompt('{{input}} {{next}} {{input}}', data), value + ' C ' + value)
})

test('empty fields leave editable placeholders', () => {
  assert.equal(formatPrompt('{{a}} {{b}}', new Map([['a','  ']])), '{{a}} {{b}}')
})

test('multi-word search ignores case and respects the selected category', () => {
  const match = items.find(c => c.id === 'idea-mining')
  assert(matchesPrompt(match, '  IDEa  最小实验 ', '科研选题'))
  assert(!matchesPrompt(match, 'idea', '论文写作'))
  assert(items.every(item => matchesPrompt(item, ' ', '')))
  assert(!items.some(item => matchesPrompt(item, 'not-a-known-template-143', '')))
})

test('a variable missing from the examples cannot be published', () => {
  const file = items[0].file
  const md = readFileSync(new URL('../' + file, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  assert.throws(() => card(file, md.replace(/\{\{[^{}]+\}\}/, '{{未登记的输入}}')), /check variable names/)
})

test('every deep link in README resolves to a published prompt', () => {
  const text = readFileSync(new URL('../README.md', import.meta.url), 'utf8')
  const links = [...text.matchAll(/growth-prompts\/#([a-z0-9-]+)/g)]
  assert(links.length > 0)
  for (const [, id] of links) assert(items.some(item => item.id === id), id)
})
