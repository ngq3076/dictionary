// Chặn đưa lên mạng chữ chưa rõ giấy phép: mọi nghĩa, câu, cụm trong kho/ phải có trong tệp soạn tay. Chạy sau xuat-kho.mjs.
import fs from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const HERE = dirname(fileURLToPath(import.meta.url)), B = HERE + '/', K = join(HERE, '..', 'kho') + '/'
const hand=[...fs.readdirSync(B),...fs.readdirSync(B+'it').map(f=>'it/'+f)].filter(f=>/\.vi\.(txt|json)$/.test(f)||['families.json','topics.seed.json'].includes(f)).map(f=>fs.readFileSync(B+f,'utf8')).join('\n').replace(/\\"/g,'"')
// Mẹo do máy ghép cho cặp gần giống, không lấy từ nguồn nào.
const MAY = /^Hai từ (đọc giống nhau|viết chỉ lệch)/
const miss={},n={}
const chk=(k,s,w)=>{if(typeof s!=='string'||!s)return;n[k]=(n[k]??0)+1;if(!hand.includes(s)&&!MAY.test(s))(miss[k]??=[]).push(w+': '+s)}
let ent=0,dich=[]
const VI=/[ăâđêôơưàảãạằẳẵặắầẩẫậấèẻẽẹềểễệếìỉĩịòỏõọồổỗộốờởỡợớùủũụừửữựứỳỷỹỵý]/i
const cau=(s,w)=>{chk('câu',s,w);if(VI.test(s))dich.push(w+': '+s)}
for(const f of [...fs.readdirSync(K+'k').map(f=>'k/'+f),...fs.readdirSync(K+'it').filter(f=>!f.startsWith('tra')).map(f=>'it/'+f)])for(const e of JSON.parse(fs.readFileSync(K+f))){ent++
 e.m.forEach(([p,l])=>l.forEach(s=>chk('m',s,e.w)));e.x.forEach(s=>cau(typeof s=='string'?s:s[0],e.w));(e.y??[]).forEach(([,s])=>cau(s,e.w));Object.values(e.kx??{}).forEach(s=>cau(s,e.w));(e.f??[]).forEach(r=>chk('f',r[2],e.w))
 const deep=(k,v)=>Array.isArray(v)?v.forEach(q=>deep(k,q)):v&&typeof v=='object'?Object.values(v).forEach(q=>deep(k,q)):/[à-ỹđ]/i.test(v)&&chk(k,v,e.w)
 for(const k of ['c','p','k','kx','y','n','g','e','o','v','s','u'])if(e[k])deep(k,e[k])}
if (dich.length) { console.error(`LỖI: câu ví dụ còn tiếng Việt: ${dich.slice(0, 5).join(' / ')}`); process.exit(1) }
const bad = Object.entries(miss)
for (const [k, list] of bad) console.error(`LỖI trường ${k}: ${list.length} chuỗi không có trong tệp soạn tay, ví dụ ${list.slice(0, 5).join(' / ')}`)
if (bad.length) process.exit(1)
console.log(`OK: ${ent} từ, ${Object.values(n).reduce((a, b) => a + b, 0)} chuỗi đều có trong tệp soạn tay, câu ví dụ chỉ có tiếng Anh`)
