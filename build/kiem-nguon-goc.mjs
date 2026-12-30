// Chặn đưa lên mạng chữ chưa rõ giấy phép: mọi nghĩa, câu, cụm trong kho/ phải có trong tệp soạn tay. Chạy sau xuat-kho.mjs.
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = dirname(fileURLToPath(import.meta.url)), B = HERE + '/', K = join(HERE, '..', 'kho') + '/'
const hand=fs.readdirSync(B).filter(f=>/\.vi\.(txt|json)$/.test(f)||['families.json','topics.seed.json'].includes(f)).map(f=>fs.readFileSync(B+f,'utf8')).join('\n').replace(/\\"/g,'"')
// Mẹo do máy ghép cho cặp gần giống, không lấy từ nguồn nào.
const MAY = /^Hai từ (đọc giống nhau|viết chỉ lệch)/
const miss={},n={}
const chk=(k,s,w)=>{if(typeof s!=='string'||!s)return;n[k]=(n[k]??0)+1;if(!hand.includes(s)&&!MAY.test(s))(miss[k]??=[]).push(w+': '+s)}
let ent=0
for(const f of fs.readdirSync(K+'k'))for(const e of JSON.parse(fs.readFileSync(K+'k/'+f))){ent++
 e.m.forEach(([p,l])=>l.forEach(s=>chk('m',s,e.w)));e.x.forEach(([en,vi])=>{chk('x-en',en,e.w);chk('x-vi',vi,e.w)});(e.f??[]).forEach(r=>chk('f',r[2],e.w))
 const deep=(k,v)=>Array.isArray(v)?v.forEach(q=>deep(k,q)):v&&typeof v=='object'?Object.values(v).forEach(q=>deep(k,q)):/[à-ỹđ]/i.test(v)&&chk(k,v,e.w)
 for(const k of ['c','p','k','kx','y','n','g','e','o','v','s','u'])if(e[k])deep(k,e[k])}
const bad = Object.entries(miss)
for (const [k, list] of bad) console.error(`LỖI trường ${k}: ${list.length} chuỗi không có trong tệp soạn tay, ví dụ ${list.slice(0, 5).join(' / ')}`)
if (bad.length) process.exit(1)
console.log(`OK: ${ent} từ, ${Object.values(n).reduce((a, b) => a + b, 0)} chuỗi đều có trong tệp soạn tay`)
