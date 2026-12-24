(()=>{
'use strict';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=t=>t.normalize('NFD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/\s+/g,' ').trim();
const fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
const count=t=>t?.trim().split(/\s+/).filter(Boolean).length||0;
const names={tim:'Nhận biết',hieu:'Lí giải',nghe:'Nghệ thuật',luan:'Nhận xét',dv:'Đoạn văn học',dx:'Đoạn xã hội',bv:'Bài văn học',bx:'Bài xã hội'};
const cats={all:'Tất cả',nhap:'Đang viết',sua:'Cần sửa',ghim:'Đã ghim',xong:'Đã tự chấm'};
const indexURL=(cat='all')=>VanShelf.url()+'-luyen'+(cat==='all'?'':'-'+cat);
const path=(p,i,k='luyen')=>VanShelf.url(p,k)+'-'+(i+1);
const key=(p,i)=>p.id+'.'+i;
const ink=(s,id)=>(s.lab??={})[id]??={};
const btn=(act,text,attrs='',cl='')=>`<button type="button" class="vb ${cl}" data-v="lab" data-lab="${act}" ${attrs}>${text}</button>`;
const busy=(p,s)=>!!s.test&&(s.test.id||'sach')===p.id;
let cache,find='',topic='all',limit=12;
const all=()=>cache??=VAN_PAPERS.flatMap(p=>p.items.map(([prompt,pts,criteria],i)=>{
 const [tag,trap,fix]=VAN_TIPS[p.id][i],id=key(p,i);
 const unit=VanGenres.find(p,i);
 return {p,i,id,tag,pts,criteria,prompt,trap,fix,unit,hay:norm([p.title,p.source,prompt,VanGenres.keywords(unit),names[tag],...VAN_MAPS[p.id][i].heads].join(' '))}
}));
function rows(s){
 const last=new Map();
 for(const r of s.results){if(!last.has(r.id||'sach'))last.set(r.id||'sach',r)}
 return all().filter(({p})=>!busy(p,s)).map(q=>{
  const {p,i,id,criteria}=q,w=s.lab?.[id]||{},r=last.get(p.id);
  const draft=!!(w.draft?.trim()||w.plan?.trim()),graded=!!(w.done&&w.draft?.trim());
  const exam=r&&r.at>(w.done||0)?r:null;
  let missing=[];
  if(exam){
   if(!exam.answers[i]?.trim())missing=['Còn bỏ trống trong lần thi gần nhất'];
   else missing=VanRubrics.previous(p,exam).items[i][2].filter(([,pt],j)=>exam.points[10*i+j]!=null&&exam.points[10*i+j]<pt).map(a=>a[0])
  }else if(graded)missing=VanRubrics.previous(p,w).items[i][2].filter((_,j)=>!w.checks?.includes(j)).map(a=>a[0]);
  if(!missing.length&&!graded&&w.redo)missing=['Cần đối chiếu bản vừa sửa'];
  return {...q,w,missing,exam,all:true,nhap:draft&&!graded,sua:!!missing.length,ghim:!!w.pin,xong:graded}
 })
}
const star=(id,on)=>btn('pin',on?'★ Đã ghim':'☆ Ghim',`data-id="${id}" aria-pressed="${!!on}"`,'vl-pin');
const state=x=>x.sua?'Cần sửa':x.nhap?'Đang viết':x.xong?'Đã tự chấm':'';
const tally=(list,k)=>list.filter(x=>x[k]).length;
function listHTML(list,cat){
 const text=norm(find);
 const found=list.filter(x=>x[cat]&&(topic==='all'||x.tag===topic||x.unit?.key===topic)&&(!text||x.hay.includes(text)));
 if(cat!=='all')found.sort((a,b)=>(b.w.at||b.exam?.at||0)-(a.w.at||a.exam?.at||0));
 return `<div class="vl-sub"><small role="status">${found.length} câu${topic==='all'?'':' · '+(names[topic]||VanGenres.format(topic))}</small>${text||topic!=='all'?btn('clear','Bỏ lọc','','link'):''}</div>
 <div class="vl-list">${found.slice(0,limit).map(({p,i,id,tag,pts,prompt,missing,w,...rest})=>`<article><a class="vl-line" href="${path(p,i)}"><span class="vl-kind">${esc(VanGenres.label(rest.unit))} · ${esc(rest.unit.part==='doc'?names[tag]:rest.unit.aspect)} · ${fmt(pts)} đ</span>
 <strong>${esc(p.title)} · ${esc(VanShelf.label(p,i))}</strong><span class="vl-snippet">${esc(prompt)}</span>
 ${missing.length?`<span class="vl-gap">Cần sửa · ${esc(missing[0])}</span>`:state(rest)?`<small>${state(rest)}</small>`:''}</a>${star(id,w.pin)}</article>`).join('')||
 `<p class="vbox">${find||topic!=='all'?'Không thấy câu phù hợp. Thử rút ngắn từ khóa.':({sua:'Câu bỏ trống hoặc thiếu điểm khi tự chấm sẽ hiện ở đây.',ghim:'Chọn ☆ Ghim cạnh câu bạn muốn đọc lại.',nhap:'Viết vài ý hoặc một câu trả lời để lưu nháp.',xong:'Viết xong và chọn “Ghi nhận tự chấm” để lưu kết quả.'})[cat]||'Chưa có câu phù hợp.'} <a class="vb link" href="${indexURL()}">Tất cả câu hỏi →</a></p>`}</div>
 ${found.length>limit?btn('more','Xem thêm '+Math.min(12,found.length-limit)+' câu'):''}`
}
function bank(route,s){
 const raw=route.split('-')[2],cat=Object.hasOwn(cats,raw)?raw:'all',list=rows(s);
 return `<section class="ps vl-bank" data-cat="${cat}"><div class="vl-title"><div><span class="veye">LUYỆN THEO KĨ NĂNG</span><h2>Luyện từng câu</h2><p>Chọn dạng bài, viết thử rồi tự chấm. Bản nháp lưu trên trình duyệt này.</p></div><div class="vl-img">${VanScene('p13')}</div></div>
 <div class="vl-filters"><nav class="vl-status" aria-label="Trạng thái luyện tập">${Object.entries(cats).map(([id,label])=>`<a data-cat-link="${id}" href="${indexURL(id)}" ${cat===id?'aria-current="page"':''}>${label} <b>${tally(list,id)}</b></a>`).join('')}</nav>
 <div class="vl-tools"><input type="search" id="vl-search" value="${esc(find)}" aria-label="Tìm câu hỏi" placeholder="Tìm câu hỏi, tác phẩm, tỉnh…"><select id="vl-skill" aria-label="Dạng câu hỏi"><option value="all">Tất cả dạng bài (${tally(list,cat)})</option>${VanGenres.filters(list.filter(x=>x[cat]),topic)}<optgroup label="Kĩ năng">${Object.entries(names).map(([id,name])=>`<option value="${id}" ${topic===id?'selected':''}>${name} (${list.filter(x=>x[cat]&&x.tag===id).length})</option>`).join('')}</optgroup></select></div></div>
 ${s.test?'<small>Đề đang thi được tạm ẩn đến khi bạn nộp bài.</small>':''}<div class="vl-results">${listHTML(list,cat)}</div></section>`
}
function home(s,mini=false){
 const list=rows(s),pending=list.filter(x=>x.nhap).sort((a,b)=>(b.w.at||0)-(a.w.at||0))[0];
 const weak=list.find(x=>x.sua),total=tally(list,'xong'),review=list.filter(x=>s.memory?.[x.id]?.next&&s.memory[x.id].next<=Date.now()).length;
 const errors=Object.values(s.drills?.history||{}).filter(x=>x.miss).length;
 const next=pending||weak||list.find(x=>x.ghim&&!x.xong)||list.find(x=>!x.xong)||list[0];
 return `<section class="vl-today ${mini?'vl-mini':''}"><div><span class="veye">${mini?'BÀI LUYỆN THEO CÂU':pending?'VIẾT TIẾP':weak?'SỬA MỘT CÂU':'LUYỆN HÔM NAY'}</span>
 <a class="vl-focus" href="${path(next.p,next.i)}">${esc(next.p.title)} · ${esc(VanShelf.label(next.p,next.i))} →</a>
 <small>${esc(next.missing[0]||names[next.tag])} · ${fmt(next.pts)} điểm</small></div>
 <div class="vl-progress"><a href="${indexURL('xong')}">Đã tự chấm ${total}/${list.length}</a><progress value="${total}" max="${list.length}"></progress>
 <div><a href="${indexURL('nhap')}">${tally(list,'nhap')} nháp</a> · <a href="${indexURL('sua')}">${tally(list,'sua')} cần sửa</a> · <a href="${indexURL('ghim')}">${tally(list,'ghim')} đã ghim</a></div></div>
 <div class="vl-next"><a href="${VanShelf.url()}-on">${VanStudy.icon('cards')} ${review?review+' thẻ đến hạn':'Ôn bằng thẻ'} →</a><a href="${window.VAN_PUBLIC?'#words':'#van/words'}">${VanStudy.icon('write')} ${errors?errors+' cách viết cần sửa':'Luyện diễn đạt'} →</a></div></section>`
}
const warning=(p,i)=>{
 const [,wrong,fix]=VAN_TIPS[p.id][i];
 return `<details class="vl-trap"><summary>Lỗi dễ mắc và cách sửa</summary><div class="vbody"><p><b>Dễ mất điểm</b> ${esc(wrong)}</p><p><b>Thử sửa</b> ${esc(fix)}</p></div></details>`
};
const prevNext=(x,list)=>{
 const here=list.findIndex(y=>x.id===y.id),a=list[here-1],b=list[here+1];
 return `<nav class="vl-switch" aria-label="Câu cùng dạng">${a?`<a href="${path(a.p,a.i)}">← Câu trước</a>`:'<span></span>'}<small>${x.unit.part==='doc'?'Đọc hiểu':esc(VanGenres.label(x.unit))} · ${here+1}/${list.length}</small>${b?`<a href="${path(b.p,b.i)}">Câu tiếp →</a>`:`<a href="${indexURL()}">Chọn câu →</a>`}</nav>`
};
function words(x){
 const target=x.prompt.match(/(?:khoảng\s*)?(\d+)\s*(?:chữ|từ)/iu)?.[1];
 return count(x.w.draft)+' chữ'+(target?' · Đề yêu cầu khoảng '+target+' chữ':'')
}
function feedback(x){
 const {w,pts}=x;
 if(!w.done)return w.redo?'Bạn đã sửa bài. Rà lại các mức điểm bên trên trước khi ghi nhận.':'Đối chiếu từng ý với câu bạn đã viết. Các mục chưa chọn tạm tính 0 điểm.';
 const criteria=VanRubrics.previous(x.p,w).items[x.i][2];
 const missing=criteria.filter((_,j)=>!w.checks?.includes(j));
 const points=w.levels?w.levels.reduce((a,b)=>a+b,0):pts-missing.reduce((v,a)=>a[1]+v,0);
 if(w.rubric!==VanRubrics.version)return `Lần trước bạn tự chấm ${fmt(points)}/${fmt(pts)} theo thang cũ. Bài viết vẫn được giữ. Hãy rà lại theo các tiêu chí mới ở trên.`;
 return `Đã ghi nhận ${fmt(points)}/${fmt(pts)} điểm. ${missing.length?'Ưu tiên sửa ý “'+missing[0][0]+'”.':'Bạn đã đánh dấu đủ ý. Thử rút gọn một câu mà vẫn giữ rõ lập luận.'}`
}

function practice(route,s){
 const [,id,,n]=route.split('-'),available=rows(s),x=available.find(a=>a.p.id===id&&a.i===Number(n||1)-1);
 if(!x)return `<section class="ps"><p class="vcaution">${s.test&&(s.test.id||'sach')===id?'Đề này đang làm. Nộp bài để mở phần luyện và đáp án.':'Câu hỏi này không có trong kho đề.'}</p><a class="vb" href="${indexURL()}">Chọn câu khác →</a></section>`;
 const {p,i,tag,w,prompt,pts,exam}=x,extra=VanShelf.passage(p,i),src=[extra,p.text].filter(Boolean);
 return `<section class="ps vl-work" data-key="${x.id}"><div class="vhead"><a class="vb link" href="${indexURL()}">← Luyện từng câu</a><div>${star(x.id,w.pin)}<a class="vb link" href="${VanShelf.url(p)}">Đọc trọn đề ↗</a></div></div>
 ${VanGenres.context(p,i,s,true)}<div class="vl-title"><div><span class="veye">${x.unit.part==='doc'?names[tag]:esc(x.unit.aspect)} · ${esc(VanShelf.label(p,i))} · ${fmt(pts)} điểm</span><h2>${esc(p.title)}</h2><p class="vs-prompt">${VanStudy.cueWords(prompt)}</p></div><div class="vl-img">${VanScene(p.id)}</div></div>
 <div class="vl-columns"><details class="vl-reading" ${matchMedia('(min-width:861px)').matches?'open':''}><summary>Đọc ngữ liệu</summary>
 <div class="vl-quote-row">${btn('quote','Trích vào bài')}<small role="status">Bôi đen chi tiết cần dẫn rồi bấm nút.</small></div>
 <div class="vl-source" tabindex="0">${src.map((t,j)=>`${extra?'<b>'+(j?'Văn bản chung':'Ngữ liệu kèm câu')+'</b>':''}<div class="vtext">${esc(t)}</div>`).join('')}</div></details>
 <div class="vl-write">${exam?.answers[i]?.trim()?`<details><summary>Xem lại bài thi gần nhất</summary><div class="vbody"><div class="vtext">${esc(exam.answers[i])}</div></div></details>`:''}
 ${VanGuide.guide(p,i)}<details ${w.plan&&!w.draft?'open':''}><summary>1. Gạch ý trước khi viết</summary><div class="vbody"><label for="vl-plan">${pts>=2?'Luận điểm chính → Dẫn chứng → Phân tích → Nhận xét':'Động từ yêu cầu → Chi tiết → Điều cần trả lời'}</label><textarea id="vl-plan" rows="3" placeholder="Thử ghi ba ý ngắn…">${esc(w.plan)}</textarea><details><summary>Gợi ý bằng sơ đồ</summary>${VanStudy.flow(VAN_MAPS[p.id][i])}</details></div></details>
 <div class="vbox"><div class="vhead"><label for="vl-draft"><b>2. Viết câu trả lời</b></label><small class="vl-count">${words(x)}</small></div>
 <textarea id="vl-draft" rows="${pts>=2?10:6}" placeholder="Viết bằng lời của bạn…">${esc(w.draft)}</textarea>
 <div class="vhead"><small class="vl-save" role="status">${w.at?'Đã lưu trên máy':'Tự lưu trên trình duyệt'}</small>${btn('compare','Tự đối chiếu ↓','','primary')}</div></div>
 <details class="vl-review" ${w.done?'open':''}><summary>3. Đối chiếu và sửa bài</summary><div class="vbody">
 <details class="vs-info"><summary>Nguồn và cách tính điểm</summary><div class="vbody">${VanGuide.source(p)}</div></details>
 ${VanStudy.criteria(p,i)}<p class="vl-feedback" role="status">${esc(feedback(x))}</p>${btn('done','Ghi nhận tự chấm','','primary')}
 ${warning(p,i)}<details><summary>Xem dàn ý</summary><div class="vbody">${VanStudy.outline(p,i)}</div></details>
 <details><summary>Đọc bài mẫu</summary><div class="vbody">${VanStudy.resultText(p,i)}</div></details></div></details></div></div>
 ${prevNext(x,available.filter(y=>x.unit.part==='doc'?y.unit===x.unit:y.unit.key===x.unit.key))}</section>`
}
function restore(host,s){
 for(const box of host.querySelectorAll('.vs-rubric[data-qid]')){
  const w=s.lab?.[box.dataset.qid];
  if(w?.rubric!==VanRubrics.version)continue;
  box.querySelectorAll('[data-vscore]').forEach((el,j)=>{
   if(el.type==='checkbox')el.checked=w.checks?.includes(j)||false;
   else el.value=w.selected?.[j]?String(w.levels[j]):'';
  });
  VanGuide.score(box)
 }
 for(const box of host.querySelectorAll('[data-assess]'))VanGuide.score(box)
}
function readMarks(box,w){
 const els=[...box.querySelectorAll('[data-vscore]')];
 if(w.rubric!==VanRubrics.version&&(w.checks||w.done))w.previousMark={done:w.done,checks:w.checks};
 w.rubric=VanRubrics.version;
 w.levels=VanGuide.score(box);
 w.selected=els.map(a=>a.type==='checkbox'?a.checked:a.value!=='');
 w.checks=els.flatMap((a,j)=>w.levels[j]===Number(a.dataset.vscore)?[j]:[]);
}
function score(t,s,save){
 const box=t.closest('[data-qid]');if(!box)return;
 const w=ink(s,box.dataset.qid);
 readMarks(box,w);
 if(w.done){w.done=0;w.redo=true}
 const work=box.closest('.vl-work');
 if(work)work.querySelector('.vl-feedback').textContent=feedback({w});
 if(!save())return;
 const rem=box.querySelector('.vr-remind');
 const missing=Array.from(box.querySelectorAll('tbody tr')).find(tr=>!tr.classList.contains('vr-full'));
 rem.textContent=missing?'Xem lại mục “'+missing.querySelector('strong').textContent+'”. Các mục chưa chọn tạm tính 0 điểm.':'Đã đủ điểm tự chấm. Hãy kiểm tra lại căn cứ cho từng ý.';
}
function refresh(el,s,more=false){
 const root=el.closest('.vl-bank'),cat=root.dataset.cat,ls=rows(s);
 if(!more)limit=12;
 root.querySelector('.vl-results').innerHTML=listHTML(ls,cat);
 root.querySelectorAll('[data-cat-link]').forEach(a=>a.querySelector('b').textContent=tally(ls,a.dataset.catLink));
}
function input(t,s,save){
 if(t.id==='vl-search'||t.id==='vl-skill'){if(t.id==='vl-search')find=t.value;else topic=t.value;refresh(t,s);return true}
 if(t.id!=='vl-draft'&&t.id!=='vl-plan')return false;
 const root=t.closest('.vl-work'),id=root.dataset.key,w=ink(s,id);
 w[t.id==='vl-draft'?'draft':'plan']=t.value;w.at=Date.now();
 if(t.id==='vl-draft'&&w.done){w.done=0;w.redo=true;root.querySelector('.vl-feedback').textContent=feedback({w})}
 root.querySelector('.vl-count').textContent=words({...all().find(x=>x.id===id),w});
 root.querySelector('.vl-save').textContent=save()?'Đã lưu trên máy':'Chưa lưu được. Hãy sao chép bài trước khi rời trang.';return true
}
function action(b,s,save){
 const act=b.dataset.lab,bank=b.closest('.vl-bank');
 if(act==='pin'){
  const w=ink(s,b.dataset.id);w.pin=!w.pin;
  if(!save()){w.pin=!w.pin;return}
  b.setAttribute('aria-pressed',w.pin);b.textContent=w.pin?'★ Đã ghim':'☆ Ghim';
  if(bank){if(bank.dataset.cat==='ghim')refresh(b,s,true);else bank.querySelector('[data-cat-link=ghim] b').textContent=tally(rows(s),'ghim')}
  return
 }
 if(act==='clear'){topic='all';find='';bank.querySelector('select').value=topic;bank.querySelector('input').value='';refresh(b,s);return}
 if(act==='more'){const n=limit;limit+=12;refresh(b,s,true);bank.querySelectorAll('.vl-line')[n]?.focus();return}
 const root=b.closest('.vl-work'),id=root.dataset.key,w=ink(s,id),draft=root.querySelector('#vl-draft'),review=root.querySelector('.vl-review');
 if(act==='quote'){
  const sel=getSelection(),msg=root.querySelector('.vl-quote-row small'),part=sel?.anchorNode?.parentElement?.closest('.vtext'),v=sel?.toString().trim();
  if(!v||!part||!root.querySelector('.vl-source').contains(part)||!part.contains(sel.focusNode)){msg.textContent='Chọn một đoạn trong ngữ liệu trước khi trích.';return}
  const at=draft.selectionEnd;
  draft.setRangeText((at&&!/\s$/.test(draft.value.slice(0,at))?' ':'')+'“'+v+'” ',at,at,'end');
  sel.removeAllRanges();input(draft,s,save);msg.textContent='Đã chèn trích dẫn. Viết tiếp lời phân tích của bạn.';draft.focus();return
 }
 if(!draft.value.trim()){root.querySelector('.vl-save').textContent='Hãy viết câu trả lời trước khi tự chấm.';draft.focus();return}
 if(act==='compare'){review.open=true;review.scrollIntoView({block:'start'});review.querySelector('summary').focus({preventScroll:true});return}
 if(act==='done'){
  const x=all().find(q=>q.id===id);
  readMarks(root.querySelector('.vs-rubric'),w);w.done=w.at=Date.now();w.redo=false;
  const ok=save();if(!ok)w.done=0;
  root.querySelector('.vl-feedback').textContent=ok?feedback({...x,w}):'Không lưu được, hãy sao chép bài.'
 }
}
function drafts(s){
 return all().filter(x=>s.lab?.[x.id]?.draft||s.lab?.[x.id]?.plan).map(x=>[x.p.title+' · '+VanShelf.label(x.p,x.i),x.prompt,s.lab[x.id].plan,s.lab[x.id].draft].filter(Boolean).join('\n\n'))
}
window.VanLab={bank,home,practice,star,warning,path,restore,score,input,action,drafts};
})();

