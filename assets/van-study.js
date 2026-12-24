(()=>{
'use strict';
const e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
const lookup=(p,i)=>window.VAN_MAPS[p.id]?.[i];
const key=(p,i)=>p.id+'.'+i;
const len=t=>t.trim().split(/\s+/).length;
const date=t=>new Date(t).toLocaleDateString('vi-VN',{day:'numeric',month:'numeric',year:'numeric'});
const symbols={
 eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15.5 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0',
 search:'M21 21l-5-5M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0',
 write:'M4 20l2-6L17 3l4 4L10 18l-6 2Zm10-14 4 4M5 14l5 5M14 20h7',
 fold:'M6 6l6 6 6-6M6 13l6 6 6-6',
 cards:'M5 8h16v13H5zM2 16V4h15M10 13h6M10 17h4',
 next:'M4 12h16M14 6l6 6-6 6',hint:'M8 17v-2a7 7 0 1 1 8 0v2ZM9 21h6',
 doc:'M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6',
 cham:'M4 7l2 2 3-4m-5 11 2 2 3-4M13 7h7M13 16h7',
 dan:'M3 4h6v5H3zM6 9v10h6M6 13h6M13 10h8v5h-8zM13 17h8v5h-8z',
 mau:'M4 20l2-6L17 3l4 4L10 18l-6 2Zm10-14 4 4M5 14l5 5M14 20h7'
};
const icon=(id,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[id]}"/></svg>`;
const button=(action,txt,attrs='')=>`<button type="button" data-v="study" data-study="${action}" ${attrs}>${txt}</button>`;
function marked(txt,marks=[]){
 const spans=marks.map(m=>[txt.indexOf(m),m.length]).filter(([i,n])=>i>=0&&n>0).sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
 let pos=0,html='';
 for(const [i,n] of spans){if(i<pos)continue;html+=e(txt.slice(pos,i))+'<mark>'+e(txt.slice(i,i+n))+'</mark>';pos=i+n}
 return html+e(txt.slice(pos))
}
function cueWords(t){
 const m=t.match(/(?<![\p{L}\p{N}])(?:[Vv]iết (?:một )?(?:đoạn|bài) văn|[Pp]hân tích|[Gg]iải thích|[Nn]hận xét|[Cc]hỉ ra|[Tt]rình bày|[Nn]êu|[Ss]o sánh|[Ll]í giải|[Vv]ì sao|[Ll]àm rõ|[Kk]hoảng \d+ (?:chữ|dòng))|[Đđ]ánh giá|[Đđ]ồng tình|[Xx]ác định/gu)||[];
 return marked(t,[...new Set(m)].slice(0,3))
}
function flow(m){
 if(!m)return '';
 return `<div class="vs-flow" aria-label="Sơ đồ gợi nhớ">${m.steps.map((x,i)=>`${i?icon('next'):''}<div><span>${icon(['eye','search','write'][i],20)}</span><b>${e(x)}</b></div>`).join('')}</div>`
}
function structure(m,items,mode=''){
 const body=items.map((t,j)=>{
 const phase=m?.phases?.[j],title=m?.heads?.[j];
 const label=phase&&phase!==m.phases[j-1]?`<h4 class="vs-phase"> ${e(phase)} ${mode==='doan'?'đoạn':'bài'}</h4>`:'';
 return label+`<div class="vs-point"><span class="vs-no">${j+1}</span><div>${title?`<strong>${e(title)}</strong>`:''}<p class="vs-explain">${e(label?t.replace(/^(?:Mở|Thân|Kết) (?:đoạn|bài)\.\s+/i,''):t)}</p></div></div>`
 }).join('');
 return `<section class="vs-branch"><div class="vs-bar"><b>${icon('dan')} Dàn ý chi tiết</b>${button('fold','Thu gọn','aria-expanded="true"')}</div><div class="ps-plan">${body}</div></section>`
}
function outline(p,i){
 const m=lookup(p,i);
 return flow(m)+structure(m,p.plans[i],p.items[i][1]===2?'doan':'bai')
}
function visualSample(t,m){
 return `<div class="vs-essay"><div class="vs-bar"><b>${icon('write')} Cụm từ đáng chú ý</b>${button('highlight','Tắt tô sáng','aria-pressed="true"')}</div><div class="vtext">${marked(t,m?.marks)}</div></div>`
}
function resultText(p,i){
 const t=p.samples[i],full=p.originals?.[i];
 const html=full?`<details class="ps-long"><summary>Bản trong tài liệu · ${len(full)} chữ</summary><div class="vbody"><small>Bản này giữ cách triển khai và lời dẫn trong tài liệu. Khi viết, hãy bám dung lượng đề yêu cầu và chỉ dùng những trích dẫn đã kiểm chứng.</small><div class="vtext">${e(full).replace(/\[([^\]\n]{1,42})\]/g,'<strong>[$1]</strong>')}</div></div></details>`:'';
 return `<div class="ps-mtitle"><strong>${p.items[i][1]>=2?'Bản luyện viết':'Trả lời tham khảo'}</strong><small>Khoảng ${len(t)} chữ</small></div>${visualSample(t,lookup(p,i))}${html}`
}
const criteria=(p,i)=>{
 const [,pts,list]=p.items[i];
 return `<div class="vs-rubric" data-qid="${key(p,i)}"><div class="vs-bar"><b>${icon('cham')} Đối chiếu từng ý</b><output aria-live="polite">0 / ${fmt(pts)} điểm</output></div>
 <div class="vs-meter">${list.map(([,v])=>`<i style="flex:${v}"></i>`).join('')}</div>
 <small class="vs-screen">Đánh dấu ý đã viết đủ. Tổng này giúp bạn tự rà bài.</small>
 ${list.map(([title,v,why],j)=>`<div class="ps-criterion"><label><input type="checkbox" data-vscore="${v}"><strong>${e(title)}</strong><b>${fmt(v)} đ</b></label><p>${e(why)}</p></div>`).join('')}</div>`
};
function scheduleInfo(id,s){
 const r=s?.memory?.[id];
 if(!r)return '';
 if(!r.next)return 'Đã ôn đủ 4 mốc';
 return r.next<=Date.now()?'Đến lượt ôn':'Ôn lại ngày '+date(r.next)
}
function question(id,m,s,deck=false){
 return `<div class="vs-question" data-memory="${id}"><div class="vs-bar"><b>${icon('hint')} Thử nhớ lại</b><small role="status">${scheduleInfo(id,s)}</small></div>
 <p>${e(m.cue)}</p><details><summary>Xem đáp án</summary><div class="vbody"><p>${e(m.answer)}</p>
 <div class="vs-actions">${button('again','Cần ôn thêm')}${button('known','Đã nhớ ✓')}</div></div></details></div>`
}
function memoryList(s){
 const list=[];
 for(const p of window.VAN_PAPERS){
 if(s.test&&(s.test.id||'sach')===p.id)continue;
 for(let i=0;i<p.items.length;i++){
 const id=key(p,i),m=lookup(p,i),record=s.memory?.[id];
 if(m)list.push({id,p,i,m,record});
 }}
 return list.sort((a,b)=>(a.record?.next??Infinity)-(b.record?.next??Infinity))
}
const reviewLink=()=>window.VanShelf.url()+'-on';
function memoryBanner(s){
 const n=memoryList(s).filter(a=>a.record?.next&&a.record.next<=Date.now()).length;
 return `<a class="vs-memory-btn" href="${reviewLink()}">${icon('cards')} Ôn bằng thẻ${n?' · '+n+' đến hạn':''} ${icon('next',16)}</a>`
}
let deckQueue=[],deckFilter='mix',completed=0;
function cardContent(s){
 const list=memoryList(s);
 const entry=list.find(x=>x.id===deckQueue[0]);
 if(!entry)return `<div class="vs-end"><h3>${completed?'Đã ôn '+completed+' thẻ':'Chưa có thẻ đến hạn'}</h3><p>${completed?'Bạn có thể học thêm một lượt hoặc quay lại kho đề.':'Đánh dấu thẻ sau khi trả lời để lên lịch ôn.'}</p>${button('mix','Ôn 5 thẻ khác')}</div>`;
 const {p,i,m,id}=entry;
 return `<div class="vs-studycard"><div class="vs-cardheader"><span>Thẻ ${completed+1} / ${completed+deckQueue.length}</span><a href="${VanShelf.url(p,'dan')+'-'+(i+1)}">Xem dàn ý ↗</a></div>
 <div class="vs-subject">${VanScene(p.id)}<div><small>${e(VanShelf.label(p,i))}</small><h3>${e(p.title)}</h3></div></div>
 ${question(id,m,s,true)}<details class="vs-reviewhint"><summary>Gợi ý bằng sơ đồ</summary>${flow(m)}</details></div>`
}
function choose(s,mode){
 deckFilter=mode;
 const list=memoryList(s),due=list.filter(({record:r})=>r?.next&&r.next<=Date.now()),other=list.filter(x=>!x.record);
 const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 completed=0;
 deckQueue=(mode==='due'?due:[...due,...shuffle(other),...shuffle(list.filter(x=>!!x.record&&!due.includes(x)))]).slice(0,5).map(r=>r.id)
}
function deck(s){
 const total=memoryList(s),due=total.filter(({record:r})=>r?.next&&r.next<=Date.now()).length;
 choose(s,due?'due':'mix');
 return `<section class="ps vs-deck"><a class="vb link" href="${VanShelf.url()}">← Kho đề</a><h2>Ôn bằng thẻ</h2><p>Tự trả lời trước khi lật thẻ. Chọn “Đã nhớ” để ôn sau 1, 3, 7 rồi 14 ngày. Chọn “Cần ôn thêm” để gặp lại câu đó vào ngày mai.</p>
 <div class="vs-actions">${button('mix','5 thẻ tổng hợp','aria-pressed="'+(deckFilter==='mix')+'"')}${button('due','Thẻ đến hạn','aria-pressed="'+(deckFilter==='due')+'"')}</div>
 <div class="vs-session" aria-live="polite" tabindex="-1">${cardContent(s)}</div></section>`
}
function action(b,s,save){
 const task=b.dataset.study;
 if(task==='fold'){
 const wrap=b.closest('.vs-branch'),small=wrap.classList.toggle('vs-compact');
 b.setAttribute('aria-expanded',!small);b.textContent=small?'Xem chi tiết':'Thu gọn';return
 }
 if(task==='highlight'){
 const off=b.closest('.vs-essay').classList.toggle('vs-unmarked');
 b.textContent=off?'Tô sáng':'Tắt tô sáng';b.setAttribute('aria-pressed',!off);return
 }
 const host=b.closest('.vs-deck');
 if(task==='again'||task==='known'){
 const card=b.closest('.vs-question'),id=card.dataset.memory;
 const r=(s.memory||={})[id],now=Date.now(),stage=task==='again'?0:r&&r.next&&r.next<=now?Math.min(4,r.stage+1):r?.stage||0;
 const next=stage===4?null:task==='known'&&r?.next>now?r.next:now+[1,3,7,14][stage]*86400000;
 s.memory[id]={stage,next};if(!save()){card.querySelector('[role=status]').textContent='Không lưu được lịch. Hãy kiểm tra bộ nhớ.';return}
 if(!host){card.querySelector('[role=status]').textContent=scheduleInfo(id,s);card.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 deckQueue.shift();completed++
 }else if(task==='due'||task==='mix')choose(s,task);
 if(host){
 const pane=host.querySelector('.vs-session');
 host.querySelectorAll(':scope > .vs-actions button').forEach(x=>x.setAttribute('aria-pressed',deckFilter===x.dataset.study));
 pane.innerHTML=cardContent(s);pane.focus({preventScroll:true});if(pane.getBoundingClientRect().top<0)pane.scrollIntoView({block:'start'})
 }
}
function score(t){
 if(!t.matches('[data-vscore]'))return;
 const box=t.closest('.vs-rubric'),inputs=Array.from(box.querySelectorAll('[data-vscore]'));
 const pts=inputs.map(x=>Number(x.dataset.vscore));
 box.querySelectorAll('.vs-meter i').forEach((x,i)=>x.classList.toggle('checked',inputs[i].checked));
 box.querySelector('output').textContent=fmt(pts.reduce((n,x,i)=>n+(inputs[i].checked?x:0),0))+' / '+fmt(pts.reduce((a,b)=>a+b,0))+' điểm'
}
window.VanStudy={flow,icon,outline,criteria,resultText,cueWords,deck,memoryBanner,action,score,quiz:(p,i,s)=>question(key(p,i),lookup(p,i),s),
 lesson(l){const m=LESSON_MAPS[l.id];return flow(m)+structure(m,l.outline)+`<details class="vs-practice"><summary>${e(m.cue)}</summary><div class="vbody">${e(m.answer)}</div></details>`},
 model(l){return visualSample(l.sample,LESSON_MAPS[l.id])}};
})();
