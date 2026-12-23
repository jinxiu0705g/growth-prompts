'use strict'

// Insert each value once. A pasted {{variable}} or replacement token stays literal.
function formatPrompt(template, values) {
  return template.replace(/\{\{([^{}\n]+)\}\}/g, (match, key) => values.get(key)?.trim() || match)
}

function matchesPrompt(item, query, category) {
  const text = [item.category, item.title, item.summary, ...item.tags, item.template, item.original].join(' ').toLowerCase()
  return (!category || item.category === category) &&
    query.toLowerCase().trim().split(/\s+/).every(word => text.includes(word))
}

if (typeof module !== 'undefined') module.exports = { formatPrompt, matchesPrompt }
