(()=>{
'use strict';
// Each row links to a lesson. The first response is the model and is shuffled before display.
const questions=[
['a1','“Anh đừng hỏi tên hoa làm chi nữa”. Tiếng “anh” đổi giọng thơ ra sao?',
'Lời tả hoa thành lời tâm tình với một người ở gần trong cảm xúc.','Tiếng gọi tạo ra người nghe cụ thể, khiến lời thơ có hơi ấm trò chuyện.',
'Câu thơ đi từ lời kể sang đối thoại, cho ta biết nghề nghiệp của anh.','Chưa có dấu hiệu về nghề nghiệp. Hãy chỉ ra sắc thái thân mật của cách xưng hô.',
'Cách gọi ấy giúp hình ảnh những bông hoa hiện lên với màu sắc rõ hơn.','Màu sắc đến từ từ ngữ tả hoa. Đề đang hỏi quan hệ giữa người nói và người nghe.'],
['a2','Đang lạc lõng trên núi, “tôi” bỗng vui khi gặp hoa, rồi thương từng bông dễ bị giẫm lên. Câu nào nối được hai sắc thái cuối?',
'Niềm vui tìm được bạn giữa núi vắng khiến “tôi” xót xa khi bạn nhỏ ấy dễ bị bỏ quên.','Hình ảnh người bạn cho thấy vì sao càng gắn bó, “tôi” càng thương hoa.',
'Những bông hoa tô điểm núi rừng nên niềm vui của “tôi” cứ dâng lên đến cuối bài.','Đọc lại chi tiết hoa dễ bị giẫm lên để nhận ra nỗi xót xa.',
'Thương hoa bị giẫm, “tôi” trở về đúng nỗi buồn lạc lõng từng có khi mới lên núi.','Hai nỗi buồn hướng tới hai đối tượng. Lúc đầu “tôi” nghĩ đến mình, cuối bài lại nghĩ đến hoa.'],
['a3','“Giữa nỗi đau” gợi khả năng tìm ra bình yên. “Giữa đêm đen” gợi việc tự làm ra ánh sáng. Câu nào phân tích được cả lặp lẫn biến đổi?',
'Khung “Giữa…” giữ nhịp, còn lời thơ đi từ hi vọng tìm thấy đến quyết tâm tự tạo ra.','Đọc liền hai vế sau giúp nhận ra sự chủ động tăng dần trong cùng một cấu trúc.',
'Hai lần mở bằng “Giữa” tạo nhịp đều, giúp người đọc hình dung cụ thể những gì nhân vật trải qua.','Nhận xét còn chung. Hãy đối chiếu hai hành động tìm ra và tự làm ra.',
'Cùng lặp “Giữa”, cả hai câu đều nhắc người đọc kiên nhẫn đợi cho nghịch cảnh tự qua đi.','Từ “tự” đặt trách nhiệm tạo ra ánh sáng ở con người. Thử thay “đợi” bằng một động từ chủ động.'],
['a4','Để cảnh báo mặt trái của công nghệ, tác giả kể việc một số bạn lệ thuộc mạng, ít trò chuyện trực tiếp. Dẫn chứng có tác dụng gì?',
'Việc ít trò chuyện cho thấy sự lệ thuộc đã đi vào cả cách người trẻ ứng xử hằng ngày.','Liên hệ một hành vi cụ thể với nhận định cần chứng minh giúp lời cảnh báo có căn cứ.',
'Việc ít trò chuyện cho thấy hễ người trẻ dùng mạng nhiều thì quan hệ gia đình sẽ rạn nứt.','“Một số” giới hạn phạm vi. Đừng suy rộng thành quy luật cho mọi gia đình.',
'Tác giả đưa dẫn chứng một số bạn ít trò chuyện, từ đó nhấn mạnh việc họ ít giao tiếp.','Câu này lặp lại dẫn chứng. Hãy giải thích hành vi ấy làm sáng tỏ tác động nào.'],
['a5','Linh tưởng ba thất hứa nên vò tờ chương trình. Biết ba đứng ngoài vì áo dính vôi, Linh vuốt mãi một nếp gấp. Chọn câu phân tích sát nhất.',
'Từ vò đến vuốt mãi, đôi tay Linh như muốn sửa lại cả lời trách ba trong lòng.','Hai động tác trái chiều cùng hướng vào một tờ giấy, gợi bước chuyển từ giận sang ân hận.',
'Từ vò đến vuốt mãi, Linh quyết giữ lại tờ giấy vì lần biểu diễn sau cần dùng đến.','Chưa có chi tiết về lần biểu diễn sau. Đặt cử chỉ ngay sau điều Linh nghe được về ba.',
'Linh vò rồi vuốt tờ chương trình, khiến diễn biến của câu chuyện trở nên chân thực, gần gũi.','Nêu rõ tâm trạng trước và sau khi biết sự thật thay vì chỉ khen cách kể.'],
['a6','“Cố gắng chưa chắc đem lại kết quả, song muốn đạt mục tiêu phải bỏ công sức.” Chọn luận điểm giữ đủ cả hai vế.',
'Nỗ lực cho ta cơ hội tiến gần mục tiêu, còn trở ngại buộc ta xem lại cách làm.','“Cơ hội” giữ được giới hạn của nỗ lực. Việc đổi cách làm vẫn đòi hỏi ta tiếp tục cố gắng.',
'Nỗ lực đến cùng giúp người trẻ nắm chắc kết quả dù chưa chọn được cách làm thích hợp.','“Nắm chắc” biến khả năng thành bảo đảm. Hãy tính cả phương pháp và hoàn cảnh.',
'Khi kết quả còn tùy hoàn cảnh, người trẻ nên chờ cơ hội thuận lợi mới bắt tay thực hiện.','Câu này làm mờ vai trò của nỗ lực. Thử nêu điều có thể rèn ngay cả lúc chưa thuận lợi.'],
['b1','Cây sấu “bước ra, ôm choàng” lấy bác Thông sau nhiều năm. Câu nào lí giải đúng sức gợi của phép nhân hóa?',
'Cái ôm biến cây sấu thành người bạn cũ không nén nổi mừng tủi ngày gặp lại.','Động tác “ôm choàng” có độ gấp gáp, gợi tình cảm dồn nén trong một cuộc đoàn tụ.',
'Cử chỉ bước ra cho thấy cây sấu rất gần bác Thông về khoảng cách trong bức tranh.','Khoảng cách chỉ là bề mặt. Hãy thử thay “ôm choàng” bằng “đứng cạnh” để thấy tình cảm mất đi.',
'Cử chỉ ôm choàng hé lộ nỗi sợ của cây sấu rằng bác Thông sắp đi xa một lần nữa.','Đoạn này cho biết họ vừa gặp lại. Nỗi sợ chia xa lần nữa cần thêm căn cứ.'],
['b2','Bác Thông ngập ngừng xin nhường chỗ trong tranh cho Duy đã hi sinh. Khi được hỏi đã quyết chưa, bác đáp “Phải”. Chọn cách đọc lời thoại.',
'Bác khó nói ra nguyện vọng, nhưng một tiếng “Phải” đủ cho thấy quyết tâm nhường chỗ.','Độ ngắn của lời đáp làm nổi bật sự dứt khoát sau những lời phân trần ngập ngừng.',
'Bác ngập ngừng từ đầu, rồi đáp cụt một tiếng vì vẫn chưa quyết có nên rời bức tranh.','Đọc đúng điều được hỏi. “Phải” xác nhận bác đã quyết chứ không phải trì hoãn.',
'Bác chỉ đáp một tiếng vì muốn tỏ cho cây sấu thấy mình xứng đáng đứng trong tranh.','Chi tiết xin nhường chỗ cho Duy cho thấy bác quan tâm tới việc ai nên được ghi nhớ.'],
['b3','Bạn muốn làm phiên dịch. Ví dụ nào cho thấy việc nhỏ mỗi ngày vun đắp ước mơ qua một quá trình điều chỉnh?',
'Mỗi tối tôi ghi âm một phút dịch, nghe lại chỗ hụt ý rồi tập riêng câu ấy hôm sau.','Quá trình thử, phát hiện lỗi và tập lại giải thích vì sao việc nhỏ có thể nâng năng lực.',
'Mỗi tối tôi ghi vào sổ ước mơ làm phiên dịch và kể với bạn bè về công việc tương lai.','Lời tự nhắc có thể duy trì động lực. Hãy bổ sung một thao tác rèn kĩ năng dịch và cách sửa lỗi.',
'Mỗi tối tôi nghe người giỏi dịch, nhận ra công việc này đòi hỏi vốn từ và khả năng ứng biến.','Đã có quan sát nghề. Cần thêm bước tự thử và thay đổi cách luyện từ điều quan sát được.'],
['b4','Bạn mê vẽ làm áp phích đẹp nhưng người xem vẫn hỏi giờ khai mạc. Câu nào kết nối việc hiểu mình với hiểu đời?',
'Biết mình thích màu sắc, bạn thử giữ bảng màu yêu thích và sửa bố cục cho giờ diễn dễ thấy.','Câu viết biến phản hồi của người xem thành một cách điều chỉnh sở thích trong công việc.',
'Người xem khen màu đẹp nên bạn hiểu rõ thế mạnh của mình và tiếp tục trau dồi cách phối màu.','Còn thiếu yêu cầu của người xem. Chi tiết họ vẫn hỏi giờ là căn cứ để điều chỉnh bố cục.',
'Vì khán giả vẫn hỏi giờ, bạn nhận ra nghề thiết kế đòi hỏi mình từ bỏ sở thích phối màu.','Phản hồi về giờ diễn chưa phủ nhận giá trị của màu sắc. Hãy tìm cách dung hòa hai yêu cầu.'],
['b5','Truyện dân gian cho Trương Ba tiếp tục sống nhờ thân xác khác. Trong kịch, ông từ chối nhập vào cu Tị. Nêu ý nghĩa của cách đổi kết.',
'Từ ước muốn được sống lại, vở kịch đặt thêm câu hỏi con người sẽ sống ra sao để là chính mình.','So sánh hai lựa chọn giúp làm rõ vấn đề về cách sống mà phần kết mới gợi ra.',
'Từ mong ước sống lại, hai phần kết cùng khẳng định chỉ cần có một thân xác là con người được hạnh phúc.','Lời từ chối nhập vào cu Tị cho thấy nhân vật đã cân nhắc cả cái giá của sự hồi sinh.',
'Vở kịch thay thân xác người hàng thịt bằng thân xác cu Tị để câu chuyện hồi sinh tiếp tục thêm một lần.','Cu Tị chỉ là lựa chọn được đề nghị. Cần phân biệt lời đề nghị với quyết định của nhân vật.'],
['b6','Chế Lan Viên lặp “Khi” trước các mốc lịch sử. Nguyễn Ngọc Phú lặp “Nối” khi viết về biển và tình người. Đâu là đối chiếu cùng phương diện?',
'Cùng lặp từ đầu dòng, “Khi” mở chiều sâu thời gian, còn “Nối” kéo những bờ xa lại gần.','Cả hai vế đều xét cách một từ lặp tổ chức hình dung về Tổ quốc.',
'“Khi” gợi những trang sử vẻ vang của dân tộc, còn đoạn thơ thứ hai sử dụng phép điệp từ.','Vế đầu nêu nội dung, vế sau mới gọi tên thủ pháp. Hãy chỉ ra “Nối” gợi quan hệ nào.',
'Cùng lặp từ đầu dòng, hai tác giả đều lần lượt kể lại những chiến công theo trật tự thời gian.','Đọc lại các đối tượng được “Nối”. Hình ảnh biển và người ở xa mở ra chiều không gian.'],
['b7','Người lớn khuyên người trẻ cứ thử, song khi họ mắc lỗi lại rút cơ hội. Câu nào nêu mâu thuẫn và một điều kiện để học từ lỗi?',
'Lời khuyến khích mất sức nặng khi lần đầu sai cũng là lần cuối được làm. Cần cho thử lại sau khi sửa lỗi.','Câu đầu đặt lời nói cạnh hành động. Câu sau bảo đảm có cơ hội thực hành điều vừa học.',
'Người trẻ chưa đủ kinh nghiệm nên cần nghe lời khuyên của người lớn và tránh những việc có nguy cơ mắc lỗi.','Hãy chỉ ra điểm bất nhất trong ứng xử của người lớn thay vì chỉ nêu hạn chế của người trẻ.',
'Lời khuyên và việc rút cơ hội khó đi cùng nhau. Để người trẻ tự tin, có thể bỏ qua việc xem xét lỗi.','Đã nêu đúng mâu thuẫn. Cần một bước giúp hiểu nguyên nhân và chịu trách nhiệm trước khi thử lại.'],
['c1','Người lớn nên “lùi lại một bước” để lắng nghe. Câu nào vừa giải nghĩa hình ảnh vừa nêu sự thay đổi trong cách dạy?',
'Bớt áp đặt để người trẻ được nói, người lớn chuyển từ quyết thay sang hướng dẫn họ tự lựa chọn.','Câu đầu giải nghĩa khoảng lùi trong ứng xử. Hai vai trò quyết thay và hướng dẫn làm rõ thay đổi.',
'Lùi lại là nhường phần nói cho người trẻ, cho họ thêm thời gian trình bày đầy đủ ý kiến riêng.','Đã giải được hình ảnh. Cần nói rõ sau khi nghe, người lớn sẽ thay đổi vai trò trong việc ra quyết định ra sao.',
'Người lớn cần tôn trọng lựa chọn riêng, vì thế tốt hơn hết là để người trẻ tự giải quyết mọi khó khăn.','Lắng nghe vẫn đi cùng hướng dẫn. “Mọi khó khăn” đẩy ý của văn bản đi quá xa.'],
['c2','Đề hỏi cách đi tiên phong trong một lớp có nhiều bạn ngại nhận sai. Câu nào trả lời thẳng vào “cách”?',
'Tôi có thể đưa bài sai của mình lên trước và rủ cả nhóm cùng tìm bước giải còn vướng.','Đã có người làm, hành động mở đầu và cách mời người khác cùng tham gia.',
'Dám đi đầu là một biểu hiện của bản lĩnh, nhất là trong lớp học có nhiều bạn còn sợ sai.','Đây là nhận xét về phẩm chất. Hãy thay “dám đi đầu” bằng việc làm có thể quan sát được.',
'Khi có một bạn đi đầu, lớp học sẽ cởi mở hơn và nhiều người có thêm cơ hội để tiến bộ.','Đây là lợi ích. Hãy cho thấy bạn đầu tiên đã làm gì để những bạn khác bớt ngại.'],
['c3','Hạnh xưng “tôi” và tình cờ nghe Thắm kể chuyện từng gặp Phương. Nhận xét nào phân biệt ngôi kể và điểm nhìn?',
'Truyện kể ở ngôi thứ nhất, người đọc biết chuyện cũ qua điều Hạnh nghe được lúc ấy.','Đại từ giúp xác định người kể. Giới hạn thông tin ở điều Hạnh vừa biết cho thấy điểm nhìn.',
'Truyện kể ở ngôi thứ nhất, nhưng điểm nhìn chuyển hẳn sang Thắm vì cô đang cất lời kể chuyện.','Lời Thắm là điều Hạnh nghe. Việc một nhân vật lên tiếng chưa đủ chứng minh sự chuyển điểm nhìn.',
'Truyện kể ở ngôi thứ ba, người kể biết hết suy nghĩ của Phương vì Hạnh đã nghe chuyện cũ.','Kiểm tra ai xưng “tôi”. Nghe một câu chuyện cũng chưa cho phép ta biết hết suy nghĩ người khác.'],
['c4','Dì Hảo thiếu cơm rồi bị chồng bỏ. Đào nhìn bát cơm nóng mà nhớ nhà. Đâu là câu so sánh đi từ chi tiết đến thân phận?',
'Cơm cạn phơi ra cảnh dì Hảo bị ruồng bỏ, còn bát cơm nóng khơi dậy ở Đào nỗi thèm một mái nhà.','Hai trạng thái của bữa cơm soi vào hai nỗi đau cụ thể, cùng đặt trên phương diện tình thân.',
'Dì Hảo thiếu cơm nên chồng bỏ đi, trong khi Đào nhớ về gia đình khi nhìn bát cơm nóng dưới đèn.','Cả hai vế đang kể việc. Thử dùng “phơi ra”, “khơi dậy” để nói điều chi tiết ấy giúp ta thấy.',
'Qua bữa cơm, cả hai người phụ nữ đều tìm thấy sự chăm sóc của gia đình giữa những tháng ngày cơ cực.','Đối chiếu lại hành động của chồng dì Hảo. Cái thiếu trong cảnh này chính là sự chăm sóc.'],
['c5','Sông Hồng được gọi là “mẹ”, gắn với hạt gạo. Huy Cận ví dòng nước với mạch máu. Chọn câu đối chiếu cách hai sông nuôi dưỡng.',
'Người mẹ sông bồi đắp bữa ăn, còn dòng sông như mạch máu gợi sức sống âm thầm chảy bên trong.','Cả hai hình ảnh được giải nghĩa theo một trục chung là sự nuôi dưỡng.',
'Sông Hồng hiện ra cùng hạt gạo và nhành dâu, còn Huy Cận sử dụng một phép so sánh rất giàu sức gợi.','Vế sau mới dừng ở tên thủ pháp. Cần nói mạch máu có vai trò gì với cơ thể.',
'Người mẹ và mạch máu đều gợi vẻ hùng vĩ của dòng chảy đang cuộn lên giữa thiên nhiên rộng lớn.','Hùng vĩ chưa sát với bữa ăn và mạch máu. Hãy tìm chức năng chung của hai hình ảnh.'],
['c6','Giữa tiếng bom, tiếng đàn “mát trong như suối đầu nguồn”. Câu nào gắn phép so sánh với hoàn cảnh nghe?',
'Giữa tiếng bom, người nghe như được dòng âm thanh trong lành vuốt dịu cả nỗi căng thẳng.','Cảm giác mát của nước gợi sức xoa dịu của tiếng đàn, càng rõ khi đặt cạnh tiếng bom.',
'Tiếng đàn được ví với suối đầu nguồn vì cả hai đều có thể vang xa giữa không gian núi rừng.','Đoạn thơ nhấn vào “mát trong”. Hãy thử tả cảm giác ở người nghe thay vì suy đoán địa hình.',
'Dòng suối trong mát gợi cho người nghe hình ảnh thiên nhiên tươi đẹp và sức sống của cảnh vật.','Cần nối cảm giác ấy với tiếng đàn và sự căng thẳng khi bom vẫn nổ.'],
['c7','“Lưa thưa mưa biển ấm chân trời” rồi đến bữa cơm thơm giữa ngày mưa. Câu nào nối cảnh biển với đời sống?',
'Cái “ấm” trải từ chân trời vào bữa cơm, khiến biển rộng cũng gần gũi như một mái nhà.','Một từ khóa dẫn từ cảm giác về không gian đến hơi ấm sinh hoạt gia đình.',
'Ngoài biển có mưa lưa thưa, còn trên thuyền những con người lao động đang dùng bữa cơm ngày xuân.','Hai hình ảnh mới đứng cạnh nhau. Thử chọn một cảm giác nối chúng lại.',
'Mưa thưa làm trời ấm lên, giúp người dân có bữa cơm no đủ sau một mùa đánh bắt bội thu.','Bữa cơm chưa đủ chứng minh cả mùa bội thu. Hãy nối hai hình ảnh bằng cảm giác thay vì suy diễn nguyên nhân.']
];
const bank = new Map(questions.map(q=>[q[0],q]));
const ids=[...bank.keys()];
const letters='ABC';
const shuffle=arr=>{
 const a=arr.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
};
const lesson=id=>window.VAN_LESSONS.find(x=>x.id===id);
const escape=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const button=(du,label,cls='')=>`<button type="button" class="vb ${cls}" data-v="drills" data-du="${du}">${label}</button>`;
const mistakes=h=>ids.filter(id=>h[id]?.miss);
function begin(history,retry){
 const missed=shuffle(mistakes(history));
 const fresh=shuffle(ids.filter(id=>!history[id]));
 const old=shuffle(ids.filter(id=>history[id]&&!history[id].miss)).sort((a,b)=>history[a].at-history[b].at);
 const batch=(retry?missed:[...missed,...fresh,...old]).slice(0,5);
 if(!batch.length)return null;
 const slots=[...shuffle([0,1,2]),...shuffle([0,1,2])];
 return {queue:batch.map((id,i)=>{
 const order=shuffle([1,2]);order.splice(slots[i],0,0);
 return {id,order,pick:null}
 }),index:0}
}
function inner(s){
 const h=s.drills?.history||{},r=s.drills?.round,miss=mistakes(h);
 const done=ids.filter(id=>h[id]).length;
 const finished=r&&r.index>=r.queue.length;
 if(!r||finished||r.closed){
 const total=finished?r.queue.filter(x=>x.pick===0).length:0;
 const title=finished?'Đúng '+total+'/'+r.queue.length+' câu trong lượt này':'Chọn câu viết sát đề';
 return `<div class="vd-intro"><div><h3>${title}</h3><small>${done?'Đã luyện '+done+'/'+ids.length+' câu · '+miss.length+' câu cần sửa':'5 tình huống mỗi lượt · Có giải thích cho từng lựa chọn'}</small></div><div class="vd-ops">
 ${r?.closed&&!finished?button('resume','Tiếp tục lượt này','primary'):button('start',finished?'Luyện lượt mới →':'Luyện 5 câu →','primary')}
 ${miss.length&&(!r||finished)?button('retry','Ôn câu sai'):''}
 </div></div>`
 }
 const q=r.queue[r.index],row=bank.get(q.id),answered=q.pick!==null;
 const correctAt=q.order.indexOf(0);
 const nav=`<div class="vd-flex"><span class="veye">LUYỆN DIỄN ĐẠT · ${r.index+1}/${r.queue.length}</span>${button('exit','Thu gọn','link')}</div>`;
 const steps=r.queue.map((item,i)=>`<i class="${item.pick!==null?item.pick===0?'vd-good':'vd-miss':i===r.index?'vd-now':''}"></i>`).join('');
 const opts=q.order.map((v,i)=>{
 const selected=v===q.pick,good=answered&&v===0,bad=answered&&selected&&v!==0;
 return `<button class="vd-opt ${bad?'vd-wrong':good?'vd-right':''}" type="button" data-v="drills" data-du="pick" data-dpick="${i}" ${answered?'disabled':''}>
 <b>${letters[i]}</b><span>${escape(row[2+v*2])}${good||bad?`<strong>${good?(selected?'✓ Bạn chọn đúng':'✓ Gợi ý phù hợp nhất'):'Bạn chọn · Cần sửa'}</strong>`:''}</span></button>`
 }).join('');
 const feedback=answered?`<div class="vd-note" role="status" tabindex="-1">
 <h4>${q.pick===0?'Đúng rồi!':'Đọc lại phương án '+letters[correctAt]}</h4>
 ${q.pick!==0?`<p>${escape(row[3+2*q.pick])}</p>`:''}<p>${escape(row[3])}</p>
 <details><summary>Vì sao ${q.pick===0?'hai cách khác':'cách còn lại'} chưa sát?</summary><div class="vbody">${q.order.map((v,i)=>v!==0&&v!==q.pick?`<p><b>${letters[i]}.</b> ${escape(row[3+v*2])}</p>`:'').join('')}</div></details>
 <div class="vd-flex">${button('next',r.index+1===r.queue.length?'Xem kết quả →':'Câu tiếp →','primary')}<button type="button" class="vb link" title="${escape(lesson(q.id)?.title)}" data-v="lesson" data-which="${q.id}">Viết thử theo đề ↗</button></div>
 </div>`:'';
 return `${nav}<div aria-hidden="true" class="vd-strip">${steps}</div><h3 tabindex="-1" id="vd-current">${escape(row[1])}</h3><div class="vd-options" role="group" aria-labelledby="vd-current">${opts}</div>${feedback}`
}
function render(s){
 return `<section class="vd-drill" aria-label="Luyện chọn cách diễn đạt">${inner(s)}</section>`
}
function action(node,s,save){
 const el=node.closest('.vd-drill');
 if(!el)return;
 const d=s.drills||={history:{},round:null};
 const task=node.dataset.du;
 const r=d.round;
 if(task==='start'||task==='retry')d.round=begin(d.history,task==='retry');
 else if(!r)return;
 else if(task==='exit'||task==='resume')r.closed=task==='exit';
 else {
 const q=r.queue[r.index];if(!q)return;
 if(task==='pick'){
 const val=q.order[+node.dataset.dpick];if(q.pick!==null||val==null)return;
 q.pick=val;
 const rec=d.history[q.id]||={tries:0,hits:0};
 rec.tries++;rec.miss=val!==0;rec.at=Date.now();if(!rec.miss)rec.hits++;
 }else if(task==='next'&&q.pick!==null)r.index++;
 else return;
 }
 const ok=save();
 el.innerHTML=inner(s)+(ok===false?'<p role="alert">Chưa lưu được lượt này. Hãy kiểm tra dung lượng trình duyệt.</p>':'');
 const target=el.querySelector('.vd-note')||el.querySelector('#vd-current')||el.querySelector('button');
 target?.focus({preventScroll:true});
 const region=el.querySelector('.vd-note')||el,rect=region.getBoundingClientRect();
 if(rect.top<72||rect.bottom>innerHeight-12)region.scrollIntoView({block:'start'})
}
window.VanDrills={render,action};
})();