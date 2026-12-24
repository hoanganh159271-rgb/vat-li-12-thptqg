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
const head=(p,i)=>`<div class="ps-label"><b>${e(label(p,i))}</b><small>${fmt(p.items[i][1])} điểm</small></div>`;
const prompt=(p,i)=>`<p class="ps-prompt">${e(p.items[i][0])}</p>`;
const criteria=(p,i)=>p.items[i][2].map(([title,pts,why])=>`<div class="ps-criterion"><strong>${e(title)}</strong><b>${fmt(pts)} đ</b><p>${e(why)}</p></div>`).join('');
const outline=(p,i)=>'<ol class="ps-plan">'+p.plans[i].map(x=>'<li>'+e(x)+'</li>').join('')+'</ol>';
function sample(p,i){
 const main=p.samples[i],long=p.originals?.[i];
 return `<div class="ps-mtitle"><strong>${p.items[i][1]>=2?'Bản luyện viết':'Trả lời tham khảo'}</strong><small>Khoảng ${lengths(main)} chữ</small></div>${text(main)}
 ${long?`<div class="ps-long"><div class="ps-mtitle"><strong>Bản dài trong tài liệu</strong><small>Khoảng ${lengths(long)} chữ</small></div><small>Đọc để học cách triển khai ý. Bản chép có chỉnh lỗi trình bày. Những lời dẫn và tên tác giả trong bài mẫu được giữ theo bản in, chưa đối chiếu hết với văn bản gốc. Khi thi, chỉ trích dẫn nếu bạn chắc nguồn.</small>${text(long)}</div>`:''}`
}
function block(p,k,i){
 if(k==='doc')return (passage(p,i)?text(passage(p,i)):'')+prompt(p,i);
 return prompt(p,i)+(k==='dan'?outline(p,i):k==='mau'?sample(p,i):criteria(p,i))
}
function contents(p,k,focus=null){
 return (k==='doc'&&p.text?.trim()?`<section class="ps-source"><h3>Ngữ liệu</h3>${text(p.text)}</section>`:'')+p.items.map((q,i)=>{
 if(focus!==null&&focus!==i)return '';
 const intro=full(p)&&[0,5].includes(i)?`<h3 class="ps-sec">${i===0?'I. Đọc hiểu':'II. Viết'} · ${fmt(p.items.slice(i,i?undefined:5).reduce((t,x)=>t+x[1],0))} điểm</h3>`:'';
 return intro+`<section class="ps-q">${head(p,i)}${block(p,k,i)}</section>`
 }).join('')
}
let filter='all',query='';
function tiles(s){
 const q=fold(query.trim());
 const list=[...papers].sort((a,b)=>Number(full(b))-Number(full(a))).filter(p=>(filter==='all'||kind(p)===filter)&&(!q||fold([p.title,p.source,p.text,...(p.extra||[]),...p.items.map(i=>i[0])].join(' ')).includes(q)));
 return list.map(p=>{
 const count=s.results.filter(r=>get(r.id)?.id===p.id).length;
 const busy=s.test&&get(s.test.id)?.id===p.id;
 return `<article class="ps-card ps-${kind(p)}">
 <div><span class="ps-tag">${full(p)?(p.minutes||120)+' phút':fmt(sum(p))+' điểm'}</span><small>${busy?'Đang làm':count?'Đã nộp '+count+' lần':p.items.length+' câu'}</small></div>
 <h3><a href="${url(p)}">${e(p.title)}</a></h3><p>${e(p.source)}</p>
 <div class="ps-links"><a href="${url(p)}" aria-label="Xem đề ${e(p.title)}">Xem đề →</a><a href="${url(p,'cham')}">Chấm</a><a href="${url(p,'dan')}">Dàn ý</a><a href="${url(p,'mau')}">Mẫu</a></div></article>`
 }).join('')||'<p>Chưa tìm thấy đề phù hợp. Thử tên tác phẩm hoặc tên tỉnh.</p>'
}
function catalog(s){
 return `<div class="ps"><div class="ps-banner"><div><span class="veye">ĐỀ THI VÀ BÀI LUYỆN</span><h2>Kho đề Ngữ văn</h2><p>${papers.filter(full).length} đề 10 điểm và ${papers.filter(p=>!full(p)).length} bài luyện từng phần. Mở từng đề để xem hướng dẫn chấm, dàn ý và bài mẫu.</p></div></div>
 <div class="ps-controls"><div class="vchips">${Object.entries(typeName).filter(([id])=>id==='all'||papers.some(p=>id===kind(p))).map(([id,name])=>`<button class="vb ${filter===id?'on':''}" data-v="psfilter" data-which="${id}" aria-pressed="${filter===id}">${name}</button>`).join('')}</div><input id="ps-search" type="search" aria-label="Tìm đề" value="${e(query)}" placeholder="Tìm tên đề, tỉnh, tác giả…"></div>
 <div class="ps-grid" id="ps-cards" aria-live="polite">${tiles(s)}</div></div>`
}
function view(route,s){
 const [,id,key,number]=route.split('-');
 if(!id||!papers.some(p=>p.id===id))return catalog(s);
 const p=get(id),k=Object.hasOwn(pages,key)?key:'doc';
 const focus=Number.isInteger(+number)&&+number>0&&+number<=p.items.length&&k!=='doc'?+number-1:null;
 const taking=s.test&&get(s.test.id)?.id===id;
 const lock=taking&&k!=='doc';
 const controls=full(p)?(s.test?`<button class="vb primary" data-v="tab" data-which="test">${taking?'Tiếp tục thi':'Về đề đang làm'} →</button>`:`<button class="vb primary" data-v="psstart" data-which="${id}">Thi thử ${p.minutes||120} phút</button>`):'';
 return `<div class="ps"><div class="vhead"><a class="vb link" href="${url()}">← Kho đề</a><div class="vactions">${!taking?'<button class="vb" data-v="psprint">In / lưu PDF</button>':''}${controls}</div></div>
 <article class="ps-sheet"><div class="ps-top"><span class="veye">${e(p.source)}</span><h2>${e(p.title)}</h2><b>${nfo(p)}</b></div>
 <nav class="ps-tabs" aria-label="Nội dung của đề">${Object.entries(pages).map(([t,n])=>`<a href="${url(p,t)}" ${k===t?'aria-current="page"':''}>${n}</a>`).join('')}</nav>
 <div class="ps-paper">${lock?'<p class="vcaution">Bạn đang thi đề này. Hãy nộp bài để mở phần đối chiếu.</p>':`<p class="ps-note">${e(p.note)}</p>${k==='cham'?'<p class="ps-note">Điểm ghi bên cạnh từng tiêu chí là mức tối đa. Chấp nhận cách diễn đạt khác có căn cứ và đúng yêu cầu.</p>':''}
 ${k!=='doc'&&p.items.length>1?`<nav class="ps-jump" aria-label="Chọn câu"><a href="${url(p,k)}" ${focus===null?'aria-current="true"':''}>Tất cả</a>${p.items.map((x,i)=>`<a href="${url(p,k)+'-'+(i+1)}" ${focus===i?'aria-current="true"':''}>${e(label(p,i))}</a>`).join('')}</nav>`:''}
 ${contents(p,k,focus)}`}</div></article>
 <div class="ps-bottom"><a class="vb" href="${url()}">← Kho đề</a>${k==='mau'?`<a class="vb primary" href="${url(p)}">Đọc lại đề ↑</a>`:`<a class="vb primary" href="${url(p,Object.keys(pages)[Object.keys(pages).indexOf(k)+1])}">${Object.values(pages)[Object.keys(pages).indexOf(k)+1]} →</a>`}</div></div>`
}
function print(route){
 const p=get(route.split('-')[1]),box=document.createElement('section');
 box.id='ps-print';box.className='van ps';
 box.innerHTML=`<h1>${e(p.title)}</h1><p>${e(p.source)} · ${nfo(p)}</p><p>${e(p.note)}</p>`+Object.entries(pages).map(([k,name])=>`<div class="ps-part"><h2>${name}</h2>${contents(p,k)}</div>`).join('');
 document.body.append(box);try{window.print()}finally{box.remove()}
}
window.VanShelf={get,full,view,url,label,outline,passage,print,
 change(id,el,s){filter=id;el.querySelectorAll('[data-v="psfilter"]').forEach(b=>{const active=b.dataset.which===id;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)});el.querySelector('#ps-cards').innerHTML=tiles(s)},
 search(t,el,s){query=t;el.querySelector('#ps-cards').innerHTML=tiles(s)}};
})();
