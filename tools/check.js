global.window={};for(const f of ['tricks','mechanics','more','variants'])require(__dirname+'/../src/'+f+'.js');const {TRICKS:T,VARIANTS:V,CATS,VID,TURN,CUE}=window,SRC={...require('./sources.js'),gpt:1};
const A=[...T,...V],ids=new Set();for(const t of A){if(ids.has(t.id))console.log('DUP',t.id);ids.add(t.id)}
for(const t of A){t.pre.forEach(p=>ids.has(p)||console.log('bad pre',t.id,p));(t.src||[]).forEach(s=>SRC[s]||console.log('bad src',t.id,s));if(!CATS.some(c=>c.id===t.c))console.log('cat',t.id);if(!t.s?.length||!t.t?.length||!t.f?.length||!t.d||!t.what)console.log('thin',t.id);window.sizeOf(t)}
for(const k of [...Object.keys(VID),...Object.keys(TURN),...Object.keys(CUE)])ids.has(k)||console.log('unknown key',k);
const M=new Map(A.map(t=>[t.id,t])),seen=new Set(),cy=(i,p)=>{if(p.includes(i)){console.log('cycle',p,i);return}if(seen.has(i))return;M.get(i).pre.forEach(x=>cy(x,[...p,i]));seen.add(i)};A.forEach(t=>cy(t.id,[]));
console.log('base',T.length,'variants',V.length,'total',A.length,'| no source',T.filter(t=>!(t.src||[]).length).length,'| no m',T.filter(t=>!t.m).map(t=>t.id).join(),'| no video',T.filter(t=>!t.v.length&&!VID[t.id]).length)
const bad=A.flatMap(t=>t.v).filter(v=>!/youtube|braille|skatedeluxe/.test(v[1]));console.log('non-tutorial links',bad.length)
