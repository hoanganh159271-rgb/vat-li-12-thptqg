(()=>{
'use strict';
const papers=window.VAN_PAPERS||[];
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=x=>Number(x).toLocaleString('vi-VN',{maximumFractionDigits:2});
const sum=p=>p.items.reduce((s,t)=>s+t[1],0), full=p=>sum(p)===10&&p.items.length>=6;
const kind=p=>full(p)?(p.items.length===7?'full':'more'):'part';
const label=(p,i)=>p.labels?.[i]||(i<5?'I.'+(i+1):'II.'+(i-4));
const get=id=>papers.find(p=>p.id===id)||papers.find(p=>p.id==='sach');
const url=(p,k)=>(window.VAN_PUBLIC?'#de':'#van/de')+(p?'-'+p.id:'')+(k&&k!=='doc'?'-'+k:'');
const fold=s=>String(s).normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
const lengths=s=>s.trim().split(/\s+/).filter(Boolean).length;
const typeName={all:'Tất cả',full:'Đề 7 câu',more:'Đề 6 câu',part:'Luyện từng phần'};
const pages={doc:'Đề bài',cham:'Hướng dẫn chấm',dan:'Dàn ý',mau:'Bài mẫu'};
const nfo=p=>p.items.length+' câu · '+fmt(sum(p))+' điểm'+(full(p)?' · '+(p.minutes||120)+' phút':'');
const text=t=>`<div class="vtext">${e(t)}</div>`;
const passage=(p,i)=>p.extra?.[i]?.trim()||'';
const head=(p,i,s,printing)=>`<div class="ps-label"><b>${e(label(p,i))}</b><small>${fmt(p.items[i][1])} điểm</small>${printing||s?.test&&(s.test.id||'sach')===p.id?'':VanLab.star(p.id+'.'+i,s?.lab?.[p.id+'.'+i]?.pin)}</div>`;
const prompt=(p,i)=>`<p class="ps-prompt vs-prompt">${VanStudy.cueWords(p.items[i][0])}</p>`;
const outline=VanStudy.outline;
const focused=(p,k,i)=>i!=null&&p.items.length>1?url(p)+'-'+k+'-'+(i==='dh'?'dh':i+1):url(p,k);
function crossLinks(p,k,i){
 return `<div class="vs-cross"><a href="${VanLab.path(p,i)}">${VanStudy.icon("write",16)} Viết thử</a>${Object.entries(pages).filter(([t])=>t!=='doc'&&t!==k).map(([t,n])=>`<a href="${focused(p,t,i)}">${VanStudy.icon(t,16)} ${n}</a>`).join('')}</div>`
}
function block(p,k,i,printing,s){
 const taking=s?.test&&(s.test.id||'sach')===p.id;
 if(k==='doc')return (passage(p,i)?text(passage(p,i)):'')+prompt(p,i)+(printing||taking?'':VanGuide.guide(p,i));
 const data=k==='dan'?outline(p,i):k==='mau'?VanStudy.resultText(p,i):VanStudy.criteria(p,i);
 const original=!printing?`<details class="vs-origin"><summary>Đọc lại ngữ liệu</summary><div class="vbody">${passage(p,i)?text(passage(p,i)):''}${text(p.text)}</div></details>`:'';
 return prompt(p,i)+original+(k==='dan'?VanGuide.guide(p,i,true):'')+data+(k==='cham'&&!printing?VanGuide.guide(p,i)+VanLab.warning(p,i):'')+(k==='dan'&&!printing?VanLab.warning(p,i):'')+(k==='dan'&&!printing?VanStudy.quiz(p,i,s):'')
}
function contents(p,k,focus=null,s=null,printing=false){
 return (k==='doc'&&p.text?.trim()?`<section class="ps-source"><h3>Ngữ liệu</h3>${text(p.text)}</section>`:'')+p.items.map((q,i)=>{
 if(focus==='dh'?i>=5:focus!==null&&focus!==i)return '';
 const intro=full(p)&&[0,5].includes(i)?`<h3 class="ps-sec">${i===0?'I. Đọc hiểu':'II. Viết'} · ${fmt(p.items.slice(i,i?undefined:5).reduce((t,x)=>t+x[1],0))} điểm</h3>`:'';
 return intro+`<section class="ps-q">${head(p,i,s,printing)}${block(p,k,i,printing,s)}${printing||(s?.test&&(s.test.id||'sach')===p.id)?'':crossLinks(p,k,i)}</section>`
 }).join('')
}
let filter='all',query='';
const index=new Map();
function indexed(p){if(!index.has(p.id))index.set(p.id,fold([p.title,p.source,p.text,VanGenres.paperText(p),...(p.extra||[]),...p.items.map(i=>i[0])].join(' ')));return index.get(p.id)}
function tiles(s){
 const q=fold(query.trim());
 const list=[...papers].sort((a,b)=>Number(full(b))-Number(full(a))).filter(p=>(filter==='all'||kind(p)===filter)&&(!q||indexed(p).includes(q)));
 return list.map(p=>{
 const count=s.results.filter(r=>get(r.id)?.id===p.id).length;
 const busy=s.test&&get(s.test.id)?.id===p.id;
 return `<article class="ps-card ps-${kind(p)}">
 <a tabindex="-1" aria-hidden="true" class="vs-cover" href="${url(p)}">${VanScene(p.id)}</a><div><span class="ps-tag">${full(p)?(p.minutes||120)+' phút':fmt(sum(p))+' điểm'}</span><small>${busy?'Đang làm':count?'Đã nộp '+count+' lần':p.items.length+' câu'}</small></div>
 <h3><a href="${url(p)}">${e(p.title)}</a></h3><p>${e(p.source)}</p>
 ${VanGenres.summary(p,s)}<div class="ps-links"><a href="${url(p)}" aria-label="Xem đề ${e(p.title)}">Xem đề →</a><a href="${url(p,'cham')}">Chấm</a><a href="${url(p,'dan')}">Dàn ý</a><a href="${url(p,'mau')}">Mẫu</a></div></article>`
 }).join('')||'<p>Chưa tìm thấy đề phù hợp. Thử tên tác phẩm hoặc tên tỉnh.</p>'
}
function catalog(s){
 return `<div class="ps"><div class="ps-banner"><div><span class="veye">ĐỀ THI VÀ BÀI LUYỆN</span><h2>Kho đề Ngữ văn</h2><p>${papers.filter(full).length} đề 10 điểm và ${papers.filter(p=>!full(p)).length} bài luyện từng phần. Chọn một phần để tìm theo thể loại và khía cạnh, hoặc mở trọn đề bên dưới.</p><div class="vl-banner-actions"><a class="vb primary" href="${url()}-luyen">${VanStudy.icon("write")} Luyện từng câu</a>${VanStudy.memoryBanner(s)}</div></div></div>
 ${VanGenres.switcher()}<div class="ps-controls"><div class="vchips">${Object.entries(typeName).filter(([id])=>id==='all'||papers.some(p=>id===kind(p))).map(([id,name])=>`<button class="vb ${filter===id?'on':''}" data-v="psfilter" data-which="${id}" aria-pressed="${filter===id}">${name}</button>`).join('')}</div><input id="ps-search" type="search" aria-label="Tìm đề" value="${e(query)}" placeholder="Tìm tác phẩm, tỉnh, dạng bài…"></div>
 <div class="ps-grid" id="ps-cards" aria-live="polite">${tiles(s)}</div></div>`
}
function view(route,s){
 if(VanGenres.isGroup(route))return VanGenres.browse(route,s);
 if(route==='de-on')return VanStudy.deck(s);
 if(route.split('-')[1]==='luyen')return VanLab.bank(route,s);
 if(route.split('-')[2]==='luyen')return VanLab.practice(route,s);
 const [,id,key,number]=route.split('-');
 if(!id||!papers.some(p=>p.id===id))return catalog(s);
 const p=get(id),k=Object.hasOwn(pages,key)?key:'doc';
 const focus=number==='dh'&&VanGenres.hasReading(p)?'dh':Number.isInteger(+number)&&+number>0&&+number<=p.items.length?+number-1:null;
 const taking=s.test&&get(s.test.id)?.id===id;
 const lock=taking&&k!=='doc';
 const controls=full(p)?(s.test?`<button class="vb primary" data-v="tab" data-which="test">${taking?'Tiếp tục thi':'Về đề đang làm'} →</button>`:`<button class="vb primary" data-v="psstart" data-which="${id}">Thi thử ${p.minutes||120} phút</button>`):'';
 return `<div class="ps"><div class="vhead"><a class="vb link" href="${url()}">← Kho đề</a><div class="vactions">${!taking?'<button class="vb" data-v="psprint">In / lưu PDF</button>':''}${k==='cham'&&!taking?'<button class="vb" data-v="psrubric">In riêng đáp án</button>':''}${controls}</div></div>
 <article class="ps-sheet"><div class="ps-top"><div><span class="veye">${nfo(p)}</span><h2>${e(p.title)}</h2><p>${e(p.source)}</p></div><div class="vs-header-image">${VanScene(p.id)}</div></div>
 <nav class="ps-tabs" aria-label="Nội dung của đề">${Object.entries(pages).map(([t,n])=>`<a href="${focused(p,t,focus)}" ${k===t?'aria-current="page"':''}>${VanStudy.icon(t)}${n}</a>`).join('')}</nav>
 <div class="ps-paper">${lock?'<p class="vcaution">Bạn đang thi đề này. Hãy nộp bài để mở phần đối chiếu.</p>':`${focus!==null?VanGenres.context(p,focus==='dh'?0:focus,s):''}${taking?'':'<details class="vs-info"><summary>Nguồn và cách tính điểm</summary><div class="vbody">'+VanGuide.source(p)+'</div></details>'}
 ${(k!=='doc'||focus!==null)&&p.items.length>1?`<nav class="ps-jump" aria-label="Chọn câu"><a href="${url(p,k)}" ${focus===null?'aria-current="true"':''}>Tất cả</a>${VanGenres.hasReading(p)&&p.items.length>5?`<a href="${focused(p,k,'dh')}" ${focus==='dh'?'aria-current="true"':''}>Đọc hiểu</a>`:''}${p.items.map((x,i)=>`<a href="${focused(p,k,i)}" ${focus===i?'aria-current="true"':''}>${e(label(p,i))}</a>`).join('')}</nav>`:''}
 ${k==='cham'?'<small class="vs-disclaimer">Thang điểm tham khảo cho đề này. Chọn mức đạt được trong cột Tự chấm. Các phần viết có thể triển khai theo hướng khác nếu thuyết phục.</small>':''}${contents(p,k,focus,s)}`}</div></article>
 <div class="ps-bottom"><a class="vb" href="${url()}">← Kho đề</a>${k==='mau'?`<a class="vb primary" href="${focused(p,'doc',focus)}">Đọc lại đề ↑</a>`:`<a class="vb primary" href="${focused(p,Object.keys(pages)[Object.keys(pages).indexOf(k)+1],focus)}">${Object.values(pages)[Object.keys(pages).indexOf(k)+1]} →</a>`}</div></div>`
}
function print(route,onlyRubric=false){
 const p=get(route.split('-')[1]),box=document.createElement('section');
 box.id='ps-print';box.className='van ps';
 box.innerHTML=onlyRubric?VanGuide.printKey(p):`<h1>${e(p.title)}</h1><p>${e(p.source)} · ${nfo(p)}</p><p>${e(p.note)}</p><p>Thang điểm tham khảo · Chấp nhận cách diễn đạt tương đương, có căn cứ. Câu sai hoặc bỏ trống được 0 điểm.</p>`+Object.entries(pages).map(([k,name])=>`<div class="ps-part"><h2>${name}</h2>${contents(p,k,null,null,true)}</div>`).join('');
 box.querySelectorAll("details").forEach(el=>el.open=true);document.body.append(box);try{window.print()}finally{box.remove()}
}
window.VanShelf={get,full,view,url,label,outline,passage,print,
 change(id,el,s){filter=id;el.querySelectorAll('[data-v="psfilter"]').forEach(b=>{const active=b.dataset.which===id;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)});el.querySelector('#ps-cards').innerHTML=tiles(s)},
 search(t,el,s){query=t;el.querySelector('#ps-cards').innerHTML=tiles(s)}};
})();
