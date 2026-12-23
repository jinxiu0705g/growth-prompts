'use strict'
const byId = id => document.getElementById(id)
const repo = 'https://github.com/jinxiu0705g/growth-prompts'
const drafts = new Map(catalog.map(item => [item.id, new Map()]))
let current
let original = false
let fields = []

function el(tag, text) {
  const item = document.createElement(tag)
  item.textContent = text
  return item
}
for (const category of new Set(catalog.map(c => c.category))) {
  byId('category').add(new Option(category, category))
}
function menu() {
  const index = byId('index')
  index.replaceChildren()
  const found = catalog.filter(item => matchesPrompt(item, byId('query').value, byId('category').value))
  byId('count').textContent = found.length + ' 篇'
  byId('noMatch').hidden = !!found.length
  for (const item of found) {
    const link = el('a', '')
    link.href = '#' + item.id
    if (current === item) link.setAttribute('aria-current', 'page')
    link.append(el('small', number(item) + '　' + item.category), el('span', item.title))
    link.addEventListener('click', () => {
      if (current === item || matchMedia('(max-width: 760px)').matches) goToPage()
    })
    index.append(link)
  }
}
function openMenu(expanded) {
  byId('toggle').setAttribute('aria-expanded', String(expanded))
  byId('toggle').textContent = expanded ? '收起目录 ↑' : '展开目录 ↓'
  byId('filters').classList.toggle('open', expanded)
}
byId('toggle').onclick = () => openMenu(!byId('filters').classList.contains('open'))
function goToPage() {
  openMenu(false)
  window.scrollTo(0, 0)
}
function number(item) {
  return String(catalog.indexOf(item) + 1).padStart(2, '0')
}
function showSource(text) {
  const block = byId('source')
  block.replaceChildren()
  let start = 0
  for (const match of text.matchAll(/\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g)) {
    const a = el('a', match[1])
    a.href = match[2]
    a.target = '_blank'
    a.rel = 'noopener'
    block.append(text.slice(start, match.index), a)
    start = match.index + match[0].length
  }
  block.append(text.slice(start))
}
function showCard() {
  current = catalog.find(item => item.id === location.hash.slice(1)) || catalog[0]
  original = false
  menu()
  byId('section').textContent = number(current) + '　/　' + current.category
  byId('title').textContent = current.title
  document.title = current.title + ' · Growth Prompts'
  byId('summary').textContent = current.summary
  byId('markdown').href = repo + '/blob/main/' + current.file
  const draftsHere = drafts.get(current.id)
  const box = byId('fields')
  box.replaceChildren()
  fields = current.fields.map(({ name, example }) => {
    const label = el('label', name)
    const input = document.createElement('textarea')
    input.value = draftsHere.get(name) || ''
    input.placeholder = example
    input.autocomplete = 'off'
    input.spellcheck = false
    input.rows = example.length > 55 ? 3 : 2
    input.addEventListener('input', () => {
      draftsHere.set(name, input.value)
      preview()
    })
    label.append(input)
    box.append(label)
    return input
  })
  byId('checks').replaceChildren(...current.checks.map(check => el('li', check)))
  byId('credit').open = false
  showSource(current.source)
  changeVersion(false)
}
function preview() {
  const missing = fields.filter(f => !f.value.trim()).length
  byId('result').value = original ? current.original : formatPrompt(current.template, drafts.get(current.id))
  byId('status').textContent = original ? '保留原文措辞' :
    missing ? '还有 ' + missing + ' 项未填，将保留占位符' : '已填好，可以复制使用'
  byId('example').disabled = !missing
  byId('clear').disabled = !fields.some(f => f.value)
}
function changeVersion(raw) {
  original = raw
  byId('custom').setAttribute('aria-pressed', String(!raw))
  byId('raw').setAttribute('aria-pressed', String(raw))
  byId('customize').hidden = raw
  byId('previewHeading').textContent = raw ? '原始提示词' : '提示词预览'
  byId('result').scrollTop = 0
  preview()
}
function fill(example) {
  fields.forEach((f, i) => {
    if (example && f.value.trim()) return
    const field = current.fields[i]
    f.value = example ? field.example : ''
    drafts.get(current.id).set(field.name, f.value)
  })
  preview()
}
byId('query').addEventListener('input', menu)
byId('category').addEventListener('change', menu)
byId('resetSearch').onclick = () => {
  byId('query').value = ''
  byId('category').value = ''
  menu()
}
byId('custom').onclick = () => changeVersion(false)
byId('raw').onclick = () => changeVersion(true)
byId('example').onclick = () => fill(true)
byId('clear').onclick = () => fill(false)
byId('copy').onclick = async () => {
  const area = byId('result')
  const text = area.value
  try {
    await navigator.clipboard.writeText(text)
    if (area.value === text) byId('status').textContent = '已复制到剪贴板'
  } catch {
    if (area.value !== text) return
    area.focus()
    area.select()
    byId('status').textContent = '已选中全文，请手动复制'
  }
}
byId('save').onclick = () => {
  const a = document.createElement('a')
  const text = byId('result').value
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  a.download = current.id + (original ? '-original' : '') + '.txt'
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 30000)
}
window.addEventListener('hashchange', () => {
  showCard()
  goToPage()
})
showCard()
if (location.hash && matchMedia('(max-width: 760px)').matches) goToPage()
