// Dựng bộ từ chuyên ngành CNTT từ it/*.vi.txt. Bộ này đứng riêng, không trộn vào bộ thường.
//   node build-it.mjs        ra data/it.json (xuat-kho.mjs đọc tiếp)
// it/cau-cum.txt: câu cho cụm chưa có câu nào chứa.
// Cách ghi một dòng: xem README.md, mục "Bộ chuyên ngành CNTT".
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url)), DIR = join(HERE, 'it'), DATA = join(HERE, '..', 'data')
const GROUPS = JSON.parse(readFileSync(join(DIR, 'nhom.json'), 'utf8'))
const IPA = existsSync(join(DIR, 'ipa.json')) ? JSON.parse(readFileSync(join(DIR, 'ipa.json'), 'utf8')) : {}
const problems = [], fail = (text) => problems.push(text)
const pairs = (text) => text.split(';').map((s) => s.trim()).filter(Boolean).map((s) => s.split(/\s=\s(.*)/s).slice(0, 2).map((p) => p.trim()))
const topics = [], entries = [], seen = new Map()
for (const file of readdirSync(DIR).filter((f) => f.endsWith('.vi.txt')).sort()) {
  const id = file.replace(/^\d+-|\.vi\.txt$/g, '')
  const lines = readFileSync(join(DIR, file), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean)
  const [name, group] = lines.shift().replace(/^#\s*/, '').split('|').map((s) => s.trim())
  if (!GROUPS[group]) fail(`${file}: nhóm "${group}" không có trong nhom.json`)
  topics.push({ id, name, group })
  let level = 0
  for (const line of lines) {
    if (line[0] === '#') continue
    if (line[0] === '@') { level = Number(line[1]); continue }
    const [w, ...cells] = line.split('|').map((s) => s.trim()), at = `${file}: "${w}"`
    if (seen.has(w.toLowerCase())) fail(`${at} đã có ở ${seen.get(w.toLowerCase())}`)
    seen.set(w.toLowerCase(), file)
    if (![1, 2, 3].includes(level)) fail(`${at} chưa có mức @1, @2, @3`)
    const e = { w, lv: level, t: id, m: [], x: [] }, texts = []
    for (const cell of cells) {
      let hit
      if ((hit = /^([nvarp])=(.+)$/.exec(cell))) e.m.push([hit[1], hit[2].split(';').map((s) => s.trim())])
      else if (cell.startsWith('k:')) {
        e.k = pairs(cell.slice(2))
        for (const p of e.k) if (p.length !== 2 || !p[1]) fail(`${at}: cụm lỗi "${p[0]}"`)
      } else if (cell.startsWith('f:')) {
        e.f = cell.slice(2).split(/, (?=[A-Za-z-]+(?: [a-z]+)? [nvarp] )/).map((s) => {
          const m = /^([A-Za-z-]+(?: [a-z]+)?) ([nvarp]) (.+)$/.exec(s)
          if (!m) fail(`${at}: họ từ lỗi "${s}"`)
          return m?.slice(1, 4)
        })
      } else if (cell.startsWith('d:')) {
        const parts = pairs(cell.slice(2))
        e.c = parts.filter((p) => p.length === 2)
        const tip = parts.filter((p) => p.length === 1).map(([s]) => s).join('; ')
        if (tip) e.ct = tip
        if (!e.c.length) delete e.c
      } else if (cell.startsWith('g:')) e.g = cell.slice(2)
      else texts.push(cell)
    }
    const senses = e.m.flatMap(([pos, list]) => list.map((_, i) => pos + i))
    if (!senses.length) fail(`${at}: thiếu nghĩa`)
    if (!e.k?.length) fail(`${at}: thiếu cụm từ`)
    // Mỗi từ loại ít nhất một câu; đủ câu cho mọi nghĩa thì ghép lần lượt.
    const target = texts.length === senses.length ? senses : e.m.map(([pos]) => pos + 0)
    if (texts.length !== target.length) fail(`${at}: ${texts.length} câu cho ${e.m.length} từ loại, ${senses.length} nghĩa`)
    e.x = texts.map((s, i) => (senses.length > 1 ? [s, target[i]] : [s]))
    for (const s of texts) {
      if (!/^["A-Z0-9].*[.?!]$/.test(s) || /[à-ỹđ]/i.test(s.replace('résumé', ''))) fail(`${at}: câu lỗi "${s}"`)
      // Câu phải chứa chính từ đó (cho phép đổi đuôi).
      const stem = w.toLowerCase().split(/[ -]/).map((p) => (p.length > 4 ? p.replace(/(e|y|is)$/, '') : p.slice(0, Math.max(2, p.length - 1))))
      const odd = { vertex: 'vertices', freeze: 'froze' }[w]
      if (!stem.every((p) => s.toLowerCase().includes(p)) && !(odd && s.includes(odd))) fail(`${at}: câu không có từ này: "${s}"`)
    }
    const [uk, us] = Object.hasOwn(IPA, w) ? IPA[w] : []
    if (uk) e.ipa = uk
    else fail(`${at}: thiếu phiên âm`)
    if (us && us !== uk) e.us = us
    entries.push(e)
  }
}
// Câu cho cụm: lấy câu có nguyên văn cụm trong cả bộ.
const all = entries.flatMap((e) => e.x.map(([s]) => s))
// Câu soạn riêng cho cụm (cau-cum.txt), chỉ dùng khi không câu ví dụ nào chứa cụm.
const extra = readFileSync(join(DIR, 'cau-cum.txt'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && l[0] !== '#')
for (const s of extra) if (!/^["A-Z0-9].*[.?!]$/.test(s) || /[à-ỹđ]/i.test(s)) fail(`cau-cum.txt: câu lỗi "${s}"`)
if (new Set(extra).size !== extra.length) fail('cau-cum.txt: có câu lặp')
const used = new Set()
let said = 0, phrases = 0
for (const e of entries) for (const p of e.k ?? []) {
  phrases++
  const re = new RegExp(`(^|[^a-z-])${p[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z-])`, 'i')
  const s = all.find((s) => re.test(s)) ?? extra.find((s) => re.test(s))
  if (s) used.add(s)
  if (s) p.push(s), said++
}
for (const s of extra) if (!used.has(s)) console.log(`Câu thừa, không cụm nào dùng: ${s}`)
if (process.argv.includes('--thieu-ipa')) { console.log(JSON.stringify(entries.filter((e) => !e.ipa).map((e) => e.w))); process.exit(0) }
if (process.argv.includes('--tu')) { console.log(JSON.stringify(entries.map((e) => e.w))); process.exit(0) }
if (problems.length) { console.error(problems.map((p) => `LỖI ${p}`).join('\n')); process.exit(1) }
for (const t of topics) t.n = entries.filter((e) => e.t === t.id).length
mkdirSync(DATA, { recursive: true })
writeFileSync(join(DATA, 'it.json'), JSON.stringify({ groups: GROUPS, topics, entries }))
const has = (key) => entries.filter((e) => e[key]).length
console.log(`Bộ CNTT: ${entries.length} từ, ${topics.length} chủ đề, ${phrases} cụm (${said} cụm có câu), họ từ ${has('f')}, dễ nhầm ${entries.filter((e) => e.c || e.ct).length}, ngữ pháp ${has('g')}, câu ví dụ ${all.length}`)
