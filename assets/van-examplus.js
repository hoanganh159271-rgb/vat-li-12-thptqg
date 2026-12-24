(()=>{
'use strict';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label=(p,i)=>esc(VanShelf.label(p,i));
const fmt=n=>n.toLocaleString('vi-VN',{maximumFractionDigits:2});
const has=(r,i)=>!!r.answers[i]?.trim();
const flagged=(t,i)=>t.flags?.includes(i)||false;
const icon=(d)=>`<svg width="17" height="17" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${d}"/></svg>`;
const flag=icon('M5 22V4c5-5 9 4 15-1v11c-6 5-10-4-15 1');
const book=icon('M12 6q-5-4-10-1v14q5-3 10 1 5-4 10-1V5q-5-3-10 1v14');
const stat=(t,p)=>`${t.answers.filter(a=>a?.trim()).length}/${p.items.length} câu đã viết`;
function jumps(t,p,pos){
 const active=p.items.map((_,i)=>i).filter(i=>flagged(t,i));
 return active.length?`<span>Cần xem lại</span>${active.map(i=>`<button type="button" data-v="pos" data-which="${i}" aria-label="Xem lại câu ${label(p,i)}" ${i===pos?'aria-current="true"':''}>${label(p,i)}</button>`).join('')}`:''
}
// Allow more writing time per point for the essay. Rebalance among the
// current question and questions still blank, reserving time for review.
function pace(t,p,pos){
 const left=Math.max(0,Math.ceil((t.end-Date.now())/60000)),reserve=p.minutes===90?4:5;
 if(left<=reserve){
  const blank=p.items.findIndex((_,i)=>!has(t,i));
  return blank<0?'Soát lại yêu cầu, dẫn chứng và chính tả trước khi nộp.':`Vẫn còn câu trống. Kiểm tra câu ${VanShelf.label(p,blank)} trước khi nộp.`
 }
 const weights=p.items.map(([,pts],i)=>i!==pos&&has(t,i)?0:pts*(pts>=4?1.35:pts===2?1:.78));
 const total=weights.reduce((a,b)=>a+b,0),budget=left-reserve;
 const mins=Math.floor(budget*weights[pos]/total);
 const time=mins?`${mins} phút`:'dưới 1 phút';
 return `Gợi ý cho câu ${VanShelf.label(p,pos)} · ${time}. Dành ${reserve} phút cuối để soát bài.`
}
function during(t,p,pos){
 return `<section class="ve-during" aria-label="Tiến độ phòng thi">
 <div class="ve-status"><div><strong class="ve-progress">${stat(t,p)}</strong><small class="ve-pace">${esc(pace(t,p,pos))}</small></div>
 <div class="ve-actions"><button type="button" data-v="examplus" data-examplus="source" aria-expanded="false">${book}<span>Ngữ liệu</span></button>
 <button type="button" data-v="examplus" data-examplus="flag" aria-pressed="${flagged(t,pos)}" aria-label="Đánh dấu câu ${label(p,pos)} để xem lại">${flag}<span>${flagged(t,pos)?'Bỏ dấu':'Đánh dấu'} ${label(p,pos)}</span></button></div></div>
 <div class="ve-meter" aria-hidden="true">${p.items.map((_,i)=>`<i class="${has(t,i)?'ve-filled':''}"></i>`).join('')}</div>
 <div class="ve-jumps">${jumps(t,p,pos)}</div>
 </section>`
}
function change(el,txt){if(el&&el.textContent!==txt)el.textContent=txt}
function refresh(host,t,p,pos){
 const box=host?.querySelector('.ve-during');
 if(!box||!t)return;
 const left=t.end-Date.now(),warning=left<=60000?'Phút cuối':left<=300000?'Còn ít phút':'';
 const timer=host.querySelector('#vtimer');
 if(timer){
  const head=timer.parentElement;
  if(!head.classList.contains('ve-clock')){
   head.classList.add('ve-clock');
   timer.insertAdjacentHTML('afterend','<span class="ve-alert" role="status"></span>')
  }
  change(head.querySelector('.ve-alert'),warning);
  head.classList.toggle('ve-urgent',!!warning);
 }
 const signature=t.answers.map(a=>a?.trim()?'1':'0').join('');
 if(box.dataset.answers!==signature){
  box.dataset.answers=signature;
  change(box.querySelector('.ve-progress'),stat(t,p));
  box.querySelectorAll('.ve-meter i').forEach((el,i)=>el.classList.toggle('ve-filled',has(t,i)))
 }
 const stamp=signature+':'+Math.ceil(left/60000);
 if(box.dataset.stamp!==stamp){
  box.dataset.stamp=stamp;
  change(box.querySelector('.ve-pace'),pace(t,p,pos))
 }
}
function action(node,t,p,pos,save){
 const act=node.dataset.examplus;
 if(act==='inspect'){
  const host=node.closest('.van'),i=Number(node.dataset.which);
  const picks=Array.from(host.querySelectorAll('[data-point]')).filter(el=>Math.floor(+el.dataset.point/10)===i);
  const target=picks.find(el=>el.value==='')||picks[0],details=target?.closest('details');
  if(!details)return;
  details.open=true;
  const to=target.disabled?details.querySelector('summary'):target;
  to.focus({preventScroll:true});to.scrollIntoView({block:'center'});return
 }
 const box=node.closest('.ve-during');
 if(!t||!box)return;
 if(act==='source'){
  const open=node.getAttribute('aria-expanded')!=='true';
  node.setAttribute('aria-expanded',String(open));
  node.querySelector('span').textContent=open?'Ẩn ngữ liệu':'Ngữ liệu';
  box.classList.toggle('ve-reading',open);
  if(open)node.scrollIntoView({block:'nearest'});
  return
 }
 if(act==='flag'){
  const on=!flagged(t,pos);
  t.flags=on?[...(t.flags||[]),pos]:(t.flags||[]).filter(i=>i!==pos);
  node.setAttribute('aria-pressed',String(on));
  node.querySelector('span').textContent=(on?'Bỏ dấu ':'Đánh dấu ')+VanShelf.label(p,pos);
  box.querySelector('.ve-jumps').innerHTML=jumps(t,p,pos);
  save()
 }
}
function report(r,p){
 let todo=0,blank=0,priority=null;
 const rows=p.items.map(([,pts,criteria],i)=>{
  const answered=has(r,i);
  let sum=0,miss=0;
  if(!answered)blank++;
  else criteria.forEach(([name,max],j)=>{
   const val=r.points[i*10+j];
   if(val==null||val===''){todo++;miss++;return}
   sum+=+val;
   const diff=max-val;
   if(diff>0&&(!priority||diff>priority.diff))priority={i,name,diff}
  });
  return {i,pts,answered,sum,miss}
 });
 const waiting=rows.find(row=>row.miss),gap=rows.filter(x=>!x.answered).sort((a,b)=>b.pts-a.pts)[0];
 const retry=i=>esc(VanShelf.url(p,'luyen')+'-'+(i+1));
 const inspect=(i,title)=>`<button type="button" data-v="examplus" data-examplus="inspect" data-which="${i}">${title}</button>`;
 let hint;
 if(waiting)hint=`Còn ${todo} tiêu chí chưa chấm. ${inspect(waiting.i,'Chấm tiếp câu '+label(p,waiting.i)+' →')}`;
 else if(gap)hint=`Thử làm lại câu ${label(p,gap.i)} đang bỏ trống. Viết một ý chính trước khi mở dàn ý.`;
 else if(priority)hint=`Ưu tiên sửa câu ${label(p,priority.i)}. Bạn còn thiếu ${fmt(priority.diff)} điểm ở tiêu chí “${esc(priority.name)}” theo lần tự chấm này.`;
 else hint='Đã đối chiếu đủ và đạt trọn điểm tự chấm. Thử viết lại câu khó nhất mà không mở dàn ý.';
 return `<div class="ve-scorehead"><h3>Điểm theo câu</h3><small>${blank?blank+' câu bỏ trống':'Đã viết đủ '+rows.length+' câu'}</small></div>
 <p class="ve-advice" aria-live="polite">${hint}</p>
 <div class="ve-rows">${rows.map(({i,pts,answered,sum,miss})=>`<div class="ve-row">
 ${inspect(i,label(p,i)+' ↗')}
 <span class="ve-track" aria-hidden="true"><i style="width:${Math.min(100,100*sum/pts)}%"></i></span>
 <span class="ve-points">${fmt(sum)} / ${fmt(pts)}</span>
 <small class="${!answered||miss?'ve-needed':''}">${!answered?'Bỏ trống':miss?'Còn '+miss+' tiêu chí':'Đã chấm'}</small>
 <a href="${retry(i)}" aria-label="Luyện lại câu ${label(p,i)}">Luyện lại →</a></div>`).join('')}</div>`
}
const summary=(r,p)=>`<section class="ve-report vbox" aria-label="Báo cáo tự chấm">${report(r,p)}</section>`;
function rescore(host,r,p){
 const box=host.querySelector('.ve-report');
 if(box)box.innerHTML=report(r,p)
}
window.VanExamPlus={during,refresh,action,summary,rescore};
})();
