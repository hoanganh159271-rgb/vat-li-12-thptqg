(()=>{
'use strict';
// Tóm lược để tra cứu. Những mức này gắn với từng đề chính thức.
const reading=[
 ['1','Trước năm 1440','Tri thức nằm trong thư viện, tu viện, sau cổng sắt lâu đài và trên sách chép tay bằng da cừu.','0,5 nếu đủ thông tin hoặc nêu đúng sách chép tay bằng da cừu. 0,25 nếu chỉ nêu nhóm địa điểm. Có thể chép trọn câu.',.5],
 ['2','Câu chứa bằng chứng','Câu thứ năm của đoạn (4), nêu vai trò của bản in First Folio năm 1623 trong việc lưu giữ kịch Shakespeare.','0,5 nếu trích đúng, chỉ rõ đầu và cuối câu hoặc xác định chính xác vị trí. Ghi lẫn câu 4 và 5 được 0,25. Chỉ nêu một phần nội dung được 0.',.5],
 ['3','Giải nghĩa trong ngữ cảnh','“Tài sản bị giam cầm” gợi tri thức quý giá nhưng bị độc quyền, khó lan truyền. “Nhiên liệu” chỉ sức thúc đẩy xã hội phát triển.','Vế đầu có hai nét, giá trị và sự hạn chế tiếp cận, mỗi nét 0,25. Giải thích đúng vế sau được 0,5.',1],
 ['4','Quan hệ lập luận','Công nghệ in chi phối vận mệnh các quốc gia. Trước và sau khi có máy in, khả năng phổ biến tri thức và tác động đến xã hội thay đổi rõ rệt.','0,25 cho luận đề và luận điểm. Phần nhận xét có 3 ý, mỗi ý 0,25 gồm vai trò định hướng của luận đề, cách triển khai cụ thể như đối chiếu trước và sau năm 1440, thái độ ủng hộ tiến bộ và tự do tri thức.',1],
 ['5','Cộng hưởng trí tuệ và AI','Tri thức được chia sẻ, bổ sung để tạo giá trị mới. Dùng AI để tìm, tổng hợp và kết nối thông tin, sau đó kiểm tra và phát triển ý tưởng.','Khái niệm 0,25. Khai thác AI để mở rộng tư duy 0,25. Kiểm chứng, phản biện 0,25. Hình thành ý tưởng mới có ích 0,25.',1]
];
const short=[
 ['I. Nội dung','Xác định đúng yêu cầu từ góc nhìn người trẻ về giải pháp để Việt Nam có nhà phát minh công nghệ tầm thế giới.',.25],
 ['I. Giải pháp','Cá nhân gồm tư duy, thái độ và hành động. Phía xã hội có giáo dục, chính sách hoặc sự ủng hộ sáng tạo. Để đạt mức cao nhất, triển khai đủ ba mặt của cá nhân và ít nhất một hướng xã hội.',1],
 ['II. Lập luận','Thể hiện chính kiến, chọn thao tác phù hợp, lập luận chặt và có bằng chứng thuyết phục.',.5],
 ['III. Hình thức','Một đoạn mạch lạc, chuẩn ngôn ngữ, trình bày rõ. Mốc dung lượng trong bảng chấm đề này là 200 ± 100 chữ.',.25]
];
const long=[
 ['I. Nhận diện','Thơ tự do, đề tài thiên nhiên, những chiếc lá xưng “chúng ta”. Xác định hai chặng cảm xúc qua sự xuất hiện của chú bé.',.25],
 ['Trước khi chú bé đến','Sáu dòng đầu. Đọc trong đối sánh mùa, cảnh và kỉ niệm. Từ cái lạnh và nỗi buồn của lá rụng, làm rõ tiếc nuối thời xanh, quy luật đời người và ý nghĩa của việc dâng hiến.',.75],
 ['Khi chú bé đến','Liên hệ khu vườn với mái bếp. Lá nhận ra tình thương mẹ của chú bé và vui vì được nhóm lửa nấu cơm. Qua sự hóa thân ấy, phân tích giá trị của sống có ích và lòng vị tha.',.75],
 ['Đánh giá','Sự tương phản, hình ảnh giàu ý nghĩa, các biện pháp tu từ và giọng suy tư làm nổi bật niềm vui cống hiến.',.5],
 ['Liên hệ','Đối chiếu với câu thơ hoặc bài thơ khác, nêu điều rút ra cho đời sống.',.25],
 ['II. Lập luận','Chọn chi tiết, phân tích quan hệ giữa các hình ảnh, lí giải ý nghĩa và kết nối với tác phẩm khác, đời sống.',.75],
 ['III. Hình thức','Ba phần, diễn đạt và trình bày rõ, đúng ngữ pháp, chính tả. Mốc dung lượng trong bảng chấm đề này là 600 ± 200 chữ.',.75]
];
const prior=[
 ['I. Đọc hiểu','Truyện Những vùng trời khác nhau. Hai câu đầu mỗi câu 0,5. Ba câu sau mỗi câu 1,0. Có thể trình bày ý ngắn gọn bằng gạch đầu dòng.',4],
 ['II.1 · Đoạn văn học','Phân tích tình cảm Lê dành cho Sơn. Yêu cầu chung 0,5. Phân tích các sắc thái có dẫn chứng 1,0. Đánh giá 0,25. Sáng tạo 0,25.',2],
 ['II.2 · Bài xã hội','Về mối quan hệ giữa quê hương và Tổ quốc. Yêu cầu chung 1,0 gồm đúng vấn đề, dung lượng và bằng chứng từ văn bản lẫn đời sống. Mở và kết 0,5. Giải thích 0,5. Phân tích, chứng minh 1,0. Mở rộng và bài học 0,5. Sáng tạo 0,5.',4]
];
const sources=[
 ['Đề thi năm 2026','https://xaydungchinhsach.chinhphu.vn/thi-tot-nghiep-thpt-2026-de-thi-mon-ngu-van-11926061110312488.htm'],
 ['Đáp án 2026 · cả hai phần','https://bcp.cdnchinhphu.vn/334894974524682240/2026/6/19/1-dap-an-ngu-van-1781865752610483876298.pdf'],
 ['Hướng dẫn chấm 2026','https://bcp.cdnchinhphu.vn/334894974524682240/2026/6/19/1-huong-dan-cham-ngu-van-1-1781867078581937326965.pdf'],
 ['Bảng tiêu chí Viết 2026','https://xdcs.cdnchinhphu.vn/446259493575335936/2026/6/20/1-huong-dan-cham-rubric-17819154977311669234157.pdf'],
 ['Cục Quản lý chất lượng · 2025','https://vqa.moet.gov.vn/vi/news/tin-tuc-su-kien/cong-bo-dap-an-cac-mon-thi-cua-ky-thi-tot-nghiep-thpt-2025-208.html'],
 ['Đáp án 2025 · GDPT 2018','https://bna.1cdn.vn/2025/07/06/dap-an-chinh-thuc-mon-ngu-van-thi-tot-nghiep-thpt-nam-2025-cua-bo-gd-dt%281%29.pdf']
];
function table(label,rows,read=false){
 return `<table class="vr-table vr-official" aria-label="${label}"><thead><tr>${read?'<th scope="col">Câu</th>':''}<th scope="col">Nội dung</th><th class="vr-points" scope="col">Điểm</th></tr></thead><tbody>${rows.map(row=>{
  const [num,title,body,note,pts]=read?row:['',row[0],row[1],null,row[2]];
  return `<tr>${read?`<th scope="row">${num}</th>`:''}<td><strong>${title}</strong>${body}${note?`<span class="vr-level"><b>Hướng dẫn chấm</b> ${note}</span>`:''}</td><td class="vr-points">${VanGuide.fmt(pts)}</td></tr>`
 }).join('')}</tbody></table>`;
}
function render(verbs){
 return `<div class="vcols vr-key"><section>
 <span class="veye">ĐỀ CHÍNH THỨC · TỐT NGHIỆP THPT</span>
 <h2>Đáp án và thang điểm 2026</h2>
 <p>Bản tóm lược theo tài liệu của Bộ GDĐT. Điểm dưới đây dành riêng cho đề năm 2026. Trong kho đề, từng bài có hướng dẫn tự chấm riêng.</p>
 <div class="vl-scores" aria-label="Xem nhanh theo phần">${['Đọc hiểu','Đoạn văn','Bài văn'].map((n,i)=>`<button type="button" data-v="jumpkey" data-which="${i}"><span>${n}</span><strong>${[4,2,4][i]} đ</strong></button>`).join('')}</div>
 ${verbs}
 <h3 id="vl-k0" tabindex="-1">I. Đọc hiểu · 4,0 điểm</h3>
 <p>Trả lời đúng lệnh hỏi, có thể gạch đầu dòng. Chấp nhận cách diễn đạt tương đương. Câu sai hoặc bỏ trống được 0 điểm.</p>
 ${table('Đọc hiểu năm 2026',reading,true)}
 <h3 id="vl-k1" tabindex="-1">II. Viết · Câu 1 · 2,0 điểm</h3>
 <p>Đoạn nghị luận xã hội khoảng 200 chữ. Đọc cụm từ “làm thế nào” để tập trung vào giải pháp.</p>
 ${table('Đoạn nghị luận năm 2026',short)}
 <details><summary>Phân biệt các mức điểm giải pháp</summary><div class="vbody"><p>1,0 khi đủ ba ý cá nhân và một ý xã hội. 0,75 khi có hai ý cá nhân và một ý xã hội.</p><p>0,5 khi có một ý mỗi phía hoặc ba ý cùng một phía. 0,25 khi có một ý riêng lẻ hoặc hai ý phía xã hội. Xem bảng gốc khi bài có cách triển khai khác.</p></div></details>
 <h3 id="vl-k2" tabindex="-1">II. Viết · Câu 2 · 4,0 điểm</h3>
 <p>Bài khoảng 600 chữ phân tích <em>Những chiếc lá</em> của Nguyễn Đình Thi. Khi phân tích từng chặng, đi từ hình ảnh và thủ pháp đến tâm trạng, rồi rút ra ý nghĩa.</p>
 ${table('Bài nghị luận năm 2026',long)}
 <details><summary>So với đề năm 2025 · GDPT 2018</summary><div class="vbody">${table('Thang điểm năm 2025',prior)}<p>Năm 2025, đoạn văn phân tích truyện và bài văn bàn chuyện xã hội. Đọc lệnh đề trước khi chọn dàn ý.</p></div></details>
 </section>
 <aside><section class="vbox vr-links"><h3>Tài liệu đối chiếu</h3>${sources.map(([name,url])=>`<a class="vlink" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}</section>
 <section class="vbox"><h3>Trước khi chốt câu trả lời</h3><ol><li>Khoanh động từ và số vế cần làm.</li><li>Đánh dấu đúng đoạn, khổ hoặc cặp văn bản.</li><li>Trỏ vào chữ làm căn cứ cho từng ý.</li><li>Nếu đổi đáp án, chỉ rõ chi tiết nào khiến mình đổi cách hiểu.</li></ol>
 <a class="vb primary" href="#de-luyen">Luyện từng câu</a></section></aside></div>`;
}
window.VanReference={render};
})();
