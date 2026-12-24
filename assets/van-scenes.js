/* Minh họa trong kho đề. Tất cả được vẽ bằng đường nét SVG, dùng ngoại tuyến. */
(()=>{
'use strict';
const ink='#133f46',deep='#0c5254',jade='#218978',mint='#92cc9c',paper='#fffae5',sun='#ffd371',rust='#d06638',brick='#943e38',navy='#1c3154',blue='#376384';
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const line=(d,c,w=1.5)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const disk=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const oval=(x,y,a,b,c)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const group=(x,y,s,body,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`;
const repeat=(n,cb)=>Array.from({length:n},(_,i)=>cb(i)).join('');
const spark=(x,y,s,c=paper)=>group(x,y,s,path('M0-7Q0 0-6 0Q0 0 0 7Q0 0 6 0Q0 0 0-7',c));
const bird=group(0,0,1,path('M0 0q7-2 10 3 3-6 11-6Q12-1 10 6Q7 1 0 0',ink));
const cloud=(x,y,k)=>group(x,y,k,path('M0 0q4-8 16-6 7-16 25-2 10-4 16 5l19 3Z',paper));
const blade=(x,y,s,a,c)=>group(x,y,s,path('M0 0Q-14-15 0-42Q15-16 0 0',c)+line('M0 0L0-30','#ffffff59',.8),a);
const flower=(x,y,s,c,a)=>group(x,y,s,line('M1 0Q4 24-4 70',deep,2)+blade(2,29,.62,-55,jade)+blade(1,38,.78,45,mint)+repeat(7,i=>group(0,0,1,oval(0,-8,4.4,9,c),i*360/7))+disk(0,0,4.7,sun)+disk(-1,-1,2,rust),a);
const tree=(x,y,s,c)=>group(x,y,s,path('M-3 0L-1-46H1L4 0Z',ink)+line('M0-14l-12-9m12 6 11-20',ink,2)+disk(-10,-31,12,c)+disk(7,-34,14,c)+disk(1,-46,12,c)+disk(-7,-46,8,'#ffffff21'));
const mountain=(night=false)=>path('M0 67Q25 28 56 49L92 27L137 57L191 37L240 57L293 19L340 47V120H0Z',night?'#456182':'#96c4b4')+path('M0 77L51 46Q123 74 179 70L264 42Q292 61 340 59V120H0Z',night?'#2b486a':'#52a89a')+path('M0 86Q92 56 176 87Q244 40 340 86V120H0Z',night?'#223959':'#228779');
const lake=(night=false)=>rect(0,75,340,45,night?'#305377':'#6ebdbd')+repeat(29,i=>line('M'+(i*59%340)+' '+(78+i*41%39)+'h'+(6+i*5%21),i%3?'#ffffff66':'#14395033',1.3));
const field=(night=false)=>path('M0 87Q71 72 171 98T340 77V120H0Z',night?navy:deep)+path('M0 106Q80 75 170 110Q245 90 340 96V120H0Z',night?'#102844':ink);
const stars=repeat(27,i=>disk((i*67+22)%337,5+i*31%65,i%5===0?1.5:.8,paper))+spark(40,18,1)+spark(254,33,.9)+spark(153,38,.7);
const dawn=disk(220,37,26,sun)+cloud(44,31,.84)+cloud(240,46,.72)+group(112,26,.7,bird)+group(131,20,.45,bird);
const night=disk(236,31,21,'#fff0c2')+stars;
const hedges=(dark=false)=>repeat(17,i=>blade(i%2?i*4:340-i*3,123,.48+(i*13%34)/34,(i%2?1:-1)*((i*21%95)-30),[dark?navy:deep,dark?blue:jade,ink][i%3]));
const bamboo=repeat(5,i=>line('M'+i*13+' 140l22-150',ink,3)+blade(i*13+18,23+i*37%56,.85,i%2?-56:77,i%2?jade:deep));
const boats=(x,y,s,c)=>group(x,y,s,path('M-36 1Q1 6 34-3L22 8H-21Z',ink)+line('M0 2V-55',ink,1.8)+path('M3-51Q39-28 30-6L4-4Q9-28 3-51',c)+path('M-3-42Q-9-16-27-1L-2-2Z',paper)+line('M-30 12h48M-17 15H3',paper,1));
const book=group(0,0,1,path('M-64-16L-10-14L0-10L11-14L64-16L72 21L3 28H-3L-72 21Z',brick)+path('M-60-18Q-39-25 0-10Q34-25 60-18L67 17Q34 11 0 25Q-34 11-67 17Z','#f6bc68')+path('M-56-25Q-20-28 0-11L0 22Q-21 8-64 13Z',paper)+path('M56-25Q20-28 0-11L0 22Q21 8 64 13Z','#fff2c6')+repeat(4,i=>group(0,7*i,1,line('M-48-17Q-27-16-8-8M9-8Q26-17 47-17','#cd9359',1))));
const leafyTree=tree(247,102,1.47,deep)+tree(286,91,.89,jade)+tree(30,103,1.4,ink);
const ray=(n,a,b,c)=>path(repeat(n*2,i=>{const r=i%2?b:a;return (i?'L':'M')+(Math.sin(i*Math.PI/n)*r).toFixed(2)+' '+(-Math.cos(i*Math.PI/n)*r).toFixed(2)})+'Z',c);
const drum=disk(0,0,46,'#985338')+disk(0,0,43,'#e6a657')+disk(0,0,39,'#a55938')+repeat(24,i=>group(0,0,1,path('M-4-37H4L0-30Z',sun),i*15))+disk(0,0,28,sun)+disk(0,0,25,'#8b4637')+ray(12,23,12,sun);
const bowl=(x,y,s)=>group(x,y,s,oval(0,22,47,5,'#00000025')+rect(-14,13,28,9,ink,3)+path('M-35-5Q-30 20 0 20Q29 20 35-5Z',paper)+oval(0,-5,35,7,blue)+oval(0,-5,31,5,'#e9d399')+path('M-29-4Q-21-17-12-12Q7-24 15-12Q26-14 29-4Q8 2-29-4',paper)+line('M-27 3Q0 11 27 3M-24 7Q0 15 24 7',blue)+line('M-9-22q-7-5 0-12t0-11M8-24q-6-6 0-12',paper,2));
const mask=(x,y,scale,color,other,a)=>group(x,y,scale,path('M-30-26Q0-36 30-26C31 5 22 34 0 42C-22 34-31 5-30-26',color)+path('M0-30Q20-30 30-26C31 5 22 34 0 42Z','#1d31451c')+path('M-24-8Q-13-16-4 0Q-18 4-24-8M24-8Q13-16 4 0Q18 4 24-8',other)+line(color===paper?'M-12 15Q0 27 12 15':'M-12 22Q0 8 12 22',other,3)+spark(0,-16,.85,sun),a);
const scenes={
p13:['Hoa dại nở trên dãy Hoàng Liên','#c2eaec','#fff3c9',dawn+mountain()+field()+hedges()+repeat(15,i=>flower(11+i*23,65+i*41%49,.54+(i%4)*.18,[paper,'#f7a692','#ffe586','#dfb4e6'][i%4],i*41%46-20))],
p15:['Con đường uốn qua đồi dưới nắng sớm','#ffd1ab','#ffebae',dawn+mountain()+field()+path('M208 75Q107 79 179 89Q234 95 98 120H211Q264 99 197 89Q125 80 208 75',sun)+tree(72,105,1.4,ink)+tree(261,101,.81,deep)+hedges()],
p17:['Họa tiết mặt trống đồng giữa làng quê','#fae1b1','#ffefcf',cloud(211,29,1)+mountain()+field()+group(174,63,1.12,drum)+bamboo+group(338,0,-1,'')+blade(318,120,1.6,-37,mint)+blade(304,127,1.4,18,jade)],
p36:['Cây xanh bước ra từ khung tranh','#c4e3da','#fff2c3',dawn+mountain()+field()+leafyTree+rect(102,13,124,92,'#ae622f',4)+rect(106,17,116,84,sun)+rect(109,20,110,78,paper)+rect(117,26,94,65,'#b3ddda')+disk(190,45,13,sun)+path('M117 85Q162 56 211 78V91H117Z',mint)+tree(153,91,1.37,deep)+tree(190,87,.66,jade)+hedges()],
p46:['Mầm cây vươn khỏi cuốn sách mở','#b1e1d9','#fff4d8',dawn+mountain()+field()+group(172,89,1.05,book)+line('M172 79Q165 42 176 25',deep,3)+blade(173,53,1.06,-59,deep)+blade(171,67,1.28,55,jade)+blade(172,38,.74,30,mint)+spark(137,23,1,sun)+hedges()],
p33:['Hai mặt nạ sân khấu dưới ánh đèn','#172642','#c77c63',stars+path('M143 0H192L302 120H37Z','#ffdc8947')+path('M0 0H85Q62 64 18 74L41 120H0ZM340 0H255Q278 64 322 74L298 120H340Z',brick)+mask(139,59,1.24,paper,ink,-16)+mask(202,58,1.14,deep,paper,20)+spark(250,75,1.2,sun)],
p44:['Lá cờ trên dãy núi và sông Việt Nam','#f7c2a5','#fff2cd',dawn+mountain()+lake()+field()+line('M132 101V17',ink,3)+disk(132,15,3,sun)+path('M134 18Q151 10 173 19T211 17V59Q196 69 171 60T134 59Z','#c94137')+group(171,39,1,ray(5,15,6,sun))+hedges()],
p53:['Chòm sao chỉ đường trên bầu trời đêm','#142547','#678db4',stars+line('M70 29L116 16L169 42L209 31L238 46L292 21','#ffeab085',1)+[[70,29],[116,16],[169,42],[209,31],[238,46],[292,21]].map(([x,y],i)=>spark(x,y,1+i%2*.45,sun)).join('')+mountain(true)+field(true)+path('M206 74C69 88 243 94 132 120H177Q227 98 174 89T206 74','#a1c8d7')],
p55:['Vầng trăng soi xuống lòng giếng','#18365c','#7185ab',night+mountain(true)+field(true)+tree(65,98,1.55,ink)+path('M98 78H245V120H98Z','#7f949d')+line('M98 98Q173 127 245 98M143 90V108M201 90V108M174 109V120',navy,2)+oval(171,78,74,19,'#b9c5c4')+oval(171,78,60,13,navy)+oval(185,78,17,7,paper)+line('M176 79l26 1M156 81h17',blue)+hedges(true)],
p57:['Hai bát cơm và đôi đũa bên cửa sổ','#f2b07d','#f9e3b7',dawn+mountain()+rect(0,80,340,40,'#884f3e')+rect(0,73,340,8,'#cd8851')+bowl(115,78,1.23)+bowl(217,84,.9)+line('M187 103L279 87M191 108L279 90','#ffcf8c',3)+bamboo],
p59:['Nhành đào và trang sách Truyện Kiều','#f2c9c1','#fff2ca',cloud(25,28,1)+disk(240,42,27,'#fff3ce')+mountain()+field()+path('M0 9Q79 15 126 67L77 30L120 21L64 23L0 0',brick)+group(171,83,1.23,book)+[[29,12],[55,18],[90,25],[78,32],[106,43],[115,19],[260,104],[293,96]].map(([x,y],i)=>group(x,y,.6+i%2*.25,repeat(5,j=>group(0,0,1,oval(0,-7,6,8,i%2?'#ffb1ac':'#ffe4d3'),j*72))+disk(0,0,4,sun))).join('')],
p61:['Cánh buồm trên hai dòng nước gặp nhau','#afd9e5','#fff0ca',dawn+mountain()+lake()+path('M0 80Q98 73 191 120H0ZM340 74Q242 76 208 94Q269 84 340 88Z',deep)+boats(192,81,1.03,rust)+boats(279,79,.52,sun)+hedges()],
p63:['Hoa trắng và ngôi sao tưởng nhớ người lính','#203955','#eea87c',stars+mountain(true)+field(true)+group(167,40,1,ray(5,20,9,sun))+repeat(10,i=>flower(47+i*27,74+i*33%32,.53+i%2*.24,paper,i*43%36-16))+hedges(true)],
p65:['Đàn bầu dưới trăng, âm thanh như dòng nước','#122643','#6c9cc8',night+mountain(true)+lake(true)+path('M76 78L267 71L288 80L278 91L78 97L65 90Z','#b75533')+path('M76 78L267 71L288 80L90 88Z','#efbc68')+line('M98 80Q105 50 86 19','#633827',5)+oval(98,57,11,14,'#d48443')+line('M100 49L263 77',paper,1.7)+line('M148 46q7 6 15 0m-18-9q12 10 24 0',sun,2)+hedges(true)],
p14:['Tờ chương trình đã gấp dưới ánh đèn sân khấu','#644c6e','#edbb89',stars+path('M42 0H77L217 112H0ZM256 0H298L340 120H141Z','#ffe99744')+rect(0,98,340,22,brick)+group(170,60,1,rect(-44,-39,88,82,paper,3)+path('M-12-39L10 2L-12 43H-4L17 0L-4-39Z','#e2b98d')+line('M-26-22H27M-26-12H22M-26 20H29M-26 30H10','#ae7157',2)+group(1,4,1,ray(5,13,6,rust)),-13)+spark(98,72,1.3,sun)+spark(248,44,1.1,sun)],
p67:['Thuyền đi trong mưa xuân trên biển','#a6cbd4','#f3edcf',cloud(31,34,1.4)+cloud(235,28,1.24)+mountain()+lake()+boats(207,94,1.14,rust)+boats(95,78,.56,paper)+boats(129,83,.41,sun)+repeat(57,i=>line('M'+(i*63%340)+' '+(i*19%105)+'l-4 10','#f9fffeaa',1.15))],
sach:['Trang sách mở và ô cửa nhìn ra mầm cây','#f0d19c','#fff3d5',rect(54,9,232,93,ink,4)+rect(60,14,220,80,'#b3e2e9')+disk(218,41,19,sun)+cloud(75,37,.83)+path('M60 77L100 55L153 73L184 65L280 50V94H60Z',jade)+rect(166,10,7,85,ink)+rect(58,48,222,6,ink)+rect(0,91,340,40,'#ac6643')+group(159,92,1.04,book)+rect(250,79,34,29,rust,4)+blade(265,82,.97,-30,deep)+blade(268,84,.96,38,jade)]
};
window.VanScene=(id)=>{
 const [caption,top,bottom,scene]=scenes[id]||scenes.sach;
 return `<svg class="vs-scene" role="img" aria-label="${caption}" viewBox="0 0 340 120" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><title>${caption}</title>${rect(0,0,340,120,top)}${repeat(32,i=>`<rect y="${i*3.75}" width="340" height="4" opacity="${i/31}" fill="${bottom}"/>`)}${scene}</svg>`
};
})();
