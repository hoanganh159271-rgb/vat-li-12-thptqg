(()=>{
'use strict';
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const parts={doc:'Đọc hiểu',doan:'Viết đoạn',bai:'Viết bài'};
const titles={nl:'Nghị luận',tho:'Thơ',truyen:'Truyện',nlxh:'NLXH',kich:'Kịch và sáng tạo'};
const icons={all:'cards',doc:'doc',doan:'dan',bai:'write'};
const byId=new Map(VAN_PAPERS.map(p=>[p.id,p]));
// Each entry belongs to a specific question, independent of the reading passage.
// Use the question number printed in this collection (1-based). A reading unit spans 1–5.
const entries=[],groups=[];
function group(part,genre,guide,rows){
 const g={part,genre,guide,key:part+'-'+genre,units:[]};
 for(const [id,n,facet,aspect,subject,text] of rows){
  const p=byId.get(id);
  if(!p)continue;
  const x={p,part,genre,key:g.key,facet,aspect,subject,title:text||p.title,i:n-1,end:part==='doc'?5:n,
   focus:part==='doc'?'dh':String(n)};
  g.units.push(x);entries.push(x)
 }
 if(g.units.length)groups.push(g)
}
group('doc','nl','Tìm điều tác giả muốn khẳng định. Mỗi lí lẽ và dẫn chứng giúp làm rõ điều ấy thế nào?',[
 ['p17',1,'dan-chung','Dẫn chứng','Luận đề, hình ảnh biểu tượng và vai trò của dẫn chứng'],
 ['p46',1,'dan-chung','Dẫn chứng','Trải nghiệm cá nhân và sức thuyết phục của lập luận'],
 ['p57',1,'nhan-de','Nhan đề','Mục đích nghị luận, nhan đề và ngôn ngữ biểu cảm','Bắt đầu từ việc nhỏ'],
 ['p61',1,'luan-diem','Luận điểm','Quan hệ giữa luận đề và các luận điểm','Những mảnh ghép cuộc đời'],
 ['sach',1,'luan-diem','Luận điểm','Cách dùng một câu chuyện để làm sáng tỏ luận đề']
]);
group('doc','tho','Xác định tiếng nói trữ tình. Tìm từ ngữ, hình ảnh hoặc nhịp thơ cho thấy cảm xúc thay đổi.',[
 ['p13',1,'hinh-tuong','Hình tượng','Lời đối thoại và hình tượng hoa dại'],
 ['p15',1,'bieu-tuong','Biểu tượng','Phép lặp cấu trúc và biểu tượng con đường, hoàng hôn'],
 ['p53',1,'bieu-tuong','Biểu tượng','Chủ thể trữ tình, hình ảnh tuổi trẻ và con đường'],
 ['p63',1,'phep-lap','Phép lặp','Điệp cấu trúc, hình ảnh quê hương và người lính'],
 ['p65',1,'cam-hung','Cảm hứng','Cảm hứng chủ đạo và phép so sánh khi tả tiếng đàn']
]);
group('doc','truyen','Ai kể chuyện và ai chứng kiến sự việc? Lần theo một hành động hoặc lời thoại để lí giải nhân vật.',[
 ['p36',1,'ngoi-ke','Ngôi kể','Yếu tố kì ảo, phép nhân hóa và động cơ của bác Thông'],
 ['p55',1,'diem-nhin','Điểm nhìn','Ngôi kể, điểm nhìn và diễn biến tâm lí cô Hạnh','Trăng nơi đáy giếng']
]);
group('doan','tho','Bám đúng khía cạnh đề hỏi. Chọn hai chi tiết thơ, phân tích rồi nối chúng thành một nhận xét.',[
 ['p13',6,'cam-xuc','Mạch cảm xúc','Sự vận động cảm xúc của nhân vật trữ tình'],
 ['p65',6,'cam-xuc','Mạch cảm xúc','Cảm xúc của chủ thể trữ tình khi nghe tiếng đàn'],
 ['p15',6,'nghe-thuat','Nghệ thuật','Những nét đặc sắc nghệ thuật trong đoạn thơ'],
 ['p59',1,'nghe-thuat','Nghệ thuật','Nghệ thuật miêu tả cuộc gặp gỡ trong đoạn thơ lục bát'],
 ['p67',1,'buc-tranh','Bức tranh thiên nhiên','Thiên nhiên và cuộc sống trên biển qua hình ảnh thơ']
]);
group('doan','truyen','Chọn chi tiết về hành động, lời nói hoặc điểm nhìn. Giải thích điều chi tiết ấy cho thấy về nhân vật.',[
 ['p36',6,'pham-chat','Vẻ đẹp nhân vật','Vẻ đẹp tâm hồn bác Thông qua lựa chọn và lời thoại'],
 ['p14',1,'tam-trang','Diễn biến tâm trạng','Tâm trạng của Linh và tác dụng của điểm nhìn','Câu chuyện của Linh · Truyện tự soạn']
]);
group('doan','nlxh','Với đề hỏi cách làm, nêu việc cụ thể và tác dụng. Với đề hỏi vì sao, làm rõ nguyên nhân và ý nghĩa.',[
 ['p17',6,'giai-phap','Giải pháp','Giới trẻ tạo sức đề kháng văn hóa bằng cách nào?'],
 ['p46',6,'giai-phap','Giải pháp','Cách trở thành người đi tiên phong trong cộng đồng'],
 ['sach',6,'giai-phap','Giải pháp','Biến một câu hỏi nhỏ thành cơ hội học chung'],
 ['p55',6,'ban-luan','Bàn luận','Giới hạn của lòng tốt','Trăng nơi đáy giếng'],
 ['p57',6,'can-thiet','Sự cần thiết','Vì sao cần trở thành phiên bản tốt hơn của mình mỗi ngày?','Bắt đầu từ việc nhỏ']
]);
group('bai','tho','Khi so sánh, đặt hai đoạn thơ cạnh nhau theo cùng một tiêu chí. Khi phân tích một bài, lần theo các bước chuyển của cảm xúc hoặc nhận thức.',[
 ['p44',1,'so-sanh','So sánh hình tượng','Hai cách cảm nhận và thể hiện hình tượng Tổ quốc'],
 ['p61',6,'so-sanh','So sánh hình tượng','Hình tượng dòng sông trong hai đoạn thơ','Hai hình tượng dòng sông'],
 ['sach',7,'phan-tich','Phân tích một bài thơ','Sự thay đổi trong cách nhìn của nhân vật “tôi”','Bên ô cửa']
]);
group('bai','truyen','Đặt hai nhân vật hoặc đoạn trích trên cùng một trục so sánh. Dùng dẫn chứng từ cả hai phía để lí giải nét chung và nét riêng.',[
 ['p55',7,'nhan-vat','So sánh nhân vật','Cô Hạnh và Sao trong hai truyện ngắn'],
 ['p57',7,'doan-trich','So sánh đoạn trích','Nội dung và nghệ thuật của hai trích đoạn','Dì Hảo và Mùa lạc']
]);
group('bai','nlxh','Xác định luận đề, nêu quan điểm và chọn dẫn chứng. Thử đặt một tình huống ngược lại để kiểm tra giới hạn của lập luận.',[
 ['p13',7,'hai-ve','Vấn đề hai mặt','Vượt giới hạn hay ở lại trong vùng an toàn?'],
 ['p15',7,'y-kien','Bàn về ý kiến','Nỗ lực theo đuổi mục tiêu khi kết quả chưa chắc chắn'],
 ['p63',6,'y-kien','Bàn về ý kiến','Trở thành ánh sáng trong cuộc đời người khác'],
 ['p17',7,'y-nghia','Ý nghĩa','Hiểu mình và hiểu cuộc sống trên đường trưởng thành'],
 ['p65',7,'y-nghia','Ý nghĩa','Sự cần thiết phải nuôi dưỡng trái tim ấm áp'],
 ['p36',7,'loi-song','Lối sống','Vun đắp ước mơ từ những việc nhỏ mỗi ngày'],
 ['p46',7,'trach-nhiem','Trách nhiệm','Kiến tạo một thế giới đáng sống cho thế hệ sau']
]);
group('bai','kich','Đề cho phép chọn tác phẩm. Bài mẫu dùng kịch để đối chiếu tích truyện gốc với cách nhà viết kịch tiếp nhận và sáng tạo.',[
 ['p33',1,'sang-tao','Vay mượn và cải biến','Từ tích dân gian đến kịch Hồn Trương Ba, da hàng thịt','Vay mượn, cải biến và sáng tạo trong văn học']
]);
const find=(p,i)=>entries.find(x=>x.p===p&&i>=x.i&&i<x.end);
const title=g=>g==='nlxh'?'Nghị luận xã hội':titles[g];
const link=(key='')=>VanShelf.url()+(key?'-'+key:'');
const unitLink=(x,k='doc')=>VanShelf.url(x.p)+'-'+k+'-'+x.focus;
const active=(y,n)=>y===n?'aria-current="page"':'';
const locked=(x,s)=>s.test&&(s.test.id||'sach')===x.p.id;
const label=x=>parts[x.part]+' · '+titles[x.genre];
let last='';
function switcher(part='all'){
 if(part==='all')last='';
 return `<nav class="vg-nav" aria-label="Xếp đề theo phần">${Object.entries({all:'Tất cả đề',...parts}).map(([id,n])=>`<a href="${link(id==='all'?'':id)}" ${active(part,id)}>${VanStudy.icon(icons[id],19)}<span>${n}</span><b>${id==='all'?byId.size:entries.filter(x=>x.part===id).length}</b></a>`).join('')}</nav>`
}
function summary(p,s){
 return `<nav class="vg-map" aria-label="Các phần của ${esc(p.title)}">${entries.filter(x=>x.p===p).map(x=>`<a href="${unitLink(x)}" class="vg-${x.genre}"><span>${parts[x.part]}</span><strong>${titles[x.genre]}${x.part!=='doc'&&!locked(x,s)?' · '+esc(x.aspect):''}</strong><i>›</i></a>`).join('')}</nav>`
}
function row(x,s){
 const {p,i,title}=x,reading=x.part==='doc',busy=locked(x,s);
 const points=p.items.slice(i,x.end).reduce((a,q)=>a+q[1],0);
 const attempted=Array.from({length:x.end-i},(_,n)=>s.lab?.[p.id+'.'+(i+n)]);
 const n=attempted.filter(w=>w?.done).length,draft=attempted.some(w=>!w?.done&&(w?.plan?.trim()||w?.draft?.trim()));
 const status=busy?'Đang thi':n?`Đã tự chấm ${n}/${x.end-i}`:draft?'Có nháp':'';
 const name=reading?title:x.subject,subtitle=reading?x.subject:title;
 return `<article class="vg-row" data-paper="${p.id}" data-q="${x.i+1}">
 <div class="vg-art">${VanScene(p.id)}</div><div class="vg-info"><small>${esc(x.aspect)} · ${reading?'5 câu':esc(VanShelf.label(p,i))} · ${points} điểm${status?' · '+status:''}</small>
 <h4><a href="${unitLink(x)}">${esc(name)}</a></h4><p>${esc(subtitle)}</p></div>
 <div class="vg-links">${busy?'':`<a class="vb primary" href="${VanLab.path(p,i)}">${reading?'Luyện đọc':'Viết thử'} →</a>`}
 <a href="${unitLink(x)}">${reading?'Đọc 5 câu':'Xem đề'}</a>${busy?'':[['dan','Dàn ý'],['mau','Mẫu'],['cham','Chấm']].map(([id,n])=>`<a href="${unitLink(x,id)}">${n}</a>`).join('')}</div></article>`
}
function browse(route,s){
 const [,part,genre]=route.split('-'),aspect=route.split('-').slice(3).join('-'),list=groups.filter(g=>g.part===part);
 const pick=list.find(g=>g.genre===genre),shown=pick?[pick]:list;
 const options=pick?[...new Map(pick.units.map(x=>[x.facet,x.aspect]))]:[];
 const facet=options.some(([v])=>v===aspect)?aspect:'';
 last=part+(pick?'-'+genre:'')+(facet?'-'+facet:'');
 const num=list.reduce((n,g)=>n+g.units.length,0);
 const facetLink=(path,name,n,sel)=>`<a href="${link(path)}" ${sel?'aria-current="page"':''}>${esc(name)}<b>${n}</b></a>`;
 return `<section class="ps vg-view"><div class="vg-top"><h2>Kho đề Ngữ văn</h2><a class="vb link" href="${VanShelf.url()}-luyen">Luyện từng câu →</a></div>${switcher(part)}
 <nav class="vg-type" aria-label="Thể loại">${facetLink(part,'Tất cả',num,!pick)}${list.map(g=>facetLink(g.key,titles[g.genre],g.units.length,pick===g)).join('')}</nav>
 ${options.length>1?`<nav class="vg-type vg-facets" aria-label="Khía cạnh"><strong>Khía cạnh</strong>${facetLink(pick.key,'Tất cả',pick.units.length,!facet)}${options.map(([id,n])=>facetLink(pick.key+'-'+id,n,pick.units.filter(x=>x.facet===id).length,facet===id)).join('')}</nav>`:''}
 ${shown.map(g=>{
 const units=g.units.filter(x=>!facet||x.facet===facet);
 return `<section class="vg-group vg-${g.genre}" data-section="${g.key}"><div class="vg-heading"><h3>${parts[part]} · ${title(g.genre)} <b>${units.length}</b></h3>${pick?'':`<a href="${link(g.key)}">Xem riêng →</a>`}<p>${esc(g.guide)}</p></div>${units.map(x=>row(x,s)).join('')}</section>`
 }).join('')}</section>`
}
function context(p,i,s,practice=false){
 const x=find(p,i);
 if(!x||locked(x,s))return '';
 const back=last===x.part||last===x.key||last===x.key+'-'+x.facet?last:x.key;
 const sibling=x.part==='doc'&&practice?`<nav aria-label="Câu đọc hiểu">${p.items.slice(0,x.end).map((q,j)=>`<a href="${VanLab.path(p,j)}" ${active(i,j)}>${j+1}</a>`).join('')}</nav>`:'';
 return `<div class="vg-crumb"><a href="${link(back)}">← ${label(x)}</a>${x.part==='doc'?'':`<small>${esc(x.aspect)}</small>`}${sibling}</div>`
}
function filters(list,selected){
 return `<optgroup label="Phần và thể loại">${groups.map(g=>`<option value="${g.key}" ${g.key===selected?'selected':''}>${label(g)} (${list.filter(x=>find(x.p,x.i)?.key===g.key).length})</option>`).join('')}</optgroup>`
}
function keywords(x){return x?[parts[x.part],titles[x.genre],title(x.genre),x.aspect,x.subject,x.title].join(' '):''}
const format=k=>{const g=groups.find(y=>y.key===k);return g?label(g):''};
window.VanGenres={switcher,summary,browse,context,filters,find,keywords,format,label,
 isGroup:route=>Object.hasOwn(parts,route.split('-')[1]),
 paperText:p=>entries.filter(x=>x.p===p).map(keywords).join(' '),
 hasReading:p=>find(p,0)?.part==='doc'};
})();


