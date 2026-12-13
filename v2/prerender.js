// Bakes the rendered page into dist/index.html so search engines see the content without running JS.
import { readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './dist-ssr/App.js'

const file = 'dist/index.html'
const html = readFileSync(file, 'utf8')
const slot = '<div id="root"></div>'
if (!html.includes(slot)) throw new Error(`prerender: ${slot} not found in ${file}`)
writeFileSync(file, html.replace(slot, `<div id="root">${renderToString(createElement(App))}</div>`))
