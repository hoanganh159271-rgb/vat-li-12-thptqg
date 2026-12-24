(()=>{
'use strict';
const {rubric,refs,sources,levels,lessons}=VanRubrics;
const e = s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString('vi-VN',{minimumFractionDigits:1,maximumFractionDigits:2});
const notes = (text,inline=false)=>text.split('\n').map(x=>`<span class="vr-line">${inline?'':'– '}${e(x)}</span>`).join('');
const guide=(p,i,expanded=false)=>{
 const {scope,hint,method}=rubric[p.id][i];
 return `<details class="vr-guide" ${expanded?'open':''}><summary>${VanStudy.icon('hint',18)} Gợi ý và cách làm</summary>
 <div class="vr-inner"><div class="vr-scope"><b>Phạm vi đọc</b> ${e(scope)}</div>
 <p><b>Gợi ý</b> ${e(hint)}</p>
 <details class="vr-step"><summary>Gợi ý tiếp theo · Cách tư duy</summary><p>${e(method)}</p></details></div></details>`;
};
const link=(href,label)=>`<a href="${e(href)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`;
function source(p){
 return `<div class="vr-source"><strong>Thang điểm tham khảo</strong><p>${e(p.note)}</p>${sources[p.id]?`<p>${e(sources[p.id])}</p>${link(refs[p.id],'Xem bản đối chiếu')}${p.id==='p13'?' · '+link(refs.p13b,'Phần viết'):''}`:''}
 <p>Đề luyện có thang riêng. ${linkLocal('#key','Đối chiếu cách chấm của Bộ GDĐT')}</p></div>`;
}
const linkLocal=(href,txt)=>`<a href="${e(href)}">${e(txt)}</a>`;
const options=(row,chosen)=>levels(row).map(n=>`<option value="${n}" ${chosen===n?'selected':''}>${fmt(n)}</option>`).join('');
function input(row,i,j,record){
 const [label,max]=row;
 if(record){
  const pos=i*10+j, ok=!!record.answers[i]?.trim();
  return `<select aria-label="${e(label)}" data-point="${pos}" ${ok?'':'disabled'}><option value="">${record.answers[i]?.trim()?'Chưa chấm':'Bỏ trống'}</option>${options(row,record.points[pos])}</select>`;
 }
 const a=`data-vscore="${max}" aria-label="${e(label)} · tối đa ${fmt(max)} điểm"`;
 if(levels(row).length===2)return `<input type="checkbox" ${a}>`;
 return `<select ${a}><option value="">—</option>${options(row,null)}</select>`;
}
function answer([title,max,body,note],showPoints=false){
 const info=note?`<span class="vr-level"><b>Hướng dẫn chấm</b> ${e(note)}</span>`:'';
 return `<strong>${e(title)}${showPoints?' ('+fmt(max)+' điểm)':''}</strong>${notes(body,!body.includes('\n'))}${info}`;
}
function assessment(p,i,record=null){
 const [,pts,list]=p.items[i];
 const key=p.id+'.'+i;
 const total=record?list.reduce((v,r,j)=>v+(record.answers[i]?.trim()?Number(record.points[i*10+j]||0):0),0):0;
 const rows=list.map((row,j)=>`<tr><td>${answer(row)}</td><td class="vr-points">${fmt(row[1])}</td><td class="vr-input">${input(row,i,j,record)}</td></tr>`).join('');
 return `<section class="vr-rubric vs-rubric" ${record?`data-assess="${i}"`:`data-qid="${key}"`}>
 <div class="vs-bar"><b>${VanStudy.icon('cham')} Đáp án và thang điểm</b><output aria-live="polite">${fmt(total)} / ${fmt(pts)} điểm</output></div>
 <div class="vs-meter">${list.map(([,v])=>`<i style="flex:${v}"></i>`).join('')}</div>
 <table class="vr-table" aria-label="Thang điểm tham khảo ${e(VanShelf.label(p,i))}"><thead><tr><th scope="col">Nội dung cần đạt</th><th scope="col" class="vr-points">Điểm</th><th scope="col" class="vr-input">Tự chấm</th></tr></thead><tbody>${rows}</tbody></table>
 <small class="vr-remind">${record?'Điểm tự chấm của bài đã nộp.':'Điểm tham khảo. Chọn mức đạt được hoặc đánh dấu ý đã làm đủ.'} Sai hoặc bỏ trống được 0 điểm. Chấp nhận cách diễn đạt tương đương có căn cứ.</small>
 </section>`;
}
function value(el){
 return el.type==='checkbox'?(el.checked?Number(el.dataset.vscore):0):Number(el.value||0);
}
function score(box){
 const inputs=[...box.querySelectorAll('[data-vscore],[data-point]')];
 const vals=inputs.map(value),max=inputs.map(el=>el.hasAttribute('data-vscore')?Number(el.dataset.vscore):Number(el.options[el.length-1].value));
 inputs.forEach((el,i)=>{
  const n=vals[i],pct=n*100/max[i];
  box.querySelectorAll('.vs-meter i')[i].style.setProperty('--filled',pct+'%');
  const tr=el.closest('tr');
  tr.classList.toggle('vr-full',n===max[i]);
  tr.classList.toggle('vr-some',n>0&&n<max[i]);
 });
 const sum=a=>a.reduce((acc,v)=>acc+v,0);
 box.querySelector('output').textContent=`${fmt(sum(vals))} / ${fmt(sum(max))} điểm`;
 return vals;
}
function lesson(l,s){
 const id=LESSON_MAPS[l.id].scene, p=VAN_PAPERS.find(a=>a.id===id);
 if(!p||id===(s.test?.id||(s.test?'sach':'')))return '';
 const list=lessons[l.id];
 return `<details class="vr-lesson"><summary>Tư duy và gợi ý theo câu</summary><div class="vbody">
 ${list.map(n=>{const i=n-1, g=rubric[id][i];
 return `<section><b>${e(VanShelf.label(p,i))} · ${e(g.scope)}</b><p>${e(g.hint)}</p><p>${e(g.method)}</p>${linkLocal(VanShelf.url(p,'cham')+'-'+n,'Đối chiếu thang điểm của câu gốc')}</section>`}).join('')}
 </div></details>`;
}
// Bản in dùng đúng dữ liệu của bảng tự chấm, không in điểm cá nhân.
function printKey(p){
 const firstWrite=VanGenres.hasReading(p)?5:0;
 const total=items=>fmt(items.reduce((sum,item)=>sum+item[1],0));
 function part(roman,title,items){
  if(!items.length)return '';
  const body=items.map(([,points,rows],i)=>{
   const num=items.length===1?'–':String(i+1);
   if(roman==='I'){
    const content=rows.map(row=>`<div>${answer(row,rows.length>1)}</div>`).join('');
    return `<tbody class="vr-question"><tr><td></td><th>${num}</th><td>${content}</td><td>${fmt(points)}</td></tr></tbody>`;
   }
   const group=`<tr class="vr-group"><td></td><th>${num}</th><th>${points===2?'Viết đoạn văn nghị luận':'Viết bài văn nghị luận'}</th><th>${fmt(points)}</th></tr>`;
   return `<tbody class="vr-question">${group}${rows.map(row=>`<tr><td></td><td></td><td>${answer(row)}</td><td>${fmt(row[1])}</td></tr>`).join('')}</tbody>`;
  }).join('');
  return `<tbody><tr class="vr-group"><th>${roman}</th><th colspan="2">${title}</th><th>${total(items)}</th></tr></tbody>${body}`;
 }
 return `<div class="ps-part vr-print"><h1>ĐÁP ÁN VÀ THANG ĐIỂM THAM KHẢO</h1>
 <h2>${e(p.title)}</h2><div>${e(p.source)}</div>
 <p><b>Hướng dẫn chung.</b> Chấp nhận cách diễn đạt tương đương và cách triển khai khác có căn cứ. Câu trả lời sai hoặc bỏ trống được 0 điểm. Chỉ cộng điểm từng ý một lần.</p>
 <table class="vr-table"><colgroup><col style="width:9%"><col style="width:8%"><col><col style="width:10%"></colgroup>
 <thead><tr><th>Phần</th><th>Câu</th><th>Nội dung</th><th>Điểm</th></tr></thead>
 ${part('I','ĐỌC HIỂU',p.items.slice(0,firstWrite))}${part('II','VIẾT',p.items.slice(firstWrite))}
 <tbody><tr><th colspan="3">TỔNG ĐIỂM</th><th>${total(p.items)}</th></tr></tbody></table></div>`;
}
window.VanGuide={assessment,guide,source,score,lesson,fmt,printKey};
})();
