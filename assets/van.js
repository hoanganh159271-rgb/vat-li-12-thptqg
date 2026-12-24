(function(){
'use strict';
const data=window.VAN_LESSONS||[], notes=[], shelf=window.VanShelf;
let shelfPage="de",inPaper=false;
const KEY='thpt.van.v1', day=86400000, sections={doc:'Đọc hiểu',doan:'Đoạn 200 chữ',bai:'Bài 600 chữ'};
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tags=(a,tag='ol')=>`<${tag}>${a.map(s=>`<li>${esc(s)}</li>`).join('')}</${tag}>`;
const detail=(label,body,op=false)=>`<details ${op?'open':''}><summary>${label}</summary><div class="vbody">${body}</div></details>`;
const empty=()=>({work:{},saved:[],test:null,results:[]});
const read=()=>{try{let s=JSON.parse(localStorage.getItem(KEY));if(s?.work&&Array.isArray(s.saved)&&Array.isArray(s.results))return s}catch{}return empty()};
let s=read(),host,timer,openPage,tab='hoc',filter='all',lesson,position=0,qry='',limit=12;
function save(){try{localStorage.setItem(KEY,JSON.stringify(s)); window.dispatchEvent(new Event('vanchange'));return true}catch{const e=host.querySelector('#v-alert');if(e){e.hidden=false;e.textContent='Không lưu được. Hãy tải bài viết về trước khi đóng trang.'}}}
const count=text=>(text||'').trim().split(/\s+/).filter(Boolean).length;
const work=id=>s.work[id]||(s.work[id]={plan:['','',''],draft:'',checked:[],edits:[],stage:0});
const by=id=>data.find(l=>l.id===id);
const fmt=n=>Number(n).toLocaleString('vi-VN',{maximumFractionDigits:2});
const due=()=>data.filter(l=>s.work[l.id]?.next&&s.work[l.id].next<=Date.now());
const done=()=>data.filter(l=>s.work[l.id]?.done);
const pending=()=>data.find(l=>s.work[l.id]?.draft&&!s.work[l.id]?.done);
const suggest=()=>due()[0]||pending()||[...new Set([...notes.map(n=>by(n.lesson)),by('a1'),by('b7'),by('c1'),...data])].find(l=>l&&!s.work[l.id]?.done)||data[0];
const fold=v=>String(v).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
function btn(act,txt,kind='',val=''){return `<button type="button" class="vb ${kind}" data-v="${act}" data-which="${esc(val)}">${txt}</button>`}
function goLesson(id,label='Bắt đầu viết',cls='primary'){return btn('lesson',label,cls,id)}
function nav(){
 const current=tab==='de'&&/(^de-luyen|-luyen-)/.test(shelfPage)?'de-luyen':tab==='compose'?'hoc':tab==='result'?'mine':tab;const tabs=[['hoc','Lộ trình'],['de','Kho đề'],['de-luyen','Luyện từng câu'],['mine','Bài của mình'],['words','Sổ diễn đạt'],['key','Cách chấm'],['test','Phòng thi']];
 const shorts={'de-luyen':'Luyện câu',mine:'Bài viết',words:'Diễn đạt',test:'Thi thử'};
 return `<nav class="vnav" aria-label="Các mục Ngữ văn">${tabs.map(([id,name])=>btn('tab',shorts[id]?'<span class="vl-full-label">'+name+'</span><span class="vl-small-label">'+shorts[id]+'</span>':name,current===id?'on':'',id)).join('')}<button type="button" class="vb vl-font" data-v="fontsize" aria-pressed="${!!s.large}" aria-label="Dùng chữ lớn cho nội dung bài học">Chữ lớn</button></nav>`
}
function hero(){
 const rec=suggest();return `<section class="vhero"><div><span class="veye">NGỮ VĂN · TỐT NGHIỆP THPT</span>
 <h1>Đọc sâu, viết rõ ý</h1><p>${esc(rec?.title||'Từ một chi tiết nhỏ đến một lập luận có sức nặng.')}</p>
 <div class="vactions">${rec?goLesson(rec.id,due().length?'Ôn bài đến hạn →':pending()?'Viết tiếp →':'Bắt đầu học →'):''}${btn('tab',s.test?'Tiếp tục thi →':'Mở kho đề →','pale',s.test?'test':'de')}</div></div></section>`}
function list(){
 let arr=data.filter(l=>filter==='all'||l.kind===filter);
 return `${VanLab.home(s)}<div class="vcols"><section><div class="vhead"><h2>Chuyên đề luyện viết</h2><small>${done().length}/${data.length} đã luyện</small></div>
 <div class="vchips">${Object.entries({all:'Tất cả',...sections}).map(([id,t])=>btn('filter',t,filter===id?'on':'',id)).join('')}</div>
 ${verbs()}<div class="vlist">${arr.map(l=>`<button type="button" data-v="lesson" data-which="${l.id}" class="vrow"><span class="vnum v-${l.kind}">${s.work[l.id]?.done?'✓':String(data.indexOf(l)+1).padStart(2,'0')}</span><span><b>${esc(l.title)}</b><small>${sections[l.kind]} · ${esc(l.skill)}</small></span><i>›</i></button>`).join('')}</div></section>
 <aside>${coach()}<section class="vbox"><h3>Lịch viết lại</h3><p>Ôn sau 1, 3, 7 và 14 ngày. Viết một bản mới rồi tự kiểm tra để chuyển mốc.</p>${reviews()}</section>
 <section class="vbox"><h3>Học thêm</h3>${extraLinks()}</section></aside></div>`
}
function extraLinks(){return '<a class="vlink" href="https://hoanganh159271-rgb.github.io/nghi-luan-xa-hoi-600/">Xưởng nghị luận xã hội ↗</a>'}
function reviews(){
 const arr=data.filter(l=>s.work[l.id]?.next).sort((a,b)=>s.work[a.id].next-s.work[b.id].next);
 return arr.map(l=>goLesson(l.id,`<small>${s.work[l.id].next<=Date.now()?'Đến hạn':new Date(s.work[l.id].next).toLocaleDateString('vi-VN')}</small>${esc(l.title)}`,'link')).join('')||'<small>Hoàn thành một bài để tạo lịch ôn.</small>'
}
function coach(){
 const revise=data.filter(l=>s.work[l.id]?.edits?.at(-1)?.missing?.length).sort((a,b)=>s.work[b.id].done-s.work[a.id].done)[0];
 if(revise)return `<section class="vbox vcoach"><span class="veye">TỪ LẦN TỰ ĐỐI CHIẾU</span><h3>${esc(revise.title)}</h3><p>${esc(s.work[revise.id].edits.at(-1).missing[0])}</p>${goLesson(revise.id,'Sửa lại bài này →','link')}</section>`;
 let n=notes.find(a=>!s.work[a.lesson]?.done)||notes[0];
 return `<section class="vbox vcoach"><span class="veye">${n?'TỪ VỞ HỌC CỦA BẠN':'THỬ TRONG 5 PHÚT'}</span><h3>${n?'Gợi ý cho bạn':'Tìm bước chuyển'}</h3>
 <p>${esc(n?.focus||'Khoanh từ làm giọng điệu đổi khác. Viết hai câu để giải thích điều gì đã thay đổi và vì sao.')}</p>
 ${n?btn('tab','Xem nhận xét và bài tập →','link','mine'):btn('tab','Xem cách diễn đạt →','link','words')}</section>`
}
function mine(){
 return `<div class="vcols"><section><h2>${notes.length?'Đọc lại vở của bạn':'Bài viết đã lưu'}</h2>
 ${notes.length?'<p>Nhận xét dựa trên những phần đọc được. Ghi chép trên lớp có thể xen với bài tự làm nên đây là gợi ý luyện, không phải điểm số.</p>':''}
 ${notes.map((n,i)=>detail('Trang '+esc(n.pages)+' · '+esc(by(n.lesson)?.title||'Gợi ý'),`<p>${esc(n.evidence)}</p><h4>Điểm mạnh</h4><p>${esc(n.strength)}</p><h4>Cần luyện</h4><p>${esc(n.focus)}</p><div class="vquote">${esc(n.exercise)}</div><div class="vactions">${goLesson(n.lesson,'Luyện ngay') }${scan(n.pages)}</div>`,i===0)).join('')}
 ${notes.length?'<h2>Bài viết đã lưu</h2>':''}${data.filter(l=>s.work[l.id]?.draft||s.work[l.id]?.plan?.some(Boolean)).map(l=>goLesson(l.id,esc(l.title)+' · '+count(s.work[l.id].draft)+' chữ','link')).join('')||'<p>Viết trong một chuyên đề để lưu bản nháp ở đây.</p>'}
 ${s.results.length?'<h2>Bài thi đã nộp</h2>'+s.results.map((r,i)=>btn('result',esc(shelf.get(r.id).title)+' · '+new Date(r.at).toLocaleString('vi-VN')+' · '+fmt(score(r))+'/10 tự đối chiếu','link',i)).join(''):''}
 </section><aside>${VanLab.home(s,true)}<section class="vbox"><h3>Tiến độ</h3><p>${done().length} chuyên đề đã luyện · ${due().length} đến hạn.</p>${reviews()}</section>
 <section class="vbox"><h3>Bản lưu riêng</h3><p>Bài viết chỉ lưu trong trình duyệt trên thiết bị này. Hãy tải bản sao trước khi xóa dữ liệu trình duyệt.</p>${btn('download','Tải toàn bộ bài viết')}</section></aside></div>`
}
function scan(){return ""}
function phrase(p,l){
 const id=l.id+'-'+l.phrases.indexOf(p);return `<article class="vphrase"><span class="veye">${esc(l.skill)}</span><p class="weak"><strong>Còn chung</strong>${esc(p.weak)}</p><p class="better"><strong>Viết cụ thể hơn</strong>${esc(p.better)}</p><small>${esc(p.why)}</small><div class="vactions">${btn('star',s.saved.includes(id)?'★ Đã lưu':'☆ Lưu câu','link',id)}${goLesson(l.id,'Viết thử →','link')}</div></article>`
}
function words(){
 return `<h2>Sổ diễn đạt</h2><p>Thay lời khen chung bằng một nhận xét có căn cứ. Mỗi cặp câu là một ví dụ, không phải cụm từ bắt buộc của Bộ.</p>
 ${VanDrills.render(s)}<div class="vactions"><input aria-label="Tìm cách diễn đạt" id="vw-search" placeholder="Tìm theo từ, ví dụ “giọng điệu”" value="${esc(qry)}">${btn('favs','★ Đã lưu ('+s.saved.length+')',limit===-1?'on':'')}</div><div id="vwords" class="vwords">${wordResults()}</div>`
}
function wordResults(){
 const pairs=data.flatMap(l=>l.phrases.map((p,i)=>({p,l,id:l.id+'-'+i}))).filter(({p,l,id})=>(limit!==-1||s.saved.includes(id))&&fold([p.weak,p.better,p.why,l.skill,l.title].join(' ')).includes(fold(qry)));
 return pairs.map(({p,l})=>phrase(p,l)).join('')||'<p>Chưa có ví dụ phù hợp.</p>'
}
function verbs(){
 const tasks=[
 ['Chỉ ra, xác định','Đọc danh từ sau động từ. Nếu đề hỏi ngôi kể, trả lời ngôi kể và chỉ dấu xưng hô. Khi đề chỉ yêu cầu liệt kê, dừng sau khi đủ số ý.','c3'],
 ['Giải thích, vì sao','Diễn lại cụm từ bằng lời của mình trong đúng hoàn cảnh. Đưa ra nguyên nhân và nói rõ tác động của nguyên nhân ấy.','c1'],
 ['Phân tích tác dụng','Chỉ đúng dấu hiệu. Thử bỏ hoặc thay nó. Cách đọc, hình dung hay cảm xúc nào mất đi? Gắn điều đó với ý của đoạn.','a3'],
 ['Nhận xét, đánh giá','Nêu nhận định trước, sau đó chỉ ra chi tiết làm căn cứ và giải thích vì sao nó thuyết phục. Tách luận điểm của tác giả với ý kiến của mình.','a4'],
 ['So sánh','Chọn một tiêu chí chung. Đặt hai chi tiết cạnh nhau, chỉ ra điểm gặp gỡ, nét riêng và căn cứ tạo nên khác biệt.','c5'],
 ['Đề xuất cách làm','Nêu ai làm, làm gì, bằng cách nào và vì sao có tác dụng. Thử bằng một tình huống có trở ngại thật.','c2'],
 ['Viết đoạn phân tích','Xác định đúng một phương diện. Chọn hai chi tiết theo mạch biến đổi và lí giải chúng ngay trong một đoạn liền.','a2'],
 ['Viết bài nghị luận','Tách vấn đề thành các ý cần chứng minh. Mỗi phần triển khai một nhận định có dẫn chứng và phân tích. Kết bài trở lại điều vừa chứng minh.','b4']
 ];
 return detail('Đề hỏi gì, cần trả lời đến đâu?',tasks.map(([t,d,id])=>`<h4>${t}</h4><p>${d}</p>${goLesson(id,'Thử với một câu →','link')}`).join(''))
}
function key(){
 const read=[['Câu 1 · 0,5','Xác định thông tin','Tách nơi lưu giữ và vật mang chữ. Nếu chỉ kể tên địa điểm, câu này có thể thiếu một phần ý.'],['Câu 2 · 0,5','Chọn đúng bằng chứng','Trích đúng câu hoặc chỉ đúng vị trí theo hướng dẫn chấm của đề này. Chép lẫn một câu kề bên có thể mất điểm.'],['Câu 3 · 1,0','Giải nghĩa theo ngữ cảnh','Hai hình ảnh, mỗi hình ảnh 0,5. Một bên là giá trị bị giới hạn tiếp cận, bên kia là sức thúc đẩy phát triển. Chỉ gọi tên ẩn dụ chưa trả lời câu hỏi.'],['Câu 4 · 1,0','Nhận xét quan hệ lập luận','Luận đề và luận điểm chiếm 0,25. Phần nhận xét chiếm 0,75. Nêu quan hệ bao quát, cách triển khai cụ thể và thái độ tác giả.'],['Câu 5 · 1,0','Liên hệ có lí giải','Làm rõ khái niệm, nói AI hỗ trợ gì, rồi chỉ ra người học kiểm chứng và phát triển ý tưởng mới ra sao.']];
 return `<div class="vcols"><section><h2>Đọc hướng dẫn chấm năm 2026</h2><p>Đề chính thức năm 2026 dùng văn bản nghị luận ở phần đọc hiểu, đoạn nghị luận xã hội và bài phân tích thơ ở phần viết. Các mức điểm dưới đây chỉ áp dụng cho đề đó.</p>
 <div class="vl-scores" aria-label="Chuyển tới từng phần của thang điểm">${['Đọc hiểu','Đoạn văn','Bài văn'].map((n,i)=>`<button type="button" data-v="jumpkey" data-which="${i}"><span>${n}</span><strong>${[4,2,4][i]} đ</strong></button>`).join('')}</div>
 ${verbs()}<h3 id="vl-k0" tabindex="-1">Đọc hiểu · 4 điểm</h3>${read.map(([n,t,b])=>detail(n+' · '+t,'<p>'+b+'</p>',n.includes('4 ·'))).join('')}
 <h3 id="vl-k1" tabindex="-1">Đoạn khoảng 200 chữ · 2 điểm</h3>${tags(['Nội dung 1,25 điểm gồm xác định đúng vấn đề (0,25) và trình bày các giải pháp (1,0).','Lập luận 0,5 điểm. Cho thấy quan điểm và ít nhất một bằng chứng đủ sức thuyết phục.','Hình thức, ngôn ngữ 0,25 điểm. Viết thành một đoạn, diễn đạt rõ, kiểm tra chính tả.'])}
 <h3 id="vl-k2" tabindex="-1">Bài khoảng 600 chữ · 4 điểm</h3>${tags(['Nội dung 2,5 điểm. Định hướng đọc (0,25), phân tích hai chặng tâm trạng của lá trước và khi chú bé xuất hiện (0,75 mỗi chặng), đánh giá (0,5), liên hệ (0,25).','Phân tích và lập luận 0,75 điểm. Chọn hình ảnh tiêu biểu, cho thấy quan hệ giữa các hình ảnh rồi rút ra ý nghĩa.','Hình thức và ngôn ngữ 0,75 điểm. Kiểm tra bố cục, dung lượng, độ sáng rõ và trình bày.'])}
 <p class="vquote">Năm 2026, cách diễn đạt tương đương có căn cứ được chấp nhận. Hãy đọc động từ của từng câu. Không mặc định đề sau sẽ giữ nguyên dạng ngữ liệu hay cách chia ý.</p></section>
 <aside><section class="vbox"><h3>Nguồn đối chiếu</h3><p>Mở tài liệu công khai khi có mạng.</p>
 <a class="vlink" href="https://xaydungchinhsach.chinhphu.vn/thi-tot-nghiep-thpt-2026-de-thi-mon-ngu-van-11926061110312488.htm" target="_blank" rel="noopener">Đề tốt nghiệp 2026 ↗</a>
 <a class="vlink" href="https://xdcs.cdnchinhphu.vn/446259493575335936/2026/6/20/1-huong-dan-cham-ngu-van-17819154046151659629261.pdf" target="_blank" rel="noopener">Hướng dẫn chấm của Bộ ↗</a>
 <a class="vlink" href="https://xdcs.cdnchinhphu.vn/446259493575335936/2026/6/20/1-huong-dan-cham-rubric-17819154977311669234157.pdf" target="_blank" rel="noopener">Bảng tiêu chí phần viết ↗</a>
 </section><section class="vbox"><h3>Luyện cả hai chiều</h3><p>Một số đề luyện có đoạn phân tích văn học và bài nghị luận xã hội. Chọn dàn ý theo đúng câu lệnh.</p>${btn('tab','Luyện theo từng dạng →','link','de-luyen')}</section></aside></div>`
}


function revision(l,w){
 const missing=l.checks.filter((_,i)=>!w.checked.includes(i));
 if(!w.checked.length)return 'Đọc lần lượt từng tiêu chí. Gạch chân câu trong bài chứng minh bạn đã làm được điều đó.';
 if(!missing.length)return 'Bạn đã đánh dấu đủ ý. Đọc lại và thử lược một câu. Nếu lập luận vẫn trọn vẹn, hãy cân nhắc bỏ câu đó.';
 return '<b>Ưu tiên khi sửa bài</b><p>'+esc(missing[0])+'</p>Chọn một câu chưa rõ và bổ sung căn cứ. Đọc lại cả đoạn xem câu vừa sửa đã phục vụ đúng yêu cầu chưa.'
}
function compose(){
 const l=lesson,w=work(l.id),ready=w.draft.trim().length>=10,updated=w.done&&w.last===w.draft.trim(),mark=w.checked.length;
 const prompts=l.kind==='doc'?['Đề yêu cầu thao tác gì?','Chi tiết nào giúp trả lời?','Chi tiết đó cho thấy điều gì?']:['Điều mình muốn chứng minh','Dẫn chứng và cách lí giải','Đánh giá, mở rộng hoặc phản đề'];
 const n=notes.find(a=>a.lesson===l.id);
 return `<div class="vhead">${btn('tab','← Chuyên đề','link','hoc')}${scan(l.pages)}</div><div class="vcols writing">
 <section><span class="veye">${sections[l.kind]} · ${esc(l.skill)}</span><h2>${esc(l.title)}</h2>
 <div class="vquote">${esc(l.context)}</div><h3 class="vs-prompt">${VanStudy.cueWords(l.prompt)}</h3>
 ${detail('1. Tìm ý từ đề',`<div class="vsteps">${prompts.map((t,i)=>`<label>${t}<textarea rows="2" data-plan="${i}" placeholder="Ghi một ý ngắn…">${esc(w.plan[i])}</textarea></label>`).join('')}</div>`,!ready)}
 <div class="vhead"><h3>2. Bài viết của bạn</h3><small id="vcount">${count(w.draft)} chữ</small></div>
 <textarea id="vdraft" aria-label="Bài viết của bạn" placeholder="Viết thử trước khi đối chiếu…" rows="${l.kind==='doc'?7:12}">${esc(w.draft)}</textarea>
 <div class="vactions">${btn('compare','Đối chiếu bài viết','primary') }${btn('copy','Tải bản nháp','link')}<small id="vsaved"></small></div>
 <div id="vfeedback" ${w.show&&ready?'':'hidden'}><h3>3. Tự đối chiếu</h3><p>Đánh dấu những ý bạn thực sự đã thể hiện.</p>
 ${l.checks.map((c,i)=>`<label class="vcheck"><input type="checkbox" data-check="${i}" ${w.checked.includes(i)?'checked':''}>${esc(c)}</label>`).join('')}
 <div class="vhead"><small id="vscore">${mark}/${l.checks.length} tiêu chí</small>${btn('finish',updated?'Đã lưu lần viết này':'Lưu lần viết và hẹn ôn','primary')}</div>
 <div id="vnext" class="vquote" aria-live="polite">${revision(l,w)}</div>
 ${detail('Đọc bản viết tham khảo',VanStudy.model(l))}
 ${w.edits.length?detail('Các lần viết trước ('+w.edits.length+')',w.edits.slice().reverse().map(r=>`<h4>${new Date(r.at).toLocaleString('vi-VN')} · ${r.n}/${l.checks.length} tiêu chí</h4><div class="vtext">${esc(r.body)}</div>${r.missing?.length?'<strong>Cần luyện thêm</strong>'+tags(r.missing,'ul'):''}`).join('')):''}</div></section>
 <aside class="vs-side"><section class="vbox"><div class="vs-side-picture">${VanScene(LESSON_MAPS[l.id].scene)}</div><span class="veye">GỢI Ý SUY LUẬN</span>${tags(l.steps)}<div class="vcaution">${esc(l.trap)}</div></section>
 ${n?detail('Từ vở của bạn · tr. '+esc(n.pages),'<p>'+esc(n.evidence)+'</p><strong>'+esc(n.exercise)+'</strong>',true):''}
 ${detail('Dàn ý gợi mở',VanStudy.lesson(l),true)}${detail('Cách diễn đạt',l.phrases.map(p=>phrase(p,l)).join(''))}<a class="vlink" href="${shelf.url(shelf.get(LESSON_MAPS[l.id].scene))}">Đọc trọn đề liên quan →</a>
 <small>Bài luyện và cách viết tham khảo do hệ thống biên soạn.</small></aside></div>`
}
function report(msg){let box=host.querySelector('#v-alert');box.hidden=false;box.textContent=msg;box.scrollIntoView({block:'nearest'})}
function tick(){
 if(!s.test)return;
 let left=Math.max(0,Math.ceil((s.test.end-Date.now())/1000)),el=host.querySelector('#vtimer');
 if(el)el.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
 VanExamPlus.refresh(host,s.test,shelf.get(s.test.id),position);if(!left)submit();
}
function score(r){return r.points.reduce((sum,x,i)=>sum+(r.answers[Math.floor(i/10)]?.trim()?Number(x||0):0),0)}
function exam(){
 const test=shelf.get(s.test?.id);
 if(!s.test)return `<div class="vcols"><section class="vbox"><span class="veye">ĐỀ LUYỆN TỰ SOẠN · 120 PHÚT</span><h2>${test.title}</h2><p>Đề mới phỏng theo cấu trúc năm 2026. Khi nộp bài, bạn sẽ tự đối chiếu từng ý trước khi xem tổng điểm.</p>
 ${tags(['Đọc hiểu một văn bản nghị luận và trả lời 5 câu (4 điểm).','Viết đoạn nghị luận xã hội khoảng 200 chữ (2 điểm).','Phân tích một bài thơ trong bài văn khoảng 600 chữ (4 điểm).'])}
 <p>Đồng hồ tiếp tục chạy nếu rời trang. Bài được lưu trên máy và chốt khi hết giờ.</p>
 <div class="vactions">${btn('start','Bắt đầu 120 phút →','primary')}${btn('tab','Chọn đề khác','', 'de')}</div></section><aside><section class="vbox"><h3>Bài đã nộp</h3>${s.results.map((r,i)=>btn('result',esc(shelf.get(r.id).title)+' · '+new Date(r.at).toLocaleString('vi-VN')+' · '+fmt(score(r))+'/10','link',i)).join('')||'Chưa có bài thi.'}</section></aside></div>`;
 let a=s.test.answers, q=test.items[position];
 return `<div class="vhead"><strong id="vtimer" role="timer">120:00</strong><div class="vactions">${btn('hand','Nộp bài','primary')}</div></div>
 ${VanExamPlus.during(s.test,test,position)}<div class="vcols writing"><section class="vbox exam-scroll" tabindex="0" aria-label="Đọc ngữ liệu"><span class="veye">${esc(test.source)}</span><h2>${esc(test.title)}</h2>${shelf.passage(test,position)?'<div class="exam-source">Ngữ liệu kèm câu '+esc(shelf.label(test,position))+'</div><div class="vtext">'+esc(shelf.passage(test,position))+'</div>'+detail('Đọc lại văn bản chung','<div class="vtext">'+esc(test.text)+'</div>'):'<div class="vtext">'+esc(test.text)+'</div>'}</section>
 <section><div class="vchips">${test.items.map((it,i)=>btn('pos',esc(shelf.label(test,i))+(a[i]?.trim()?' ✓':''),i===position?'on':'',i)).join('')}</div><h3 class="exam-prompt">${esc(q[0])}</h3>
 <div class="vhead"><small>${fmt(q[1])} điểm</small><small id="vcount">${count(a[position])} chữ</small></div>
 <textarea id="vexam" rows="13" aria-label="Trả lời câu hiện tại" placeholder="Viết câu trả lời…">${esc(a[position])}</textarea>
 <div class="vactions">${position?btn('pos','← Trước','',position-1):''}${position<test.items.length-1?btn('pos','Câu tiếp →','primary',position+1):btn('hand','Nộp bài','primary')}<small id="vsaved"></small></div>
 <div id="vconfirm" class="vbox" hidden></div></section></div>`
}
let viewing=0;
function result(){
 const r=s.results[viewing],test=shelf.get(r.id);return `<div class="vhead"><div><span class="veye">TỰ CHẤM THEO TỪNG Ý</span><h2>${esc(test.title)}</h2></div>${btn('tab','← Phòng thi','link','test')}</div><div class="vbox"><h3 id="vtot">Đã ghi nhận ${fmt(score(r))}/10 điểm</h3><p>Đây là điểm bạn tự đánh giá theo đề luyện. Các ô chưa chọn tạm tính 0. Hãy đối chiếu cả những cách diễn đạt tương đương.</p><div class="vactions">${btn('paper','Tải bài thi')}<a class="vb" href="${shelf.url(test,'dan')}">Xem trọn dàn ý</a><a class="vb" href="${shelf.url(test,'mau')}">Xem bài mẫu</a></div></div>
 ${VanExamPlus.summary(r,test)}${detail('Đọc lại ngữ liệu',`<div class="vtext">${esc([test.text,...new Set(test.extra||[])].filter(Boolean).join('\n\n'))}</div>`)}
 ${test.items.map(([title,pts,criteria],i)=>detail(esc(shelf.label(test,i))+' · '+fmt(pts)+' điểm · '+count(r.answers[i])+' chữ',`<h3 class="exam-prompt">${esc(title)}</h3><div class="vquote">${esc(r.answers[i]||'Chưa trả lời')}</div>${criteria.map(([name,max,hint],j)=>`<label class="vcriterion"><span><strong>${esc(name)}</strong><small>${esc(hint)}</small></span><select aria-label="${esc(name)}" data-point="${i*10+j}" ${r.answers[i]?.trim()?'':'disabled'}><option value="">${r.answers[i]?.trim()?'Chưa chấm':'Bỏ trống · 0'}</option>${Array.from({length:Math.round(max*4)+1},(_,k)=>`<option value="${k/4}" ${r.answers[i]?.trim()&&r.points[i*10+j]===k/4?'selected':''}>${fmt(k/4)} / ${fmt(max)}</option>`).join('')}</select></label>`).join('')}${detail('Xem dàn ý',shelf.outline(test,i))}${detail('Xem lời giải minh họa',VanStudy.resultText(test,i))}`,i===0)).join('')}`
}
function submit(){
 if(!s.test)return;clearInterval(timer);s.results.unshift({id:s.test.id||"sach",at:Date.now(),answers:s.test.answers,points:[]});s.test=null;save();viewing=0;tab='result';render(true)
}
function render(up=false){
 if(!host)return;clearInterval(timer);
 if(s.test&&Date.now()>=s.test.end){submit();return}
 host.classList.add('van');host.classList.toggle('vl-big',!!s.large);
 host.innerHTML=(tab==='hoc'?hero():'')+nav()+'<p id="v-alert" role="status" hidden></p>'+({hoc:list,de:()=>shelf.view(shelfPage,s),mine,words,key,test:exam,result,compose}[tab]||list)();
 VanLab.restore(host,s);
 if(tab==='test'&&s.test){tick();timer=setInterval(tick,500)}
 const active=host.querySelector('.vnav .on');if(active){active.setAttribute('aria-current','page');const bar=active.parentElement;bar.scrollLeft=Math.max(0,active.getBoundingClientRect().left-bar.getBoundingClientRect().left-(bar.clientWidth-active.offsetWidth)/2)}
 if(up)window.scrollTo(0,0);
 if(tab==='de'&&/^de-\w+-(dan|mau|cham)-\d+$/.test(shelfPage)){
  const sheet=host.querySelector('.ps-sheet');
  if(sheet&&inPaper)requestAnimationFrame(()=>{
   if(sheet.isConnected)window.scrollTo(0,Math.max(0,sheet.querySelector('.ps-tabs').getBoundingClientRect().top+scrollY-4))
  })
 }
}
function download(body,name){
 const url=URL.createObjectURL(new Blob(['\uFEFF',body],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download=name+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function asPaper(r){const test=shelf.get(r.id);return test.title+'\n\n'+test.items.map((q,i)=>q[0]+'\n\n'+(r.answers[i]||'—')).join('\n\n')+'\n\nĐiểm tự chấm: '+fmt(score(r))+'/10'}
function click(e){
 inPaper=!!e.target.closest('.ps-tabs a,.ps-jump a,.vs-cross a,.ps-bottom a');
 const node=e.target.closest('button[data-v]'); if(!node)return;
 const {v,which:id}=node.dataset;
 if(v==='jumpkey'){const h=host.querySelector('#vl-k'+id);if(h){h.focus({preventScroll:true});h.scrollIntoView({block:'start'})}return}
 if(v==='fontsize'){s.large=!s.large;host.classList.toggle('vl-big',s.large);node.setAttribute('aria-pressed',s.large);save();return}
 if(v==='lab'){VanLab.action(node,s,save);return}
 if(v==='examplus'){VanExamPlus.action(node,s.test,shelf.get(s.test?.id),position,save);return}
 if(v==='drills'){VanDrills.action(node,s,save);return}
 if(v==='study'){VanStudy.action(node,s,save);return}
 if(v==='filter'){filter=id;render();return}
 if(v==='star'){let i=s.saved.indexOf(id);if(i<0)s.saved.push(id);else s.saved.splice(i,1);save();if(tab==='words'){const y=scrollY;render();scrollTo(0,y)}else node.textContent=i<0?'★ Đã lưu':'☆ Lưu câu';return}
 if(v==='favs'){limit=limit===-1?12:-1;render();return}
 if(v==='download'){download(data.filter(l=>s.work[l.id]?.draft||s.work[l.id]?.plan?.some(Boolean)).map(l=>[l.title,l.prompt,...s.work[l.id].plan,s.work[l.id].draft].join('\n\n')).concat(VanLab.drafts(s),s.results.map(asPaper)).join('\n\n──────────\n\n'),'So-bai-viet');return}
 if(openPage&&['tab','lesson'].includes(v)&&openPage(id))return;
 if(v==='tab'){if(/^de(-|$)/.test(id)){tab='de';shelfPage=id}else tab=id}
 if(v==='lesson'){lesson=by(id);if(!lesson)return;tab='compose'}
 if(v==='copy'){download(lesson.title+'\n\n'+work(lesson.id).draft,'Bai-viet-'+lesson.id);return}
 if(v==='compare'){
  let w=work(lesson.id); if(w.draft.trim().length<10){host.querySelector('#vdraft').focus();host.querySelector('#vsaved').textContent='Hãy thử viết ít nhất một câu.';return}
  w.show=true;save();let box=host.querySelector('#vfeedback');box.hidden=false;box.scrollIntoView({block:'start'});return
 }
 if(v==='finish'){
  const w=work(lesson.id);if(w.draft.trim().length<10){report('Viết câu trả lời trước khi lưu lần luyện.');return}
  if(w.last===w.draft.trim()){report('Bản này đã được lưu. Hãy sửa bài trước khi ghi nhận lần viết mới.');return}
  const n=w.checked.length,now=Date.now();w.edits.push({body:w.draft,at:now,n,missing:lesson.checks.filter((_,i)=>!w.checked.includes(i))});w.last=w.draft.trim();
  if(n<lesson.checks.length){w.stage=0}
  else if(w.done&&w.next&&now>=w.next)w.stage=Math.min(4,w.stage+1);
  w.done=now;w.next=w.stage===4?null:now+[1,3,7,14][w.stage]*day;
  if(!save())return;render();report(w.next?'Đã lưu. Ôn lại vào '+new Date(w.next).toLocaleDateString('vi-VN')+'.':'Bạn đã hoàn tất bốn mốc ôn.');return
 }
 if(v==='psfilter'){shelf.change(id,host,s);return}
 if(v==='psprint'){shelf.print(shelfPage);return}
 if(v==='psstart'||v==='start'){
  if(!s.test){
   const p=shelf.get(v==='start'?'sach':id);
   if(!shelf.full(p))return;
   if(v==='psstart'&&!confirm('Bắt đầu làm đề “'+p.title+'” trong '+(p.minutes||120)+' phút? Đồng hồ tiếp tục chạy khi bạn rời trang.'))return;
   s.test={id:p.id,end:Date.now()+(p.minutes||120)*60000,answers:Array(p.items.length).fill(''),position:0};position=0;
   if(!save()){s.test=null;return}
  }
  if(v==='psstart'&&openPage&&openPage('test'))return;
  tab='test'
 }
 if(v==='pos'&&s.test){position=+id;s.test.position=position;save()}
 if(v==='hand'&&s.test){let b=host.querySelector('#vconfirm');b.hidden=false;b.innerHTML=`<p>Bạn đã trả lời ${s.test.answers.filter(a=>a.trim()).length}/${s.test.answers.length} câu. Sau khi nộp, bạn không thể sửa câu trả lời.</p><div class="vactions">${btn('submit','Xác nhận nộp','primary') }${btn('pos','Viết tiếp','',position)}</div>`;b.scrollIntoView({block:'nearest'});return}
 if(v==='submit'){submit();return}
 if(v==='result'){viewing=+id;tab='result'}
 if(v==='paper'){download(asPaper(s.results[viewing]),'Bai-thi-Ngu-van');return}
 render(true)
}
function edit(e){
 const t=e.target,d=t.dataset;
 if(VanLab.input(t,s,save))return;
 if(t.matches('[data-vscore]')){VanStudy.score(t);VanLab.score(t,s,save);return}
 if(t.id==='ps-search'){shelf.search(t.value,host,s);return}
 if(t.id==='vw-search'){qry=t.value;host.querySelector('#vwords').innerHTML=wordResults();return}
 if(t.id==='vexam'&&s.test){if(s.test.end<=Date.now()){submit();return}
 s.test.answers[position]=t.value;VanExamPlus.refresh(host,s.test,shelf.get(s.test.id),position);const btn=host.querySelector('.vchips .on');btn.textContent=btn.textContent.replace(' ✓','')+(t.value.trim()?' ✓':'')}
 else if(t.id==='vdraft'){const w=work(lesson.id);w.draft=t.value;if(w.show&&(w.draft.trim().length<10||(w.done&&w.last!==t.value.trim()))){w.show=false;w.checked=[];host.querySelector('#vfeedback').hidden=true;host.querySelectorAll('#vfeedback details').forEach(box=>box.open=false);host.querySelectorAll('[data-check]').forEach(b=>b.checked=false);host.querySelector('#vnext').innerHTML=revision(lesson,w);host.querySelector('#vscore').textContent='0/'+lesson.checks.length+' tiêu chí';host.querySelector('[data-v="finish"]').textContent='Lưu lần viết và hẹn ôn'}}
 else if(d.plan!=null)work(lesson.id).plan[+d.plan]=t.value;
 else if(d.check!=null){const w=work(lesson.id);w.checked=Array.from(host.querySelectorAll('[data-check]:checked'),el=>+el.dataset.check);host.querySelector('#vnext').innerHTML=revision(lesson,w);host.querySelector('#vscore').textContent=w.checked.length+'/'+lesson.checks.length+' tiêu chí'}
 else if(d.point!=null){let r=s.results[viewing];r.points[+d.point]=t.value===''?null:+t.value;VanExamPlus.rescore(host,r,shelf.get(r.id));host.querySelector('#vtot').textContent='Đã ghi nhận '+fmt(score(r))+'/10 điểm'}
 else return;
 if(['vdraft','vexam'].includes(t.id))host.querySelector('#vcount').textContent=count(t.value)+' chữ';
 const note=host.querySelector('#vsaved');const ok=save();if(note)note.textContent=ok?'Đã lưu trên máy':'Không lưu được'
}
function unmount(){if(host){host.classList.remove('vl-big');host.removeEventListener('click',click);host.removeEventListener('input',edit);host=null}clearInterval(timer)}
window.Literature={mount(el,opt={}){unmount();host=el;openPage=opt.openPage;s=read();position=s.test?.position||0;tab=opt.tab||'hoc';if(/^de(-|$)/.test(opt.id||'')){tab='de';shelfPage=opt.id}if(by(opt.id)){lesson=by(opt.id);tab='compose'}host.addEventListener('click',click);host.addEventListener('input',edit);render()},unmount,stats(){s=read();return {total:data.length,done:done().length,due:due().length,writes:done().map(l=>s.work[l.id].done),tests:s.results.length,rec:suggest()?.id}}};
})();
