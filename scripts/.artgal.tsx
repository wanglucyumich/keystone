import { renderToStaticMarkup } from 'react-dom/server'
import { CprArt } from '../src/app/(frontend)/components/CprArt'
const kinds = ['check','call','position','hands','depth','airway','breaths','aed','continue','recovery','back-blows','abdominal-thrusts','infant-back-blows','infant-chest-thrusts'] as const
const ages = ['adult','child','baby'] as const
let html = '<html><body style="margin:0;font-family:sans-serif;background:#fff"><div style="display:grid;grid-template-columns:repeat(3,320px);gap:8px;padding:8px">'
for (const k of kinds) for (const a of ages) html += `<div><div style="font-size:11px">${k} ${a}</div>${renderToStaticMarkup(<CprArt kind={k} age={a} label="x" />)}</div>`
html += '</div></body></html>'
process.stdout.write(html)
