/* Mỗi câu có phạm vi, gợi ý, cách giải và các hàng điểm.
   Không tự nội suy các nấc điểm khi nguồn chỉ nêu một vài mức. */
(() => {
'use strict';
const refs = {
  "p13": "https://khoahoc.vietjack.com/thi-online/de-thi-thu-tot-nghiep-thpt-mon-ngu-van-so-gd-dt-bac-giang-co-dap-an/164201",
  "p15": "https://www.studocu.vn/vn/document/truong-trung-hoc-pho-thong-luc-nam/thien-moc/de-thi-thu-tot-nghiep-lan-3-khoi-12-mon-ngu-van-dap-an-yen-the/133993730",
  "p57": "https://www.scribd.com/document/1021876153/15-%C4%90%E1%BB%81-thi-th%E1%BB%AD-TN-THPT-mon-Ng%E1%BB%AF-V%C4%83n-N%C4%83m-2025-S%E1%BB%9F-GD-%C4%90T-Ninh-Binh-L%E1%BA%A7n-2",
  "p61": "https://www.soandethi.com/exams/de-kiem-tra-cuoi-hoc-ki-1-ngu-van-12-nam-hoc-2026-2027-so-gd-dt-ha-tinh-de-tham-2aca9d5c-cf33-465d-b5ad-b3bd33823488",
  "p63": "https://www.soandethi.com/exams/de-kiem-tra-cuoi-hoc-ki-1-ngu-van-12-nam-hoc-2026-2027-so-gd-dt-ha-noi-co-dap-an-cd6a19f6-f5de-4e84-bb24-33e40e6202b9",
  "p36": "https://www.soandethi.com/exams/de-kiem-tra-cuoi-ki-1-ngu-van-12-so-gd-dt-lang-son-2026-2027-co-dap-an-63b1535e-5366-4f12-b65c-758d693e77b0",
  "p13b": "https://it.scribd.com/document/863245323/B%E1%BA%AEC-GIANG-THI-TH%E1%BB%AC-L%E1%BA%A6N-1"
};
const sources = {
 p13: 'Đối chiếu bản đăng lại đề Bắc Giang. Giữ cách ghi tên hoa của ngữ liệu trên web. Một số bản ghi “hoa diếp” thay cho “hoa điệp”.',
 p15: 'Bản hướng dẫn Yên Thế đọc được các mức cho I.1, I.2, I.4 và I.5. Các phần còn lại dùng điểm luyện tập.',
 p36: 'Tham khảo lời giải Lạng Sơn trên Soạn Đề Thi. Điểm nhỏ dùng để tự rà.',
 p57: 'Đối chiếu bản đăng lại hướng dẫn khảo sát Ninh Bình lần 2. Câu I.2 chấp nhận hai trong ba đặc điểm.',
 p61: 'Tham khảo lời giải Hà Tĩnh trên Soạn Đề Thi. Giữ bài so sánh 6,0 điểm của đề này.',
 p63: 'Tham khảo lời giải Hà Nội trên Soạn Đề Thi. Giữ bài nghị luận xã hội 6,0 điểm của đề này.'
};
const q = (scope, hint, method, rows) => ({scope, hint, method, rows});
const r = (label, max, text, note='', levels=null) => [label, max, text, note, levels];
const line = (label, text) => r(label,.25,text);
const one = (label, text) => r(label,.5,text,'Đúng ý 0,5 điểm. Sai hoặc bỏ trống 0 điểm.',[0,.5]);
const pair = (label, text, note='Đủ hai ý 0,5 điểm. Đạt một ý 0,25 điểm.') => r(label,.5,text,note);
const three = (label, text) => r(label,1,text,'Ba ý 1,0 điểm. Hai ý 0,75 điểm. Một ý 0,5 điểm.',[0,.5,.75,1]);
const explanation = 'Có cả nhận định và lí giải thuyết phục 0,5 điểm. Nêu đúng nhưng lí giải còn sơ lược 0,25 điểm.';
const quality = 'Có căn cứ và phân tích rõ 0,5 điểm. Mới nêu được một phần 0,25 điểm.';
const expression = line('d. Diễn đạt','Viết đúng chính tả, dùng từ và đặt câu chuẩn, các câu liên kết mạch lạc.');
const creative = line('e. Sáng tạo','Có phát hiện riêng thuyết phục hoặc cách diễn đạt giàu sức gợi.');
const form = line('a. Hình thức và dung lượng','Viết một đoạn nghị luận liền mạch, khoảng 200 chữ.');
const essay = line('a. Bố cục và dung lượng','Bài khoảng 600 chữ, có mở bài, thân bài và kết bài.');
const argument = pair('II. Lập luận','Nêu rõ quan điểm, sắp xếp lí lẽ hợp lí. Dùng bằng chứng cụ thể và phân tích để làm rõ nhận định.','Lí lẽ và bằng chứng gắn kết 0,5 điểm. Lập luận còn mỏng hoặc dẫn chứng chưa rõ 0,25 điểm.');
const paragraph = line('III. Hình thức và ngôn ngữ','Một đoạn khoảng 200 chữ, câu văn liên kết, diễn đạt rõ, đúng chính tả và ngữ pháp.');
const individual = pair('e. Sáng tạo','Có góc nhìn riêng thuyết phục và cách diễn đạt mới mẻ, phù hợp.');
const proof = 'Lí lẽ rõ, có phân tích dẫn chứng 0,75–1,0 điểm. Có ý đúng nhưng lập luận lỏng hoặc thiếu dẫn chứng 0,25–0,5 điểm.';
const rubric = {
p13: [
 q('Toàn bài · các dòng thơ','Chọn một dòng ngắn và một dòng dài. Đọc thành tiếng, gạch dưới từng tiếng.',
 'So sánh số tiếng rồi gọi tên thể thơ. Đề hỏi dấu hiệu, nên chỉ ghi tên thể sẽ thiếu căn cứ.',[
 one('Dấu hiệu','Số tiếng ở các dòng thơ không đều. Đó là dấu hiệu của thể thơ tự do.')]),
 q('Chỉ bốn dòng được trích','Tìm từ được lặp ở đầu ba dòng. Ở dòng còn lại, từ ấy nằm sau cụm chỉ vị trí.',
 'Chép bốn cụm chỉ hoa theo đúng thứ tự. Giữ từ chỉ sắc, dáng và dừng ở cuối đoạn trích.',[
 r('Các hình ảnh',.5,'Hoa nếp mỏng manh, hoa điệp vàng cô độc, hoa nghệ dại ngẩn ngơ, hoa sim tím một nỗi buồn hoang dã.','Đúng 3–4 hình ảnh được 0,5 điểm. Đúng 2 hình ảnh được 0,25 điểm. Dưới 2 hình ảnh được 0 điểm.')]),
 q('Bốn dòng có lời nhắn với “anh”','Thử bỏ lời gọi “anh” và đọc lại. Người nói còn đang tâm tình với ai? Vì sao lại thôi hỏi tên hoa?',
 'Từ cách xưng hô, chỉ ra giọng điệu. Đặt việc không biết tên cạnh sức sống của hoa để lí giải tình cảm người nói.',[
 three('Hiệu quả đối thoại','Lời ngỏ với “anh” tạo giọng thủ thỉ, tha thiết, kéo người đọc vào cuộc trò chuyện.\nHoa dù vô danh vẫn đẹp và sống mãnh liệt khắp núi rừng.\nNgười nói vừa nâng niu, cảm phục vừa xót xa cho thân phận hoa dại.')]),
 q('Toàn bài · hình tượng hoa','Theo dõi lần lượt nơi hoa mọc, sự chăm sóc hoa nhận được và màu sắc của cả núi.',
 'Gom các chi tiết thành ba nét. Mỗi nét cần nói rõ hoa như thế nào, tránh kể lại hành trình leo núi.',[
 three('Đặc điểm','Hoa mọc khắp núi, loài quen lẫn loài lạ, mỗi loài một sắc vẻ.\nHoa tự mọc, ít được chăm chút, dễ bị bỏ quên hoặc giẫm lên.\nHoa có sức sống bền bỉ, lặng lẽ góp sắc làm đẹp cả rừng.')]),
 q('Ba dòng cuối đề dẫn · liên hệ bản thân','Điều gì được nhìn thấy khi ngắm cả ngọn núi? Điều gì người ta dễ bỏ sót dưới chân?',
 'Nêu tình cảm của người nói trước, rồi rút ra một bài học ứng xử có quan hệ trực tiếp với hình ảnh ấy.',[
 pair('Tình cảm','Người nói cảm phục hoa đã góp sắc cho núi và xót xa khi từng bông bị lãng quên.'),
 pair('Bài học','Cần trân trọng những đóng góp âm thầm làm nên thành quả chung. Ví dụ, khi nhóm được khen, tôi ghi nhận cả bạn lặng lẽ soát từng lỗi.','Bài học hợp lí gắn với đoạn thơ 0,5 điểm. Còn chung chung 0,25 điểm. Có thể chọn bài học khác.')]),
 q('Toàn bài · tâm trạng người ngắm hoa','Dừng ở “bỗng”, “một nhành hoa”, “không phải” và “lại nở”. Tâm trạng sau mỗi dấu mốc có gì khác?',
 'Dùng từ nối chỉ sự chuyển biến. Sau mỗi cảm xúc, chọn một chữ giải thích nguyên nhân của bước chuyển. Cuối đoạn, lí giải vì sao niềm vui lại đi cùng xót xa.',[
 form,line('b. Vấn đề','Sự thay đổi cảm xúc của nhân vật trữ tình trước hoa dại Hoàng Liên.'),
 r('c. Phân tích',1,'Sau chặng đường mỏi mệt, “bỗng” đánh dấu niềm vui bất ngờ. Điệp ngữ và phép liệt kê đưa cảm xúc sang bâng khuâng, đồng điệu với từng bông.\nTừ lời ngỏ đến thế đối lập giữa từng bông và cả núi, niềm xót xa đan với lòng cảm phục sức sống và sự hiến dâng của hoa.',proof),expression,creative]),
 q('Cả hai thái độ của người trẻ trong lời dẫn','Một lựa chọn quen thuộc khi nào giúp ta an tâm, khi nào lại cản ta trưởng thành?',
 'Giải thích hai thái độ, phân tích nguyên nhân và hệ quả của từng bên. Dùng cùng một tình huống để thử quan điểm rồi đề xuất cách bước ra có chuẩn bị.',[
 essay,one('b. Vấn đề','Khát vọng vượt giới hạn và tâm lí e ngại rời vùng an toàn của người trẻ.'),
 r('c. Triển khai',2.5,'Vùng an toàn là phạm vi quen thuộc, ít rủi ro. Khát vọng phát triển thôi thúc thử sức, còn sợ thất bại dễ khiến người trẻ thu mình.\nPhân tích cơ hội tích lũy năng lực và nguy cơ bỏ lỡ trải nghiệm bằng dẫn chứng. Phân biệt thận trọng với né tránh, can đảm với liều lĩnh.\nNêu chính kiến và một bước thử có chuẩn bị, biết đánh giá kết quả để điều chỉnh.','2,0–2,5 khi lí lẽ và minh chứng thuyết phục. 1,25–1,75 khi có lí lẽ nhưng bằng chứng yếu. 0,25–1,0 khi triển khai rời rạc, sơ lược.'),expression,individual])
],
p15: [
 q('Toàn đoạn trích','Đặt dòng cầu khẩn rất ngắn cạnh một dòng bắt đầu bằng “Giữa”.','Đếm số tiếng, nhận xét sự chênh lệch rồi kết luận. Nhịp điệu chỉ là căn cứ bổ sung.',[
 one('Dấu hiệu','Số tiếng mỗi dòng thay đổi, cho thấy đoạn trích viết theo thể thơ tự do.')]),
 q('Khổ đầu và khổ cuối','Tìm cả hai lần lặp điều kiện “Nếu…”. Ở mỗi lần, đọc tiếp một dòng.',
 'Giữ cả mốc thời gian trong lời khuyên đầu và cách đi tiếp trong lời khuyên sau.',[
 line('Lần thứ nhất','Dừng lại trước lúc kịp hoàng hôn.'),line('Lần thứ hai','Dừng lại rồi bước đi một con đường khác bằng niềm tin.')]),
 q('Năm dòng được trích','Đọc dọc đầu các dòng rồi đối chiếu “nỗi đau” với điều được tìm thấy ngay sau đó.',
 'Gọi tên phần lặp và phần thay đổi. Từ nhịp câu rút ra thái độ sống được nhấn mạnh qua những cặp hình ảnh trái chiều.',[
 line('Cấu trúc','Bốn dòng cùng mở bằng “Giữa” và một hoàn cảnh, tiếp đến là điều có thể nảy sinh trong hoàn cảnh ấy.'),
 line('Nhịp điệu','Nhịp nối tiếp, giọng tự nhủ tha thiết, các ý liên kết chặt chẽ.'),
 line('Nội dung','Trong đau đớn vẫn có thể tìm được bình yên, giữa đêm tối con người có thể tự tạo ánh sáng.'),
 line('Thái độ','Khơi dậy niềm tin và sự chủ động tìm lối đi trong nghịch cảnh.')]),
 q('Hai dòng đầu · hai biểu tượng','Một hình ảnh trả lời “đi đâu”, hình ảnh kia trả lời “đến bao giờ”. Từ “trước” cho biết điều gì?',
 'Tách nghĩa tượng trưng của từng hình ảnh. Gắn mốc thời gian với quyết định dừng và đổi hướng.',[
 one('Con đường','Hành trình sống, mục tiêu hoặc hướng đi mỗi người đã lựa chọn.'),
 one('Hoàng hôn','Thời điểm ngày sắp tàn gợi giới hạn của cơ hội. Cần kịp đổi hướng khi còn có thể.')]),
 q('Hai dòng đề dẫn · suy nghĩ cá nhân','Sau động từ “dừng” còn động từ nào? Vì sao hai hành động ấy đi liền nhau?',
 'Tóm tắt ý thơ trong một câu, dành phần chính cho ý nghĩa của lựa chọn mới đối với bản thân. Nêu lí do để phân biệt đổi hướng với bỏ cuộc.',[
 line('Ý thơ','Khi đường cũ không còn phù hợp, ta có thể dừng đúng lúc và tin vào hướng đi mới.'),
 r('Ý nghĩa',.75,'Đổi hướng sau khi cân nhắc cho thấy bản lĩnh chịu trách nhiệm. Lựa chọn mới giúp ta khám phá khả năng, thoát bế tắc và trưởng thành từ trải nghiệm cũ.','Lí giải thuyết phục được 0,75 điểm. Khi luyện, có thể tự ghi 0,25–0,5 nếu mới nêu ý hoặc làm rõ một phần.')]),
 q('Toàn đoạn thơ · nghệ thuật','Đọc riêng hai khổ có cùng câu mở. Lời khuyên ở lần trở lại đã phát triển thế nào?',
 'Chọn hai nét có quan hệ với nhau. Với mỗi nét, dẫn một cụm từ, giải thích sức gợi rồi đánh giá tác dụng chung đối với giọng thơ.',[
 form,line('b. Vấn đề','Đặc sắc nghệ thuật trong cách Nguyễn Phong Việt nói về lựa chọn đường đời.'),
 r('c. Phân tích và đánh giá',1,'Dòng dài ngắn linh hoạt xen tiếng khẩn cầu tạo giọng vừa suy tư vừa tha thiết.\nKết cấu “Nếu… Thì…” trở lại với một hướng đi mới. Điệp cấu trúc “Giữa…” và các cặp đối lập làm nổi bật khả năng tìm ra hi vọng. Lời khuyên trở thành lời tâm tình giàu sức thuyết phục.',proof),expression,creative]),
 q('Hai vế nhận định · tuổi trẻ','Nếu đã cố mà chưa đạt đích, nỗ lực còn giá trị gì? Một kết quả tốt cần thêm điều kiện nào?',
 'Phân biệt điều cần có với điều bảo đảm thành công. Bàn cả biểu hiện, giá trị, cách nỗ lực và giới hạn. Dùng một trường hợp thất bại dẫn tới đổi phương pháp để kiểm tra lí lẽ.',[
 r('a. Yêu cầu chung',1,'Bàn về nỗ lực theo đuổi mục tiêu của tuổi trẻ. Bài khoảng 600 chữ, dùng bằng chứng xác thực, phù hợp.','Đúng trọng tâm 0,5 điểm. Đúng dung lượng 0,25 điểm. Có bằng chứng phù hợp 0,25 điểm.'),
 pair('b1. Mở và kết','Dẫn từ nhận định vào vấn đề. Khép lại bằng quan điểm về cách theo đuổi mục tiêu.'),
 pair('b2. Giải thích','Nỗ lực là bền bỉ hành động để đạt đích đã chọn. Nỗ lực cần thiết nhưng kết quả còn tùy phương pháp, điều kiện và thời cơ.'),
 r('b3. Phân tích, chứng minh',1,'Mục tiêu định hướng việc làm. Luyện tập, nhận phản hồi và sửa sai giúp người trẻ tích lũy năng lực, bản lĩnh, tạo cơ hội thành công. Dẫn một trường hợp và phân tích sự thay đổi.',proof),
 pair('b4. Mở rộng và bài học','Phân biệt kiên trì với cố chấp. Chia mục tiêu thành việc đo được, định kì xem lại cách làm.'),
 pair('b5. Sáng tạo','Lí giải được một nghịch lí bằng góc nhìn riêng, diễn đạt có sức gợi.',quality)])
],
p17: [
 q('Toàn văn · nhất là đoạn (3) và (5)','Tạm bỏ các ví dụ về Internet. Vấn đề nào bao quát cả nguy cơ lẫn giải pháp?',
 'Nêu việc cần làm, đối tượng cần bảo vệ và hoàn cảnh đặt ra vấn đề trong một câu.',[
 one('Luận đề','Cần giữ gìn và phát huy bản sắc văn hóa dân tộc trong quá trình hội nhập, toàn cầu hóa.')]),
 q('Chỉ đoạn (3) và (5)','Tìm các từ vốn thuộc đời sống vật chất hoặc cơ thể được dùng để nói về văn hóa.',
 'Ghi từng cụm theo số đoạn. Phân biệt hình ảnh ẩn dụ với phần giải thích tác dụng.',[
 line('Đoạn (3)','“bộ lọc đủ mạnh”, “sức mạnh nội sinh”, “cội rễ”.'),line('Đoạn (5)','“sức đề kháng văn hóa”, “bộ lọc”, “vách ngăn cần thiết”.')]),
 q('Nhận định ở đoạn (2) · soi bằng (3) và (4)','Thứ có thể bị vượt qua ở đây là ranh giới địa lí hay một hệ giá trị? Đoạn sau nêu nguy cơ nào?',
 'Giải nghĩa hai hình ảnh trong ngữ cảnh, ghép lại thành lời cảnh báo và chỉ ra điều tác giả muốn người đọc nhận thức.',[
 line('“Biên cương”','Phạm vi các giá trị văn hóa, tư tưởng làm nên bản sắc và sự độc lập tinh thần của một dân tộc.'),
 line('“Xâm lấn”','Nội dung từ bên ngoài lan nhanh qua các nền tảng số, có thể lấn át giá trị bản địa.'),
 pair('Ý cả câu','Tiếp nhận thiếu chọn lọc dễ làm lệch nhận thức, lối sống và mai một bản sắc. Lời cảnh báo đặt ra yêu cầu chủ động chọn lọc khi hội nhập.')]),
 q('Dẫn chứng ở đoạn (4) · liên hệ ý đoạn (2)','Tìm hai nhóm hậu quả sau các từ “Đã có” và “Không ít”. Mỗi nhóm làm rõ nhận định gì?',
 'Tách phần chỉ ra sự việc và phần phân tích sức thuyết phục. Liên hệ độ gần gũi, mức độ hậu quả với thái độ của tác giả.',[
 line('Dẫn chứng','Một số bạn lệ thuộc Internet, xa rời giao tiếp, rơi vào cô đơn, trầm cảm. Có bạn bị lôi kéo vào tệ nạn, gây hại cho mình và người khác.'),
 line('Nội dung','Cụ thể hóa tác hại của việc sử dụng công nghệ thiếu tỉnh táo đối với đời sống tinh thần và hành vi của giới trẻ.'),
 line('Lập luận','Sự việc quen thuộc, hậu quả tăng dần khiến lời cảnh báo xác thực và thuyết phục.'),
 line('Thái độ','Bộc lộ nỗi lo của tác giả, nhắc người trẻ cân bằng đời sống trên mạng và ngoài đời.')]),
 q('Ý kiến ở đoạn (5) · lập trường của em','Nếu tiếp nhận mọi trào lưu hoặc khước từ tất cả, ta sẽ đánh mất điều gì ở mỗi thái cực?',
 'Nêu mức độ đồng tình. Lí giải cả căn cứ chọn lọc lẫn lợi ích của việc tiếp thu. Theo gợi ý trên phiếu, khép lại bằng một việc em sẽ làm.',[
 line('Quan điểm','Có thể đồng tình, đồng tình một phần hoặc không đồng tình.'),
 pair('Lí giải','Ví dụ, tôi đồng tình. Hiểu truyền thống giúp ta nhận ra điều phù hợp, tránh đánh mất bản sắc. Học cái hay của thế giới còn giúp làm mới văn hóa dân tộc.',explanation),
 line('Bài học theo phiếu ôn tập','Tôi cần hiểu nét riêng của quê mình và kiểm tra nguồn trước khi chia sẻ một trào lưu mới.')]),
 q('Đoạn (5) · cách làm của giới trẻ','Thử hình dung một clip xuyên tạc phong tục đang được chia sẻ. Bạn sẽ kiểm tra điều gì trước khi bấm chia sẻ?',
 'Biến từng lời khuyên thành hành động có thể thực hiện. Giải thích hành động ấy ngăn tác động xấu hoặc lan tỏa điều tốt như thế nào.',[
 line('I. Vấn đề','Cách người trẻ hình thành khả năng chọn lọc văn hóa khi hội nhập.'),
 pair('Nền tảng','Hiểu truyền thống và tôn trọng khác biệt để có cơ sở đánh giá cái mới, tránh chạy theo trào lưu lẫn khép kín.'),
 pair('Hành động','Kiểm tra nguồn, từ chối lan truyền nội dung độc hại. Chủ động tìm hiểu, sáng tạo và giới thiệu giá trị tốt đẹp của văn hóa Việt.'),
 argument,paragraph]),
 q('Đề viết độc lập · ý nghĩa của hai sự thấu hiểu','Nếu chỉ biết mình thích gì mà không biết nghề đòi hỏi gì, lựa chọn sẽ ra sao? Đảo lại tình huống ấy.',
 'Tách đóng góp của từng vế rồi ghép cả hai vào cùng một quyết định của người trẻ. Dành trọng tâm cho ý nghĩa, có minh chứng.',[
 r('a. Yêu cầu chung',1,'Đúng vấn đề về ý nghĩa của hiểu mình và hiểu cuộc sống với sự phát triển bản thân. Khoảng 600 chữ, có bằng chứng phù hợp.','Đúng vấn đề 0,5 điểm. Dung lượng và bằng chứng mỗi mục 0,25 điểm.'),
 pair('b1. Mở và kết','Đặt vấn đề từ một băn khoăn của tuổi trẻ. Kết bài khẳng định sự cần thiết của cả hai phương diện.'),
 pair('b2. Giải thích','Hiểu mình là nhận biết năng lực, mong muốn và giới hạn. Hiểu đời là nhận ra con người, hoàn cảnh và cơ hội quanh mình.'),
 r('b3. Bàn luận',1,'Hiểu mình giúp chọn đích và điều chỉnh điểm yếu. Hiểu đời giúp đánh giá khả năng thực hiện, thích nghi và hợp tác. Phân tích một lựa chọn để thấy hai mặt bổ sung cho nhau.',proof),
 pair('b4. Mở rộng','Chỉ nhìn vào mình dễ chủ quan, chỉ chạy theo bên ngoài dễ mất phương hướng. Cần trải nghiệm và tự nhìn lại.'),
 pair('b5. Sáng tạo','Có góc nhìn riêng về sự trưởng thành và cách diễn đạt giàu sức gợi.')])
],
p36: [
 q('Lời kể ngoài dấu gạch đầu dòng','Tạm che các câu thoại. Người kể gọi nhân vật trung tâm bằng gì?',
 'Xét người đang thuật sự việc. Nếu đề chỉ hỏi ngôi kể, dừng ở tên ngôi.',[one('Ngôi kể','Ngôi thứ ba.')]),
 q('Đoạn bác Thông đến phòng tranh','Một nhân vật lấy ghế. Một nhân vật bước ra từ tranh. Hai hành động ấy thuộc về ai?',
 'Ghi đúng hai tên, không kể thêm người họa sĩ hoặc đồng đội được nhắc trong hồi ức.',[
 line('Nhân vật thứ nhất','Cây cột điện ngã tư phố chợ.'),line('Nhân vật thứ hai','Cây sấu ngã tư phố chợ.')]),
 q('Câu văn về cây sấu · bối cảnh hội ngộ','Nếu thay “ôm choàng” bằng “chào”, cường độ tình cảm thay đổi thế nào?',
 'Chỉ từ ngữ nhân hóa, giải thích dáng vẻ, quan hệ và hiệu quả đối với cảnh gặp gỡ.',[
 line('Biểu hiện','Cây sấu có thái độ và cử chỉ của người qua “vồn vã”, “bước ra”, “ôm choàng”.'),
 line('Hình tượng','Cây hiện lên như người bạn tri kỉ vui mừng, xúc động khi gặp lại bác Thông.'),
 line('Ý nghĩa','Làm nổi bật sự gắn bó giữa con người và cây xanh cùng những kí ức chiến đấu còn sống mãi trong tranh.'),
 line('Cách kể','Cảnh hội ngộ vừa gần gũi vừa kì ảo, giàu sức gợi hình và gợi cảm.')]),
 q('Lời bác Thông kể về ngày đánh xe tăng và lời khẩn cầu','Đặt cạnh nhau người được chọn làm mẫu và người trực tiếp lập công. Vì sao bác nhắc “nhất là người ta đã chết”?',
 'Nêu sự chênh lệch giữa bức tranh và sự việc, từ đó lí giải nỗi áy náy và điều bác mong muốn.',[
 line('Sự việc','Bác được chọn làm mẫu vì ngoại hình. Duy mới là người trực tiếp đánh xe tăng và hi sinh.'),
 line('Phẩm chất','Bác trung thực, khiêm nhường, không muốn nhận vinh dự thuộc về người khác.'),
 line('Tình nghĩa','Duy vừa là đồng đội vừa là láng giềng, đã tắt thở trên tay bác. Bác luôn day dứt, biết ơn anh.'),
 line('Mong muốn','Bác muốn Duy được ghi nhận đúng công lao và sống mãi trong tranh, để lòng mình thanh thản.')]),
 q('Lời xin rút khỏi tranh · liên hệ thế hệ trẻ','Không chỉ nói “biết ơn”, bạn có thể làm gì để một câu chuyện như chuyện của Duy được nhớ đúng?',
 'Từ cách bác ứng xử, nêu trách nhiệm hôm nay. Giải thích vì sao và minh họa bằng hành động vừa sức.',[
 line('Tri ân','Từ tấm lòng của bác Thông, người trẻ cần biết ơn những hi sinh làm nên hòa bình.'),
 line('Gìn giữ kí ức','Tìm hiểu lịch sử, ghi nhận đúng công lao để người đã khuất không bị lãng quên.'),
 line('Việc làm','Có thể thăm hỏi thân nhân liệt sĩ, chăm sóc nghĩa trang hoặc lưu lại câu chuyện của người lính.'),
 line('Tiếp nối','Sống có trách nhiệm, học tập và góp sức gìn giữ cuộc sống bình yên. Chấp nhận cách bày tỏ khác có lí lẽ.')]),
 q('Toàn đoạn truyện · phẩm chất bác Thông','Bác có thể được lợi gì nếu giữ im lặng? Vì sao bác chủ động lên tiếng?',
 'Chọn một lời kể và một lời xin. Từ mỗi chi tiết suy ra một phẩm chất rồi đánh giá cách tác giả để nhân vật tự bộc lộ.',[
 form,line('b. Vấn đề','Vẻ đẹp tâm hồn bác Thông trong đoạn trích của Nguyễn Minh Châu.'),
 pair('c. Hệ thống ý','Xin nhường vị trí trong tranh cho thấy sự ngay thẳng, khiêm nhường. Nhớ phút Duy hi sinh cho thấy tấm lòng thủy chung, tri ân đồng đội.','Hệ thống ý đủ, hợp lí 0,5 điểm. Mới làm rõ một nét 0,25 điểm.'),
 pair('d. Phân tích','Từ đối thoại với cây sấu và hồi ức về Duy, lí giải phẩm chất của bác. Dùng dẫn chứng đúng, lập luận có trình tự và đánh giá được hiệu quả nghệ thuật.',quality),
 line('đ. Diễn đạt',expression[2]),line('e. Sáng tạo','Có cách hiểu riêng về sự công bằng với người đã khuất hoặc lời văn giàu sức gợi.')]),
 q('Quan hệ giữa ước mơ và việc nhỏ mỗi ngày','Một lần làm tốt khác gì một việc nhỏ được lặp lại, nhận góp ý và sửa dần?',
 'Giải thích quá trình tích lũy bằng một ví dụ có mốc thời gian. Chỉ rõ khi nào sự lặp lại không còn đem lại tiến bộ.',[
 essay,pair('b. Vấn đề','Ước mơ của tuổi trẻ được bồi đắp qua hành động nhỏ, đều đặn và có định hướng.','Đúng quan hệ 0,5 điểm. Chỉ bàn một vế 0,25 điểm.'),
 r('c. Hệ thống ý',1,'Ước mơ cho ta hướng đi. Việc nhỏ tạo thói quen, rèn năng lực và duy trì động lực. Cần biết sửa cách làm, tránh mơ suông hoặc lặp lại máy móc. Rút ra việc có thể bắt đầu hôm nay.','Từ giải thích, bàn luận đến mở rộng và bài học, mỗi phần hợp lí được 0,25 điểm.'),
 r('d. Triển khai',1.5,'Dùng lí lẽ để nối hành động hằng ngày với sự tiến bộ. Phân tích một dẫn chứng cho thấy mục tiêu, quá trình rèn luyện và kết quả, có chính kiến.','1,25–1,5 khi lập luận và bằng chứng thuyết phục. 0,75–1,0 khi còn thiếu chặt chẽ. 0,25–0,5 khi lí lẽ yếu, thiếu bằng chứng.'),
 line('đ. Diễn đạt',expression[2]),individual])
],
p46: [
 q('Mở đầu, nhan đề và hai câu hỏi cuối','Ở cuối bài người lớn phải tự hỏi mình hai điều gì?',
 'Gộp hai câu hỏi thành một nhận định có đối tượng và hành động rõ ràng.',[
 one('Luận đề','Cần tin tưởng và trao cho người trẻ quyền được thử, được sai để trưởng thành.')]),
 q('Toàn văn · hai loại dẫn chứng','So sánh điểm xuất phát của câu chuyện “tôi” với các sự việc xảy ra ngoài lớp học của tác giả.',
 'Ghi theo cặp loại dẫn chứng và ví dụ. Dùng đúng sự việc văn bản đã nêu.',[
 line('Trải nghiệm cá nhân','Tác giả từng bị bỏ qua ý kiến trong cuộc họp tổ chuyên môn vì còn trẻ.'),
 line('Sự việc lịch sử, xã hội','Ví dụ, các bạn trẻ xây dựng thư viện ở vùng sâu hoặc thiết kế ứng dụng hỗ trợ người khuyết tật.')]),
 q('Hai đoạn mở và chỗ chuyển từ “tôi” sang “người trẻ”','Bỏ đoạn tự kể và bắt đầu bằng lời bàn chung. Sức thuyết phục thay đổi ra sao?',
 'Chỉ chi tiết thật, lí giải cách mở rộng từ một trường hợp sang định kiến xã hội, rồi nêu tác động tới người đọc.',[
 line('Trải nghiệm','Một giáo viên trẻ không được coi trọng ý kiến, chưa được trao cơ hội bồi dưỡng học sinh giỏi.'),
 line('Dẫn vào vấn đề','Từ chuyện nghề nghiệp, tác giả gợi ra định kiến dùng tuổi tác để đánh giá năng lực người trẻ.'),
 line('Lập luận','Lời người trong cuộc tạo độ tin cậy, dẫn dắt tự nhiên từ việc riêng đến vấn đề chung.'),
 line('Người đọc','Gợi đồng cảm với người trẻ và mời người lớn xem lại cách trao cơ hội.')]),
 q('Câu cuối · đối chiếu cách người lớn phản ứng khi người trẻ sai','Câu hỏi có hai lệnh. Hãy thử trả lời riêng “vì sao?” và “từ đó thay đổi điều gì?”.',
 'Giải nghĩa hành động “lùi lại”, lí giải bằng hậu quả của áp đặt và lợi ích của lắng nghe. Kết bằng sự chuyển đổi vai trò của người lớn.',[
 line('Ý câu nói','“Lùi lại” là bớt áp đặt, dành chỗ cho người trẻ bày tỏ nhu cầu, suy nghĩ và sáng kiến.'),
 line('Vì sao','Kinh nghiệm cũ có thể chưa phù hợp với hoàn cảnh mới. Quyết định thay dễ khiến người trẻ sợ sai, thụ động.'),
 line('Giá trị lắng nghe','Được tôn trọng, người trẻ có cơ hội thử sức, tự sửa sai và chịu trách nhiệm.'),
 line('Thay đổi quan niệm','Chuyển từ chỉ bảo một chiều sang đối thoại, trao quyền và hỗ trợ trong quá trình trưởng thành.')]),
 q('Nhận định của Rowling và phần Cát Long bàn về sai lầm','Mỗi tác giả đang chú ý hơn tới người trải qua thất bại hay người chứng kiến thất bại?',
 'Nêu điểm gặp gỡ. Dùng cùng một tiêu chí là điều giúp biến thất bại thành cơ hội để tách góc nhìn riêng.',[
 pair('Tương đồng','Cả hai cùng ghi nhận giá trị của thất bại. Qua sai lầm, con người có thể hiểu mình, rèn bản lĩnh và trưởng thành.'),
 line('J. K. Rowling','Nhấn mạnh sự tự nhận thức, tìm lại điều cốt yếu để xây dựng nền tảng sống vững vàng hơn.'),
 line('Cát Long','Nhấn mạnh cách cộng đồng đón nhận sai lầm. Niềm tin và cơ hội thử lại giúp người trẻ tiếp tục phát triển.')]),
 q('Câu lệnh “cách thức” · cá nhân trong cộng đồng','Một người làm trước đã đủ chưa? Điều gì khiến người khác muốn tham gia và việc mới được duy trì?',
 'Nêu việc cần đổi mới, cách thử và cách lôi cuốn người cùng làm. Giải thích tác dụng của từng hành động bằng một tình huống xuyên suốt.',[
 line('I. Vấn đề','Cách trở thành người tiên phong tạo chuyển biến tích cực trong cộng đồng.'),
 line('Nhận thức','Phát hiện nhu cầu chung và tự trang bị kiến thức để đề xuất cách làm mới.'),
 line('Thái độ','Dám đi đầu, chịu trách nhiệm, sẵn sàng nghe góp ý và sửa sai.'),
 pair('Hành động','Thử giải pháp ở quy mô nhỏ, đánh giá kết quả. Dùng kết quả để thuyết phục và tập hợp người cùng làm.'),
 argument,paragraph]),
 q('Lời dẫn về sự bất an · trách nhiệm hôm nay và mai sau','Nếu một quyết định có lợi hôm nay nhưng để lại hậu quả mười năm sau, ai sẽ gánh chịu?',
 'Từ nỗi bất an, nêu cả hai chiều trách nhiệm. Theo một vấn đề qua hai thế hệ, phân tích hệ quả và hành động có thể thực hiện ngay.',[
 r('a. Yêu cầu chung',1,'Từ nỗi bất an của thai nhi, bàn về sống tốt hôm nay gắn với kiến tạo tương lai cho thế hệ sau. Khoảng 600 chữ, bằng chứng xác thực.','Đúng vấn đề 0,5 điểm. Dung lượng và bằng chứng mỗi mục 0,25 điểm.'),
 pair('b1. Mở và kết','Dẫn vào từ tình huống đã cho. Khép lại bằng cam kết về điều muốn để lại cho thế hệ sau.'),
 pair('b2. Giải thích','Sống tốt là làm tròn bổn phận hiện tại. Kiến tạo tương lai là giữ gìn, phát triển các điều kiện sống an toàn, công bằng và bền vững.'),
 r('b3. Bàn luận',1,'Mỗi thế hệ hưởng di sản của người đi trước, đồng thời quyết định môi trường và cơ hội của người đến sau. Chẳng hạn, phân tích tác động lâu dài của việc bảo vệ nguồn nước hoặc đầu tư giáo dục.',proof),
 pair('b4. Mở rộng','Phê phán lợi ích ngắn hạn gây tổn hại lâu dài. Nêu việc cân bằng nhu cầu hôm nay và quyền lợi ngày mai.'),
 pair('b5. Sáng tạo','Góc nhìn liên thế hệ có sức thuyết phục, lời văn có dấu ấn riêng.')])
],
p33: [
 q('Tác phẩm được chọn và nguồn ảnh hưởng','Nếu tác phẩm mới dừng đúng chỗ truyện cũ kết thúc, xung đột hoặc câu hỏi nào sẽ biến mất?',
 'Lập hai cột về chất liệu cũ và chi tiết mới. Với mỗi thay đổi, trả lời thêm vì sao tác giả làm vậy và giá trị nào được tạo ra.',[
 r('a. Yêu cầu chung',1,'Chọn đúng một tác phẩm và nguồn ảnh hưởng, làm rõ việc tiếp nhận và sáng tạo. Khoảng 600 chữ, diễn đạt chuẩn, bằng chứng chính xác.','Xác định tác phẩm và vấn đề 0,5 điểm. Hình thức và bằng chứng mỗi mục 0,25 điểm.'),
 pair('b1. Mở và kết','Giới thiệu tác phẩm trong quan hệ với nguồn. Khép lại bằng nhận định về đóng góp riêng.'),
 pair('b2. Phạm vi tiếp nhận','Ví dụ, Lưu Quang Vũ đưa cốt truyện dân gian Hồn Trương Ba, da hàng thịt lên sân khấu kịch nói.',quality),
 r('b3. Vay mượn',1,'Phân tích hạt nhân được kế thừa như cái chết oan, sự sống lại trong thân xác người khác và tình thế trớ trêu về căn tính. Dẫn chi tiết tương ứng ở cả hai bản.',proof),
 r('b4. Cải biến và sáng tạo',1,'Vở kịch tiếp tục câu chuyện sau khi hồi sinh. Đối thoại giữa Hồn và Xác làm hiện hình giằng co nội tâm. Quyết định cuối chuyển trọng tâm sang lựa chọn sống đúng với mình.',proof),
 r('b5. Đánh giá',.75,'Tích cũ tạo tình huống dễ nhận ra. Cách tổ chức xung đột mới khơi sâu vấn đề nhân phẩm, sự toàn vẹn và trách nhiệm với người khác.','Mỗi mặt kế thừa, đổi mới và giá trị tư tưởng được lí giải rõ 0,25 điểm.'),
 line('b6. Sáng tạo','Có một đối chiếu riêng thuyết phục hoặc cách diễn đạt tinh tế. Chấp nhận lựa chọn tác phẩm khác.')])
],
p44: [
 q('Hai đoạn thơ · chỉ hình tượng Tổ quốc','Đặt “bốn nghìn năm” bên “ba nghìn cây số biển”. Mỗi con số mở ra chiều nào của đất nước?',
 'Chọn tiêu chí chung về tầm vóc và sự gần gũi. So sánh từng cặp chi tiết, lí giải vì sao hai giọng thơ cùng tự hào mà vẫn khác nhau.',[
 line('I. Vấn đề','So sánh và đánh giá hình tượng Tổ quốc trong hai đoạn thơ của Chế Lan Viên và Nguyễn Ngọc Phú.'),
 pair('Tương đồng','Tổ quốc lớn lao mà thân thuộc, được cảm nhận bằng tình yêu và niềm tự hào. Hình ảnh liệt kê, nhịp thơ linh hoạt gợi nhiều tầng liên tưởng.'),
 r('Chế Lan Viên',.75,'Lời hỏi đáp với sông Hồng mở ra chiều dài lịch sử. Chuỗi danh nhân, chiến công dẫn về hiện tại tươi mới qua bóng lá, mặt người. Giọng hào sảng chuyển sang trìu mến.','Hình tượng, cách thể hiện và nhận xét giọng điệu mỗi phần 0,25 điểm.'),
 r('Nguyễn Ngọc Phú',.75,'Từ chiều rộng biển cả, Tổ quốc hiện ra trong tiếng Việt, vọng cổ, quan họ và tà áo. Điệp từ và giọng nhắn nhủ gắn tinh thần hội nhập với ý thức gìn giữ cội nguồn.','Hình tượng, cách thể hiện và nhận xét giọng điệu mỗi phần 0,25 điểm.'),
 pair('Đánh giá','Một bên nhìn từ lịch sử tới hiện tại, một bên nối không gian biển với bản sắc văn hóa. Điểm nhìn riêng làm phong phú cảm nhận về đất nước.'),
 r('II. Lập luận',.75,'Chọn dẫn chứng ở cả hai đoạn, đối chiếu theo tiêu chí chung và lí giải bằng đặc điểm sáng tác.','Dẫn chứng, đối chiếu, lí giải mỗi phần 0,25 điểm.'),
 pair('III. Hình thức','Bố cục bài văn rõ ràng. Ngôn ngữ chuẩn mực, có sự liên kết giữa các đoạn.')])
],
p53: [
 q('Dòng mở đầu · cách chủ thể xuất hiện','Che tên tác giả dưới bài. Trong lời thơ còn từ nào cho biết ai đang hồi tưởng?',
 'Nêu dạng xuất hiện rồi dẫn đúng đại từ. Phân biệt người nói trong thơ với tên tác giả.',[
 line('Dạng thức','Chủ thể trữ tình xuất hiện trực tiếp.'),line('Dấu hiệu','Xưng “tôi” trong cụm “Tuổi trẻ của tôi”.')]),
 q('Đúng sáu dòng đầu','Đánh dấu sau từng chữ “như”. Kiểm tra xem hình ảnh cuối còn kéo sang dòng tiếp theo không.',
 'Liệt kê vế dùng để so sánh, bỏ tính từ miêu tả tuổi trẻ. Không lấy hình ảnh ở dòng thứ bảy.',[
 r('Hình ảnh',1,'Nước suối đá, mầm lá, mơ ước và yêu thương, con đường gắn vào đất, tạc vào mặt đất.','Mỗi nhóm hình ảnh đúng 0,25 điểm. “Mơ ước, yêu thương” cùng một vế so sánh.')]),
 q('Hai dòng thơ có “con đường”','Gạch dưới động từ chỉ hướng và động từ cho thấy dấu ấn còn lại trên đất.',
 'Giải thích sức vươn của tuổi trẻ rồi gắn độ bền với sự đóng góp cho quê hương.',[
 pair('Hành trình','“Vươn lên”, “bền vững” gợi hành trình tuổi trẻ kiên trì hướng tới lí tưởng.',quality),
 pair('Dấu ấn','“Gắn”, “tạc” gợi sự gắn bó với quê hương và dấu ấn bền lâu mà tuổi trẻ để lại trên đất nước.',quality)]),
 q('Câu đầu, câu cuối · mạch toàn đoạn','So sánh đại từ sở hữu đầu đoạn với người nhìn sao cuối đoạn. Ai đang lưu giữ kí ức?',
 'Nêu điểm xuất phát và đích của sự chuyển đổi. Lí giải tác dụng mở rộng từ câu chuyện riêng đến sự tiếp nối giữa các thế hệ.',[
 pair('Điểm nhìn','Từ cái tôi nhớ về tuổi trẻ của mình chuyển sang cái nhìn của những người ở lại, thế hệ sau.'),
 pair('Ý nghĩa','Kỉ niệm cá nhân trở thành kí ức chung. Ngôi sao vẫn mọc trong mắt người cho thấy lí tưởng của tuổi trẻ tiếp tục soi sáng, thôi thúc người sau.')]),
 q('Hai câu của Thanh Thảo và hình ảnh sao cuối đoạn','Tìm động từ chung của cỏ và sao. Tiếng đàn thuộc về ai? Sao còn hiện lên ở đâu?',
 'Đặt hai biểu tượng trên cùng trục sức sống sau mất mát. Làm rõ chất liệu và sắc thái riêng của từng cách nói.',[
 pair('Gặp gỡ','Cả hai dùng động từ “mọc” để diễn tả sức sống tinh thần vẫn sinh sôi sau mất mát.',quality),
 pair('Tiếng đàn','So sánh với cỏ mọc hoang gợi sức sống tự nhiên, không thể vùi lấp của nghệ thuật và khát vọng tự do của Lor-ca.',quality),
 pair('Ngôi sao','Ánh sao mọc mãi trong mắt người gợi kí ức về người trẻ đã hi sinh và lí tưởng được các thế hệ tiếp nối.',quality)])
],
p55: [
 q('Lời kể và những suy nghĩ thầm kín của Hạnh','Tìm một câu xưng “tôi” nằm ngoài lời thoại. Ai biết rõ nỗi mong chờ bên giường bệnh?',
 'Trả lời riêng “ai kể?” và “sự việc được nhìn, cảm nhận qua ai?”.',[
 line('Ngôi kể','Ngôi thứ nhất, Hạnh xưng “tôi” kể chuyện mình.'),line('Điểm nhìn','Chủ yếu là điểm nhìn bên trong của Hạnh, qua cảm giác và ý nghĩ của cô.')]),
 q('Tóm tắt và đoạn trích · hành động của Hạnh','Gạch dưới những việc Hạnh đã làm hoặc chấp nhận mất để Phương được yên ổn.',
 'Chọn chi tiết thuộc các thời điểm khác nhau. Viết thành các cụm hành động cụ thể.',[
 line('Sắp đặt cuộc sống','Hạnh tìm vợ mới cho chồng, chấp nhận li hôn, dùng tiền tích góp mua nhà cho Phương và Thắm.'),
 line('Tiếp tục chăm lo','Hạnh nhịn đói buộc Phương ra đi, dặn Thắm cách chăm sóc ông, ốm cũng không dám nhắn. Chấp nhận các chi tiết đúng khác.')]),
 q('Từ lần nghe chuyện ở nhà bà Thu đến cảnh giường bệnh','Theo ba mốc “chững lại”, “mong gặp một mình anh”, “tôi hiểu cả rồi”. Người đọc biết sự thật vào lúc nào?',
 'Ghép từng phản ứng với điều Hạnh vừa biết. Sau mạch tâm lí, đánh giá cách nhà văn để nhân vật tình cờ phát hiện sự thật.',[
 line('Bất ngờ','Hạnh sững sờ, rụng rời khi biết Phương đã gặp Thắm trước lúc cô thu xếp.'),
 line('Giằng co','Đau đớn đến ốm liệt, cô vẫn mong được gặp riêng Phương và chăm sóc ông như xưa.'),
 line('Vỡ lẽ','Thấy hai người cùng đến, Hạnh bẽ bàng nhận ra đã mất chồng từ lâu, cố che nỗi xót xa.'),
 line('Tình huống','Cuộc nghe chuyện tình cờ tạo bước ngoặt nhận thức. Điểm nhìn của Hạnh khiến người đọc cùng trải qua cú sốc, thấm thía bi kịch của cô.')]),
 q('Lời Phương · đối chiếu hành động ở cuối truyện','Đặt “ở bên ấy” cạnh “chỉ có mình”. Cảnh đến thăm bệnh có xác nhận lời hứa không?',
 'Nêu hai mặt trái nhau trong lời nói và thực tế. Nhận xét nhân vật qua một hành vi có thể kiểm tra.',[
 pair('Nghịch lí','Phương đã li hôn, sống với Thắm nhưng vẫn nói Hạnh mới là người vợ duy nhất của mình.'),
 pair('Nhận xét','Lời an ủi níu giữ tình cảm thiếu nhất quán với hành động. Việc ông không dám đến một mình và im lặng bên giường cho thấy sự né tránh trách nhiệm.',quality)]),
 q('Hạnh và người đàn bà hàng chài · hai hoàn cảnh gia đình','Cả hai chịu thiệt, nhưng mỗi người lo nhất cho ai? Người đàn bà ở tòa án huyện đã giải thích điều gì?',
 'Chọn đức hi sinh làm điểm chung. Với mỗi người, nêu một lựa chọn và nguyên nhân, rồi nhận xét giới hạn của sự chịu đựng.',[
 line('Điểm chung','Hai người phụ nữ thương gia đình, giàu đức hi sinh, chịu nhiều thiệt thòi.'),
 line('Hạnh','Đặt uy tín và hạnh phúc của chồng lên trên bản thân, lí tưởng hóa Phương nên đau đớn khi vỡ lẽ.'),
 line('Người đàn bà hàng chài','Xin tòa đừng buộc bỏ chồng vì sinh kế trên biển và vì đàn con, cho thấy cái nhìn từng trải.'),
 line('Nhận xét','Cần thấu hiểu hoàn cảnh ràng buộc mỗi người, trân trọng tình thương và nhận ra cái giá của sự hi sinh.')]),
 q('Vấn đề xã hội · giới hạn của lòng tốt','Khi làm hộ một bạn toàn bộ bài tập, điều gì được giải quyết ngay và điều gì bạn ấy đánh mất?',
 'Nêu ranh giới, phân tích hậu quả của việc vượt ranh giới rồi đề xuất cách giúp phù hợp. Dùng ví dụ để thử lập luận.',[
 line('I. Vấn đề','Lòng tốt cần giới hạn để sự giúp đỡ thực sự có ích.'),
 pair('Căn cứ','Cân nhắc sức mình và nhu cầu, quyền tự quyết của người nhận. Không tiếp tay cho điều sai hoặc tạo thói quen lệ thuộc.'),
 pair('Cách ứng xử','Giúp bạn nhận ra chỗ sai thay vì làm thay. Từ chối một yêu cầu bất hợp lí vẫn có thể đi cùng sự quan tâm.'),
 argument,paragraph]),
 q('Truyện về Hạnh và đoạn kèm câu viết về Sao','Cả hai từng sắp xếp hôn nhân mới cho chồng. Đọc hai chữ “mất anh” bên cạnh “cần nhau” để thấy điều gì khác?',
 'Đối chiếu hoàn cảnh, động cơ và thay đổi trong nhận thức. Gắn mỗi khác biệt với một chi tiết trần thuật rồi đánh giá cách nhìn con người.',[
 line('I. Vấn đề','So sánh nhân vật Hạnh và Sao, hai người phụ nữ chịu sức ép chuyện con cái.'),
 pair('Tương đồng','Cả hai yêu chồng, chịu áp lực gia đình và chấp nhận hi sinh hạnh phúc riêng, từng đứng ra lo vợ mới cho chồng.'),
 r('Hạnh',.75,'Từ vun vén, nhường nhịn đến bẽ bàng khi nghe chuyện. Ngôi thứ nhất và tình huống vỡ lẽ phơi bày nỗi đau khi Hạnh gạt mình ra khỏi hạnh phúc lứa đôi.','Hoàn cảnh, diễn biến và cách kể mỗi phương diện 0,25 điểm.'),
 r('Sao',.75,'Sau những lần mất con và chia lìa, Sao lại sang sông. Sự chuyển từ “cần tôi” sang “cần nhau” và hình ảnh bến nước cho thấy tình thương, nghị lực và khát vọng nương tựa.','Hoàn cảnh, diễn biến và cách kể mỗi phương diện 0,25 điểm.'),
 line('Đánh giá','Cùng kể ở ngôi thứ nhất, một truyện xoáy vào mất mát, một truyện mở ra khả năng hàn gắn. Cả hai gợi niềm cảm thương.'),
 r('II. Lập luận',.75,'Đối chiếu trên cùng tiêu chí, dùng bằng chứng từ hai văn bản, lí giải nét riêng của từng nhà văn.','Mỗi yêu cầu 0,25 điểm.'),
 r('III. Hình thức',.75,'Bài khoảng 600 chữ có đủ ba phần, bố cục cân đối. Diễn đạt mạch lạc, dùng từ và chính tả chuẩn.','Bố cục, dung lượng và ngôn ngữ mỗi mục 0,25 điểm.')])
],
p57: [
 q('Toàn văn · dấu chuyển “Vì vậy”','Đâu là lời khuyên tác giả muốn người đọc thực hiện sau khi đọc những câu chuyện về người thành công?',
 'Phân biệt nội dung được khẳng định và tác động muốn tạo ra cho người đọc. Dùng hai động từ tương ứng.',[
 line('Khẳng định','Những chi tiết nhỏ góp phần quan trọng tạo nên thành công lớn.'),
 line('Thuyết phục','Mỗi người hãy chú tâm học cách làm tốt việc nhỏ ngay từ đầu để hiện thực hóa ước mơ.')]),
 q('Đoạn (1) · câu ngay trước “Và chính những chi tiết đó”','Đọc đủ cả phần đi sau “bên cạnh” lẫn phần đi sau “còn”. Có những đặc điểm nào được nêu?',
 'Liệt kê các năng lực và cách làm việc, giữ cụm từ chỉ mức độ. Không kể sản phẩm hay thành tựu ngoài đoạn.',[
 r('Đặc điểm',.5,'Khả năng sáng tạo nổi bật.\nTập trung đặc biệt cao vào từng chi tiết.\nGiải quyết được các vấn đề kĩ thuật cụ thể của sản phẩm.','Đúng từ 2 trong 3 ý được 0,5 điểm. Đúng 1 ý được 0,25 điểm.')]),
 q('Nhan đề và cả ba đoạn','Nếu đọc nhan đề như một lời khuyên, đoạn nào minh chứng, đoạn nào phát biểu và đoạn nào mở rộng lời khuyên đó?',
 'Nhận xét quan hệ hai chiều trước, sau đó chỉ đường triển khai từ nhan đề tới các dẫn chứng cụ thể.',[
 one('Quan hệ','Nhan đề và nội dung thống nhất, gắn bó chặt chẽ. Nhan đề cô đọng ý chính và định hướng cách đọc.'),
 one('Biểu hiện','Chuyện Elon Musk và các nhà lãnh đạo minh chứng vai trò của chi tiết. Từ đó tác giả khuyên làm đúng việc nhỏ để đạt mục tiêu lớn và góp ích cho xã hội.')]),
 q('Chỉ đoạn (2) và (3)','Tìm các từ chỉ mức độ cần thiết và chắc chắn. Nếu lược chúng, câu văn còn giọng điệu như cũ không?',
 'Dẫn từ ngữ, gọi đúng giọng điệu, rồi gắn thái độ của người viết với sức thuyết phục của lời khuyên.',[
 pair('Biểu hiện','“Cần phải”, “chắc chắn”, “có thể” kết hợp câu khẳng định tạo giọng dứt khoát, giàu tin tưởng.','Rõ dấu hiệu 0,5 điểm. Nêu còn thiếu 0,25 điểm.'),
 pair('Tác dụng','Khẳng định sự cần thiết của việc làm tốt từ điều nhỏ, truyền niềm tin ai cũng có thể góp ích, tăng sức thuyết phục.','Tác dụng cụ thể 0,5 điểm. Còn mơ hồ 0,25 điểm.')]),
 q('Hai lời dẫn · hai nghĩa của “khuôn khổ”','Thay từng cụm “khuôn khổ” bằng lời giải nghĩa. Hai cụm còn chỉ cùng một điều không?',
 'Nêu lập trường, giải nghĩa từng cụm theo ngữ cảnh, rồi chỉ ra chúng hỗ trợ hay xung đột ở đâu.',[
 line('Quan điểm','Có thể cho rằng hai ý kiến không mâu thuẫn. Chấp nhận cách nhìn khác được lí giải hợp lí.'),
 r('Lí giải',.75,'Dế Mèn muốn thoát cuộc sống đơn điệu, thiếu thử thách. Đỗ Thành Long đề cao trách nhiệm với các chuẩn mực chung. Tuổi trẻ có thể sáng tạo, bứt phá mà vẫn tôn trọng cộng đồng.','Lí giải thuyết phục 0,75 điểm. Tự luyện có thể tính 0,25 điểm cho mỗi vế được hiểu đúng và 0,25 điểm cho kết nối.')]),
 q('Gợi từ đoạn (3) · vì sao cần tiến bộ mỗi ngày','Nếu hôm nay chỉ tốt hơn hôm qua một việc rất nhỏ, điều đó thay đổi gì sau một thời gian?',
 'Làm rõ chuẩn so sánh là bản thân của hôm qua. Bàn nguyên nhân và lợi ích đối với cá nhân, cộng đồng rồi phân tích một minh chứng.',[
 line('a. Hình thức và dung lượng','Một đoạn khoảng 200 chữ. Bản hướng dẫn đề này ghi nhận khoảng 150–250 chữ.'),
 line('b. Vấn đề','Sự cần thiết của việc mỗi ngày trở thành phiên bản tốt hơn của chính mình.'),
 r('c. Triển khai',1,'Tự hoàn thiện giúp nhận ra và sửa hạn chế, tích lũy năng lực để thích nghi, đến gần mục tiêu. Mỗi cá nhân tiến bộ còn giúp tập thể làm việc tốt hơn. Phân tích ví dụ, tránh đồng nhất tiến bộ với áp lực hoàn hảo.','0,75–1,0 khi lí lẽ và bằng chứng gắn kết. 0,5 khi lập luận có hướng nhưng bằng chứng yếu. 0,25 khi còn sơ sài.'),
 expression,creative]),
 q('Hai trích đoạn và chú thích · số phận phụ nữ, cách kể','Cùng cảnh gia đình đổ vỡ, tương lai được gợi ra cho mỗi nhân vật như thế nào? Xem lại hai mốc sáng tác.',
 'Đặt Dì Hảo và Đào cạnh nhau theo số phận, phản ứng và nghệ thuật. Mỗi nhận xét về cái giống hoặc khác đều cần chứng cứ từ hai phía.',[
 essay,one('b. Vấn đề','So sánh và đánh giá hai trích đoạn Dì Hảo của Nam Cao và Mùa lạc của Nguyễn Khải.'),
 r('c. So sánh, đánh giá',2.5,'Cùng khắc họa những phụ nữ nghèo chịu mất mát, qua chi tiết đời thường và miêu tả tâm lí, bộc lộ sự cảm thông.\nDì Hảo cam chịu, bế tắc trước sự bạc bẽo và định kiến. Đào tìm đến nông trường, dần hồi sinh và tìm lại hi vọng. Đối chiếu tiếng khóc với sự chuyển biến trong suy nghĩ của Đào.\nLí giải nét riêng trong tình huống, giọng kể, kết thúc từ bối cảnh sáng tác và cái nhìn của mỗi tác giả.','2,25–2,5 khi cả giống và khác đều có ít nhất hai luận cứ, đối sánh thuyết phục. 1,5–2,0 nếu tương đối chặt. 1,0–1,25 nếu mỗi phía mới có một luận cứ. 0,25–0,75 nếu lan man, thiếu luận điểm.'),
 expression,individual])
],
p59: [
 q('Đoạn Kiều gặp Kim Trọng · nghệ thuật','Đọc câu “Tình trong như đã mặt ngoài còn e”. Hai nửa dòng thơ được đặt cân nhau ở những từ nào?',
 'Chọn một chi tiết tả người và một chi tiết tả cảnh. Phân tích cách tổ chức từ ngữ rồi đánh giá khả năng diễn tả rung động đầu đời.',[
 r('a. Yêu cầu chung',.5,'Một đoạn nghị luận khoảng 200 chữ theo mốc luyện. Đánh giá nghệ thuật trong đoạn trích Truyện Kiều.','Đúng trọng tâm 0,25 điểm. Đúng hình thức, dung lượng 0,25 điểm.'),
 r('b1. Phân tích',1,'Lục bát uyển chuyển, phép đối “người” và “kẻ”, “trong” và “ngoài” gợi sự tương xứng và tình ý còn e ấp. Bóng chiều, dòng nước và tơ liễu gửi gắm lưu luyến lúc chia tay.',proof),
 line('b2. Đánh giá','Bút pháp tả cảnh ngụ tình cùng cách dùng từ tinh tế cho thấy sự trân trọng những rung động kín đáo của Kim và Kiều.'),
 line('b3. Sáng tạo','Phát hiện riêng có căn cứ hoặc cách diễn đạt tinh tế.')])
],
p61: [
 q('Toàn đoạn nghị luận','Đọc liền các câu mở đoạn. Điều gì lặp lại và được đặt trong quan hệ với hành động nào?',
 'Gọi tên mối quan hệ bao trùm, tránh chỉ chép một từ khóa hoặc kể chuyện gieo hạt.',[
 one('Vấn đề','Mối quan hệ giữa nỗ lực, hành động của con người và thành quả đạt được trong cuộc sống.')]),
 q('Đoạn có ba lần so sánh với người nông dân','Sau mỗi hình ảnh canh tác, tìm vế có chủ ngữ “chúng ta”.',
 'Chỉ lấy những việc con người được khuyên thực hiện. Kiểm tra đủ ba vế tương ứng với ba hình ảnh.',[
 r('Ba công việc',.5,'Xây dựng một triết lí vững vàng, nỗ lực xây dựng một thái độ mới và lao động hằng ngày.','Đủ 3 việc được 0,5 điểm. Đúng 1–2 việc được 0,25 điểm.')]),
 q('Cả bốn đoạn · câu chủ đề từng đoạn','Thử xếp các ý theo câu hỏi “từ đâu, tương xứng ra sao, làm gì tiếp, đo bằng gì?”.',
 'Tách luận đề với chuỗi luận điểm. Nhận xét theo hai chiều, từ ý chung đến từng ý nhỏ rồi ngược lại.',[
 pair('Luận đề và luận điểm','Luận đề là quan hệ giữa nỗ lực và thành quả. Các luận điểm nêu nguồn gốc thành quả, sự tương xứng với nỗ lực, việc chuẩn bị cho tương lai và cách đo tiến bộ.'),
 pair('Nhận xét','Luận đề định hướng toàn bộ các ý. Các luận điểm bổ sung nhau theo mạch nguyên nhân, hành động và đánh giá, làm sáng tỏ luận đề một cách thuyết phục.')]),
 q('Đoạn cuối · hình ảnh “thước đo”','Tác giả đặt thành quả cạnh điều gì không đo được sự tiến bộ? Sau khi đo, ta biết phải làm gì?',
 'Phân tích giá trị kiểm chứng và khả năng định hướng hành động của kết quả thực tế.',[
 pair('Kiểm chứng','Thành quả là kết quả quan sát được của năng lực và nỗ lực, đáng tin hơn lời nói hoặc lời biện minh.',explanation),
 pair('Điều chỉnh','Đối chiếu kết quả với tiềm năng và mục tiêu cho ta biết đã tiến đến đâu, còn cần cải thiện điều gì.',explanation)]),
 q('Quan niệm trong văn bản · suy nghĩ của em','Một dự định có thể tự biến thành kết quả không? Điều gì giữ cho việc làm ấy tiếp tục sau lần thất bại đầu?',
 'Nêu quan điểm, tách vai trò của bắt tay làm và kiên trì rồi đưa ra một cách thực hiện cụ thể.',[
 pair('Vai trò','Hành động biến mong muốn thành kết quả cụ thể. Nỗ lực bền bỉ giúp tích lũy năng lực và tận dụng cơ hội.'),
 pair('Suy nghĩ, vận dụng','Cần bắt đầu từ hôm nay, kiên trì theo kế hoạch và điều chỉnh khi kết quả chưa đến. Ví dụ, tôi ghi lỗi mỗi tuần để đổi cách ôn.',explanation)]),
 q('Hai đoạn thơ đính kèm · chỉ hình tượng dòng sông','Xác định đối tượng được gọi là “mẹ”, đối tượng được ví với “mạch máu”. Cả hai đang nuôi dưỡng điều gì?',
 'Lấy sự bồi đắp làm điểm chung, đối chiếu cách gọi, nhịp và giọng thơ. Từ một con sông cụ thể và những con sông khái quát, nhận ra hai cách cảm nhận sự hiến dâng.',[
 pair('a. Hình thức','Bài văn đủ mở, thân, kết và đạt dung lượng khoảng 600 chữ.'),
 one('b. Vấn đề','So sánh, nhận xét hình tượng sông trong Sông Hồng của Lưu Quang Vũ và Có những con sông của Huy Cận.'),
 pair('c1. Mở bài','Giới thiệu hai tác giả, đoạn trích và nêu tiêu chí so sánh.'),
 r('c2. Sông Hồng',1,'Tiếng gọi mẹ và điệp “bao” gợi dòng sông mang kí ức lịch sử, chịu nhiều nhọc nhằn. Điệp “cho” nối hạt gạo, nhành dâu với sự hi sinh, nuôi dưỡng của mẹ. Giọng thiết tha, dồn dập.',proof),
 r('c3. Có những con sông',1,'Sông như mạch máu lặng thầm bồi đắp phù sa. Từ sông, nhà thơ liên tưởng đến tâm hồn sâu rộng, bền bỉ dâng hiến qua điệp từ, so sánh và giọng suy tưởng.',proof),
 r('c4. Đối chiếu',1,'Đều ngợi ca nguồn sống bền bỉ bằng thể thơ tự do. Lưu Quang Vũ gọi tên dòng sông của đất nước, Huy Cận khái quát thành biểu tượng của lẽ sống.','Tương đồng 0,5 điểm. Khác biệt 0,5 điểm.',[0,.5,1]),
 pair('c5. Nhận xét và kết','Lí giải từ tình yêu con người và phong cách riêng. Khẳng định giá trị của hai cách xây dựng hình tượng.'),
 pair('d. Diễn đạt','Dùng từ, đặt câu chuẩn xác, các đoạn liên kết chặt chẽ.','Đạt đầy đủ 0,5 điểm. Còn một số lỗi nhỏ 0,25 điểm.'),individual])
],
p63: [
 q('Cả năm khổ · hình thức thơ','Quan sát số dòng của mỗi khổ và độ dài của các dòng cuối khổ bốn.',
 'Đề chỉ yêu cầu xác định thể thơ, ghi tên thể sau khi kiểm tra. Không cần trình bày lại cách đếm.',[one('Thể thơ','Thơ tự do.')]),
 q('Chỉ khổ thứ hai','Tìm chi tiết về cái ăn và thời tiết theo tháng. Kiểm tra lại số khổ trước khi chép.',
 'Liệt kê đúng những hình ảnh gợi quê hương. Không kéo cả những nông cụ ở khổ trước vào.',[
 r('Chi tiết',.5,'Hạt lúa, củ khoai, tháng Tám nước trong, tháng Năm nắng trải.','Từ 2 chi tiết đúng được 0,5 điểm. Đúng 1 chi tiết được 0,25 điểm.')]),
 q('Hai dòng mở đầu của năm khổ · toàn bài','Đọc nối phần đầu các khổ, sau đó đọc riêng phần thay đổi phía dưới. Mỗi khổ mở thêm chặng nào trong đời Anh?',
 'Nêu khuôn câu lặp, chỉ ra vai trò nối các khổ. Giải thích vì sao lời nhắn được trở đi trở lại và tình cảm trong đó.',[
 line('Cấu trúc','Các khổ đều mở bằng lời xin đừng gọi Anh là liệt sĩ vô danh và lời khẳng định Anh có hoặc từng có tên.'),
 line('Hình thức','Điệp khúc tha thiết, khẩn thiết nối các chặng đời từ lúc sinh ra đến khi hi sinh, hóa thân vào đất nước.'),
 line('Nội dung','Khắc sâu sự thật người lính có tên, gia đình, quê hương và cuộc đời riêng, dù tên trên bia còn khuyết.'),
 line('Tình cảm','Thể hiện niềm xót thương, lòng biết ơn và lời nhắc gìn giữ kí ức về từng con người.')]),
 q('Năm dòng in đậm ở khổ bốn','Đọc chậm đến dòng ba tiếng. Điều gì khiến lời thơ đột ngột ngắt lại? Cảm xúc của ai được gửi vào cỏ?',
 'Đặt bình yên cạnh sự trở về của Anh. Phân tích một dấu hiệu về nhịp, một hình ảnh giàu sức gợi và nói rõ rung động của mình.',[
 line('Nghịch cảnh','Người lính mang lại hòa bình nhưng khi trở về đã hi sinh, bia mộ còn khuyết tên.'),
 line('Hình ảnh','Sao lặng im gợi nỗi đau khó nói. Cỏ “rưng rưng” như thiên nhiên cũng nghẹn ngào thương tiếc.'),
 line('Nghệ thuật','Dòng “Trắng hàng bia” ngắn đột ngột, nhịp thơ ngắt quãng, sắc trắng và nhân hóa làm cảm giác mất mát thêm sâu.'),
 line('Cảm nhận','Tôi xót xa trước cái giá của bình yên, càng biết ơn những người lính chưa xác định được tên.')]),
 q('Khổ năm và đoạn trích của Nguyễn Khoa Điềm','Ở mỗi bên, tìm lời khẳng định đứng cạnh ý không biết tên. Điểm chung nằm ở đóng góp hay ở cách dùng từ?',
 'Đề hỏi tương đồng nội dung. Với mỗi ý chung, chỉ một căn cứ ở mỗi đoạn, không cần mở thêm phần khác biệt.',[
 pair('Con người','Cùng viết về những con người bình dị đã hi sinh, cống hiến thầm lặng dù tên tuổi ít được biết đến.',quality),
 pair('Đóng góp và tình cảm','Tổ quốc ghi nhớ người lính, nhân dân vô danh làm nên Đất Nước. Cả hai khẳng định công lao bền lâu và bày tỏ lòng biết ơn.')]),
 q('Hai vế của ý kiến · gợi dẫn từ thế hệ trước','Từ “bên cạnh” đặt ra quan hệ gì giữa mong muốn được tỏa sáng và mong muốn giúp người khác?',
 'Giải mã từng hình ảnh ánh sáng. Lí giải quyền mưu cầu hạnh phúc, giá trị trao đi và quan hệ hai chiều, sau đó liên hệ một hành động của người trẻ.',[
 essay,one('b. Vấn đề','Gắn khát vọng làm cuộc đời mình tốt đẹp với trách nhiệm mang điều tốt đẹp đến cho người khác.'),
 line('c1. Mở bài','Từ những hi sinh giúp thế hệ hôm nay sống trong hòa bình, dẫn vào ý kiến.'),
 r('c2. Giải thích',.75,'Ánh sáng đời mình là hạnh phúc, cơ hội, thành tựu. Làm ánh sáng cho người khác là đem đến hi vọng, tri thức hoặc chỗ dựa. Hai ước muốn bổ sung nhau.','Hai hình ảnh và ý cả câu, mỗi ý 0,25 điểm.'),
 r('c3. Bàn luận',2,'Khát vọng riêng tạo động lực. Sự giúp đỡ đúng lúc mở lối cho người gặp khó, làm người cho thấy đời mình có ý nghĩa và cộng đồng thêm nhân ái.\nLiên hệ sự tiếp nối giữa các thế hệ. Phân tích một dẫn chứng cụ thể về việc đem lại hi vọng.','Động lực 0,25. Giá trị với người nhận 0,5. Giá trị với người cho và cộng đồng 0,5. Liên hệ thế hệ 0,25. Minh chứng và phân tích 0,5.'),
 pair('c4. Mở rộng','Chia sẻ trong khả năng, vẫn chăm sóc bản thân. Phân biệt thiện chí với phô trương, phê phán sự vô cảm.'),
 pair('c5. Bài học','Biết ơn người đi trước, tự rèn luyện và bắt đầu bằng việc vừa sức như hỗ trợ bạn học.','Nhận thức và hành động mỗi ý 0,25 điểm.'),
 line('c6. Kết bài','Khẳng định lại mối quan hệ giữa nhận và trao, gửi gắm thông điệp riêng.'),
 pair('d. Diễn đạt','Diễn đạt chuẩn xác, liên kết mạch lạc.','Đạt cả hai yêu cầu 0,5 điểm. Còn hạn chế một mặt 0,25 điểm.'),individual])
],
p65: [
 q('Toàn bài · lời người nghe đàn','Ở đầu và gần cuối bài, người nói tự xưng thế nào? Phân biệt người gảy đàn với người đang kể cảm nhận.',
 'Gọi đúng vai người bộc lộ cảm xúc. Dẫn đại từ nếu cần làm rõ.',[
 one('Chủ thể trữ tình','Em nhỏ xưng “em”, “chúng em” đang nghe các chú văn công đàn hát.')]),
 q('Chỉ năm dòng ngay trong câu hỏi','Gạch những chữ chỉ tính chất, tình cảm và âm vang của tiếng đàn. Từ nào nằm ngoài năm dòng?',
 'Giữ nguyên chữ trong đoạn dẫn. Ưu tiên từ ngữ miêu tả trực tiếp, không bình giảng.',[
 r('Từ ngữ',.5,'“Ân tình”, “ngân lên”, “dịu dàng”, “đằm thắm”, “tươi mát”.','Nêu đủ các sắc thái chính “dịu dàng”, “đằm thắm”, “tươi mát” được 0,5 điểm. Nêu đúng một phần được 0,25 điểm.')]),
 q('Toàn bài · từ đêm trăng tới lúc bom nổ','Qua những thay đổi của ngoại cảnh, tình cảm nào với tiếng đàn vẫn nhất quán?',
 'Nêu cảm xúc bao trùm, đối tượng và giá trị được ngợi ca trong một đến hai câu.',[
 pair('Cảm hứng','Niềm say mê, yêu mến và tự hào về tiếng đàn bầu, tiếng lòng tha thiết của quê hương.',quality),
 pair('Chiều sâu','Ngợi ca tình người và sức sống tinh thần bền bỉ của dân tộc ngay giữa chiến tranh.',quality)]),
 q('Hai dòng cuối · liên hệ tiếng bom ngay trước đó','Một dòng suối được nhìn và cảm thấy bằng những giác quan nào? Đặc tính nào được chuyển sang âm thanh?',
 'Nêu hai vế so sánh và nét chung, diễn tả âm thanh người đọc hình dung được, rồi gắn với tình cảm người nghe.',[
 line('So sánh','Tiếng đàn bầu được ví với suối đầu nguồn qua nét “mát trong”.'),
 pair('Đặc tả','Gợi âm thanh trong trẻo, tươi mát, tuôn chảy không dứt. Tiếng đàn như có hình khối, dòng chảy và hơi mát có thể cảm nhận được.'),
 line('Cảm xúc','Làm nổi bật sức xoa dịu, khả năng vượt lên tiếng bom và sự say mê của người nghe.')]),
 q('Toàn bài · khoảng 5–7 dòng','Chi tiết nào khiến bạn cảm nhận đêm đàn khác hẳn một bản tường thuật buổi diễn?',
 'Nêu một vẻ đẹp, dùng hai chi tiết để lí giải cách bài thơ tạo nên vẻ đẹp đó. Khép bằng tác động thẩm mĩ đối với chính mình.',[
 line('Đánh giá','Bài thơ gợi vẻ đẹp của tiếng đàn dân tộc qua trí tưởng tượng hồn nhiên của trẻ thơ.'),
 pair('Căn cứ','Ánh trăng mở rộng theo tiếng nhạc, bóng cau hóa bàn tay xóa tiếng bom. Liên tưởng và tương phản làm nổi bật sự trong trẻo, sức sống của âm nhạc.',quality),
 line('Rung động','Khúc đàn nuôi dưỡng tình yêu quê hương và niềm trân quý cuộc sống bình yên. Có thể chọn vẻ đẹp khác có căn cứ, trình bày khoảng 5–7 dòng.')]),
 q('Toàn bài · cảm xúc của em nhỏ','Từ cảnh trăng sao đến dân ca rồi tiếng bom, sự chú ý của em chuyển qua những đối tượng nào?',
 'Mỗi chặng gọi tên cảm xúc, dẫn một chi tiết và lí giải. Giữ người nghe làm chủ thể của đoạn phân tích.',[
 pair('a. Yêu cầu chung','Một đoạn khoảng 200 chữ, đúng trọng tâm cảm xúc của chủ thể trữ tình.'),
 r('b1. Phân tích',1,'Ngỡ ngàng, say mê khi trăng sao như đổi khác theo tiếng nhạc. Thân thương, tự hào khi nghe dân ca và nhận ra sức mạnh Việt Nam. Giữa tiếng bom, sự chăm chú, xúc động dâng lên thành niềm tin vào sức sống tiếng đàn.',proof),
 line('b2. Đánh giá','Điểm nhìn trẻ thơ, liên tưởng và tương phản tiếng đàn với tiếng bom làm mạch cảm xúc chân thật, giàu sức gợi.'),
 line('b3. Sáng tạo','Có cách cảm nhận hoặc diễn đạt riêng thuyết phục.')]),
 q('Từ góc nhìn người trẻ · sự cần thiết trong nhịp sống gấp','Nếu ai cũng chỉ theo đuổi mục tiêu riêng, điều gì sẽ mất đi trong mỗi người và trong các mối quan hệ?',
 'Đi từ bối cảnh đến lí do cần sự ấm áp. Phân tích một hành động tác động tới cả người nhận lẫn người cho, sau đó bàn giới hạn và bài học.',[
 r('a. Yêu cầu chung',1,'Bàn về sự cần thiết phải nuôi dưỡng lòng nhân ái trong cuộc sống hối hả từ góc nhìn người trẻ. Khoảng 600 chữ, có minh chứng phù hợp.','Đúng vấn đề 0,5 điểm. Dung lượng và bằng chứng mỗi mục 0,25 điểm.'),
 pair('b1. Mở và kết','Dẫn từ nguy cơ con người xa cách. Khép lại bằng quan điểm về cách sống ấm áp.'),
 pair('b2. Giải thích','Trái tim ấm áp là khả năng thấu cảm, yêu thương. Nuôi dưỡng là rèn sự quan tâm bằng những việc nhỏ hằng ngày.'),
 r('b3. Phân tích, chứng minh',1,'Lòng nhân ái giúp ta vượt khỏi sự khép kín, nâng đỡ người khó khăn, tạo niềm tin và gắn kết cộng đồng. Dẫn một trường hợp để phân tích cơ chế thay đổi.',proof),
 pair('b4. Mở rộng','Phân biệt tử tế với chiều theo mọi yêu cầu. Nêu một việc vừa sức như lắng nghe và hỗ trợ bạn đúng nhu cầu.'),
 pair('b5. Sáng tạo','Có quan sát riêng về đời sống và diễn đạt có sức gợi.')])
],
p14: [
 q('Truyện về Linh · hai lần cầm tờ chương trình','Nếu người kể cho biết ngay từ đầu ba đứng ở cửa, ta có cùng bất ngờ với Linh không?',
 'Ghép cử chỉ trước và sau lúc nghe lời ba với ý nghĩ của Linh. Chốt tác dụng của cách kể bám theo những điều em biết.',[
 pair('a. Yêu cầu chung','Một đoạn khoảng 200 chữ, phân tích sự thay đổi tâm trạng của Linh.'),
 r('b1. Diễn biến',1,'Linh nghĩ ba thất hứa nên hụt hẫng, vò giấy. Lời giải thích về chiếc áo dính vôi khiến em sững lại. Cử chỉ vuốt nếp giấy và câu hỏi về tiếng hát gợi ân hận, yêu thương và mong được kết nối với ba.',proof),
 line('b2. Nghệ thuật','Điểm nhìn theo Linh khiến người đọc cùng bất ngờ. Hai động tác trái ngược trên một tờ giấy làm hiện rõ sự thay đổi bên trong.'),
 line('b3. Sáng tạo','Phát hiện một sắc thái cảm xúc có căn cứ hoặc diễn đạt tinh tế.')])
],
p67: [
 q('Cả bài · thiên nhiên và cuộc sống trên biển','Đọc từ đảo xa đến hạt cơm. Điểm nhìn đi qua những hình ảnh nào của con người?',
 'Chọn một chi tiết nối hai mảng, như cánh buồm dưới mưa. Phân tích từ ngữ, sắc thái và tình cảm của nhà thơ.',[
 pair('a. Yêu cầu chung','Một đoạn khoảng 200 chữ theo mốc luyện, làm rõ cả cảnh biển và đời sống con người.'),
 r('b1. Phân tích',1,'Vệt mưa xa, khói và mây hòa lẫn gợi biển xuân mênh mang, yên ả. Thuyền đậu thuyền đi, em bé giỡn nước, cơm thơm và dự cảm phiên chợ đầy cá tôm gợi lao động rộn ràng, cuộc sống ấm no.',proof),
 line('b2. Đánh giá','Từ láy, liên tưởng về cây buồm tươi tốt và giọng thơ vui làm nổi bật tình yêu thiên nhiên, cuộc sống lao động.'),
 line('b3. Sáng tạo','Có phát hiện riêng từ hình ảnh hoặc lời văn giàu sức gợi.')])
],
sach: [
 q('Đoạn (1) · ngày thứ mười một','Xác định đúng mốc thời gian. Gạch một cụm trả lời “vật gì” và một cụm trả lời “ở đâu”.',
 'Ghi đủ số lượng, đặc điểm của vật cùng vị trí. Không cần kể lại lí do xuất hiện.',[
 line('Vật','Ba tấm bản đồ do ba thế hệ học trò vẽ.'),line('Vị trí','Đặt cạnh nhau trên bàn.')]),
 q('Câu khái quát trong văn bản','Tìm cụm từ được lặp lại trong câu hỏi và ngữ liệu. Dấu chấm nào khép lại đủ hai vế?',
 'Lệnh “chép lại” đòi hỏi giữ nguyên câu. Đọc soát từ đầu đến dấu chấm, tránh ghép thêm câu minh họa.',[
 one('Câu cần chép','“Bởi vậy, điều đáng giữ ở một nơi học tập không chỉ là những câu trả lời đúng, mà còn là khả năng làm nảy sinh câu hỏi tốt hơn.”')]),
 q('Đoạn (2) · cặp hình ảnh','Sau khi ngồi nghỉ ta còn có thể đi tiếp. Nếu cánh cửa đã cài then thì sao?',
 'Từ công dụng của từng vật, chuyển về hai thái độ học tập khi gặp lời đáp có sẵn.',[
 pair('Chiếc ghế','Lời giải là điểm tựa tạm thời giúp ta lấy sức và tiếp tục suy nghĩ.',quality),
 pair('Chiếc then','Nếu coi đó là kết luận cuối cùng, người học tự khép lại cơ hội tìm tòi, kiểm chứng.',quality)]),
 q('Đoạn (1) đối chiếu nhận định ở đoạn (3)','Chi tiết nào biến một câu hỏi trong sổ thành việc tìm chứng cứ chung? Tìm câu cuối bài giúp hiểu ý nghĩa của nó.',
 'Nêu luận đề rồi nối sự việc với luận đề bằng lời giải thích. Khép lại bằng nhận xét về sức thuyết phục của cách mở bài.',[
 line('Luận đề','Nơi học tập cần nuôi dưỡng năng lực đặt câu hỏi tốt hơn và kiểm chứng lời đáp.'),
 line('Câu chuyện','Thắc mắc về giếng cạn dẫn tới việc đối chiếu ba tấm bản đồ của các thế hệ học trò.'),
 line('Quan hệ','Từ sự việc cụ thể, tác giả bàn hai cách đón nhận lời giải rồi khái quát giá trị của việc tiếp tục hỏi.'),
 line('Hiệu quả','Câu chuyện gần gũi cho thấy người học có thể cùng tìm chứng cứ, giúp lập luận tự nhiên và đáng tin.')]),
 q('Ý đoạn (2), (3) · một ví dụ của em','Bạn thử thay đổi điều kiện nào để phát hiện một lời giải tưởng đúng nhưng còn thiếu?',
 'Nêu thao tác kiểm tra, làm thử trên một tình huống và nói rõ điều em tự phát hiện.',[
 pair('Cách làm','Tôi kiểm tra giả định của lời giải và tự thử một trường hợp khác để biết kết luận có luôn đúng hay không.','Nêu việc làm và mục đích, mỗi ý 0,25 điểm.'),
 pair('Ví dụ','Khi lời giải chia hai vế cho x, tôi thử lại x = 0 trong phương trình gốc. Nhờ đó tôi có thể phát hiện nghiệm bị loại mất.','Tình huống cụ thể và điều học được, mỗi ý 0,25 điểm.')]),
 q('Đề xuất giải pháp · nhóm học tập','Làm sao để người chưa biết cũng có thể hỏi và những người còn lại thực sự kiểm tra câu trả lời?',
 'Theo một câu hỏi từ lúc được nêu đến khi nhóm trả lại kết quả. Từng bước cần có người thực hiện và lí do.',[
 line('I. Vấn đề','Cách biến thắc mắc cá nhân thành cơ hội học tập chung từ góc nhìn người trẻ.'),
 r('Giải pháp',1,'Tạo nơi ghi nhận câu hỏi, mời nhiều bạn đưa giả thuyết, phân công tìm bằng chứng, đối chiếu và chia sẻ kết quả kèm câu hỏi mới.','Mỗi khâu có hành động và lí do hợp lí 0,25 điểm. Chấp nhận giải pháp khác có hiệu quả tương đương.'),
 argument,paragraph]),
 q('Bài thơ Bên ô cửa kèm câu viết · sự thay đổi của “tôi”','Đối chiếu việc “đếm” ở đầu với “đi thật chậm” ở cuối. Âm thanh và cử chỉ nào nằm giữa hai hành động?',
 'Theo dõi trước, trong và sau tiếng reo. Từ thay đổi của cái nhìn, chứng minh sự thay đổi trong cách ứng xử với sự sống.',[
 line('I. Định hướng','Bài thơ tự do về sự sống nhỏ bé. Cái “tôi” chuyển từ nhìn cách xa đến nhận ra và nâng niu mầm sống.'),
 r('Trước tiếng reo',.75,'Khung cửa, vệt mưa và động tác đếm giữ “tôi” ở phía quan sát. Mầm cây âm thầm đội đất ở “phía bên kia” còn chưa được chú ý.','Dẫn chi tiết, phân tích khoảng cách, nhận xét trạng thái ban đầu mỗi ý 0,25 điểm.'),
 r('Từ tiếng reo',.75,'Bàn tay lau kính, tiếng reo và “chợt thấy” đánh dấu thay đổi. Cả bầu trời thu vào chiếc lá nhỏ. Bước chân chậm, sợ làm nghiêng cỏ cho thấy nhận thức đã thành hành động.','Bước ngoặt, liên tưởng và thay đổi hành động mỗi ý 0,25 điểm.'),
 pair('Đánh giá','Tương phản nhỏ và lớn, nhịp thơ chậm dần diễn tả sự thức tỉnh. Bài thơ gợi thái độ nâng niu những điều thường bị bỏ qua.'),
 line('Mở rộng','Liên hệ một trải nghiệm hoặc tác phẩm phù hợp để làm sâu sắc cách nhìn sự sống.'),
 r('II. Lập luận',.75,'Chọn chi tiết tiêu biểu, đối chiếu hai chặng và phân tích cách hình thức gợi nội dung.','Mỗi yêu cầu 0,25 điểm.'),
 r('III. Hình thức',.75,'Bài có ba phần, khoảng 600 chữ, ngôn ngữ chuẩn xác và mạch lạc.','Bố cục, dung lượng và ngôn ngữ mỗi mục 0,25 điểm.')])
]
};

// Lưu đúng bộ tiêu chí của các lần thi đã nộp trước khi đổi thang.
const prior = Object.create(null);
for (const p of VAN_PAPERS) {
 prior[p.id] = p.items;
 p.items = p.items.map(([title,max],i)=>[title,max,rubric[p.id][i].rows]);
}
const paper = id => VAN_PAPERS.find(p=>p.id===id);
const bg = paper('p13'), yt = paper('p15'), nb = paper('p57');
bg.note = 'Ngữ liệu theo đề thi thử, năm xuất bản ở dòng nguồn bị mờ. Đề ghi điểm từng phần. Các mức chi tiết tham khảo bản đăng lại và phần biên soạn của web.';
yt.note = 'Đề thi thử của trường ghi điểm hai phần. Một số câu đọc đã được đối chiếu với bản hướng dẫn đăng lại. Dàn ý, mẫu và cách chấm các câu còn lại do web biên soạn.';
nb.note = 'Tham khảo bản đăng lại hướng dẫn chấm kì khảo sát lần 2. Các mức tự rà chi tiết và bài mẫu do web biên soạn. Giữ tên riêng theo bản đề, địa danh sau “chợ Cuối” bị mờ.';
bg.samples[0] = 'Các dòng thơ có số tiếng không đều, chẳng hạn dòng đầu tám tiếng, dòng “Hoa mọc dưới chân người, hoa mọc đến chân mây” mười tiếng. Đó là dấu hiệu của thơ tự do.';
bg.samples[2] = 'Hướng lời tới “anh”, nhân vật trữ tình chuyển từ tả cảnh sang lời tâm tình tha thiết, gần gũi với người đọc. Lời nhắn làm nổi bật vẻ đẹp và sức sống của những bông hoa vô danh, đồng thời bộc lộ niềm trân trọng xen xót xa cho hoa.';
bg.samples[3] = 'Hoa dại mọc khắp núi, có loài quen, loài lạ, mỗi loài một sắc vẻ. Ít được chăm chút, thậm chí bị giẫm lên, hoa vẫn bền bỉ nở, lặng lẽ góp sắc cho cả khu rừng.';
bg.samples[4] = 'Người ngắm hoa vừa cảm phục những bông nhỏ bé góp sắc cho núi, vừa xót xa vì chúng dễ bị quên lãng. Tôi học cách ghi nhận người âm thầm góp công, như bạn đã thức khuya khâu từng chiếc cúc áo cho buổi diễn của lớp.';
bg.plans[0][1] = 'Nhận xét sự chênh lệch số tiếng và kết luận. Chỉ riêng dấu hiệu ấy đã trả lời đủ yêu cầu.';
bg.plans[2][2] = 'Đối chiếu sự vô danh với vẻ đẹp và sức sống của hoa. Lí giải vì sao lời thơ vừa trìu mến vừa xót xa.';
bg.plans[5][3] = 'Đặt “giẫm lên” bên “nở cho” để thấy lòng cảm phục sự hiến dâng hòa với nỗi xót xa khi hoa bị lãng quên.';
Object.assign(VAN_MAPS.p13[0],{steps:['So sánh hai dòng','Tám tiếng và mười tiếng','Số tiếng không đều'],heads:['Đếm tiếng','Rút ra dấu hiệu'],cue:'Đề hỏi dấu hiệu. Ghi mỗi “thơ tự do” đã đủ chưa?',answer:'Cần nêu số tiếng mỗi dòng không đều. Không bắt buộc phân tích thêm nhịp, vần.',marks:['số tiếng không đều','thơ tự do']});
Object.assign(VAN_MAPS.p13[2],{steps:['Lời nhắn với “anh”','Hoa vô danh vẫn đẹp','Trân trọng xen xót xa'],answer:'Mất giọng tâm tình gắn người đọc với người nói và cả niềm xót xa, trân trọng những bông hoa âm thầm làm đẹp cho rừng.',marks:['lời tâm tình','sức sống','trân trọng xen xót xa']});
VAN_TIPS.p13[0][2] = 'So sánh hai dòng có tám và mười tiếng rồi nêu dấu hiệu. Nhịp, vần có thể dùng để kiểm tra thêm.';
yt.samples[0] = 'Số tiếng giữa các dòng không đều. Đó là dấu hiệu nhận biết thể thơ tự do.';
yt.samples[4] = 'Hai dòng thơ khuyên ta biết dừng đúng lúc và tin vào hướng đi mới. Theo tôi, dám đổi hướng sau khi cân nhắc là dám chịu trách nhiệm về hạnh phúc của mình. Một lựa chọn khác có thể mở lối ra khỏi bế tắc và giúp ta khám phá sở trường, trưởng thành từ trải nghiệm trước.';
yt.plans[4][0] = 'Nêu lời khuyên dừng đúng lúc để có thể bắt đầu một hành trình khác. Từ đó, thể hiện quan điểm của mình.';
VAN_MAPS.p15[4].steps=['Dừng khi không còn phù hợp','Tự quyết định hướng mới','Khám phá khả năng khác'];
nb.samples[0] = 'Tác giả khẳng định vai trò của những việc nhỏ đối với thành công lớn, qua đó thuyết phục người đọc học cách làm đúng từng việc nhỏ ngay từ đầu.';
nb.samples[1] = 'Theo văn bản, Elon Musk có khả năng sáng tạo đáng kinh ngạc, tập trung đến mức ám ảnh vào chi tiết và giải quyết được các vấn đề kĩ thuật trong từng sản phẩm.';
nb.samples[3] = 'Các cụm “cần phải”, “chắc chắn”, “có thể” cùng kiểu câu khẳng định tạo giọng dứt khoát, đầy tin tưởng. Lời văn nhấn mạnh sự cần thiết phải làm tốt việc nhỏ, khích lệ mỗi người góp sức cho xã hội, nhờ vậy tăng sức thuyết phục.';
nb.plans[1][1] = 'Tách ba đặc điểm từ cả hai vế “bên cạnh…” và “còn…”. Bản hướng dẫn chấp nhận từ hai ý đúng.';
Object.assign(VAN_MAPS.p57[1],{steps:['Tìm câu “bên cạnh…”','Đọc cả hai vế','Chọn từ hai ý đúng'],cue:'Có được nêu năng lực sáng tạo cùng sự tập trung vào chi tiết không?',answer:'Có. Ba ý có thể chọn là sáng tạo, chú ý đặc biệt tới chi tiết và giải quyết vấn đề kĩ thuật. Nêu đúng ít nhất hai ý được 0,5 điểm.',heads:['Tìm câu có căn cứ','Rà cả ba đặc điểm'],marks:['khả năng sáng tạo','tập trung đến mức ám ảnh','vấn đề kĩ thuật']});
VAN_TIPS.p57[1][2]='Chọn ít nhất hai trong ba đặc điểm của đoạn (1) về sáng tạo, tập trung vào chi tiết và giải quyết vấn đề kĩ thuật.';
VAN_TIPS.p63[1][1]='Đảo lẫn cảnh tháng Năm và tháng Tám hoặc lấy nông cụ ở khổ khác.';
const lessons = {a1:[3],a2:[6],a3:[3],a4:[4],a5:[1],a6:[7],b1:[1,2,3,4,5],b2:[6],b3:[7],b4:[7],b5:[1],b6:[1],b7:[1,3],c1:[4],c2:[6],c3:[1,3],c4:[7],c5:[6],c6:[4],c7:[1]};
const version=2;
const levels=([,max,,,fixed]) => fixed || Array.from({length:Math.round(max*4)+1},(_,k)=>k/4);
const previous=(p,record)=>record && record.rubric!==version ? {...p,items:prior[p.id]} : p;
window.VanRubrics={rubric,refs,sources,lessons,levels,previous,version};
})();
