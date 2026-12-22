
'use strict';
(()=>{
const $=id=>document.getElementById(id), app=$('app'), KEY='night-2412-v2';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const num=n=>String(n).padStart(2,'0');
const btn=(label,a,css='',off=false)=>`<button data-do="${a}" class="${css}" ${off?'disabled':''}>${label}</button>`;
const tag=t=>`<div class="tag">${t}</div>`;
const next=(to,label='Tiếp tục →')=>`<nav>${btn(label,'go:'+to,'main')}</nav>`;
const chiefPronoun=()=>s.gender?.[s.chief]==='F'?'cô':'ông';
const quote=t=>`<div class="talk">
 <figure>${s.gender?.[s.chief]==="F"?'<span class="actor passenger detective"></span>':'<img src="assets/inspector.webp" alt="">'}<figcaption>Thanh tra<br><strong>${name(s.chief)}</strong></figcaption></figure>
 <div class="speech">${t}</div></div>`;
const face=i=>`<span class="actor" aria-hidden="true" style="--x:${i%3*50}%;--y:${Math.floor(i/3)%3*50}%"></span>`;
const frame=(title,kicker,body)=>`<section class="story ${s.page}">${tag(kicker)}<h1>${title}</h1>${body}</section>`;
function avatar(i){
 const gender=s.gender?.[i]||'M';
 const rank=Array.from({length:i},(_,j)=>s.gender?.[j]||'M').filter(x=>x===gender).length;
 const id=(gender==='F'?8:0)+rank%8;
 return `<span class="actor passenger" aria-hidden="true" style="--x:${id%4*100/3}%;--y:${Math.floor(id/4)*100/3}%"></span>`;
}
const person=i=>`<div class="person">${avatar(i)}<span>${name(i)}</span></div>`;
const name=i=>esc(s.names[i]);
const pax=()=>s.names.map((_,i)=>i).filter(i=>i!==s.chief);
const n=()=>s.names.length-1;
const key=()=>esc(s.word);
const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
const save=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(s))}catch{}};
let s=read(KEY)||{page:'setup'};

function setup(){
 return `<section id="setup" aria-label="Thiết lập chuyến đi">
 <label class="upload"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 16V3m-6 6 6-6 6 6M3 15v6h18v-6"/></svg>Nhập file Excel<input id="xlsx" type="file" accept=".xlsx"></label>
 <a href="mau-da-hanh.xlsx?v=2" download="mau-da-hanh.xlsx">Tải file mẫu ↓</a>
 <div id="notice" role="status"></div></section>`;
}
const passwords=['Ánh trăng','Hải đăng','Đồng hồ','Dòng sông','Chim én','Cà phê','Kim cương','Sa mạc','Hoa hồng','Cầu vồng','Đại dương','Bão tuyết','Hoàng hôn','Lá thư','Ngọn nến','Mùa thu'];
const norm=x=>String(x??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').replace(/[^a-z0-9]/g,'');
async function importSheet(file){
 if(!file)return;
 const notice=$('notice'),form=$('setup');
 try{
 if(file.size>3000000||!file.name.toLowerCase().endsWith('.xlsx'))throw Error('Chọn file .xlsx dưới 3 MB.');
 $('xlsx').disabled=true;notice.textContent='Đang đọc danh sách…';
 const rows=await readXlsxFile(file);
 if(!form.isConnected)return;
 const head=(rows.shift()||[]).map(norm);
 const cols=[/ten|nguoichoi|^name$/,/gioitinh|gender/,/thanhtra|inspector/,/cauhoi|luot|phuthoi/,/thaoluan/].map(rx=>head.findIndex(x=>rx.test(x)));
 if(cols.includes(-1))throw Error('Thiếu tiêu đề cột. Vui lòng dùng mẫu .xlsx.');
 const list=[],pool=[],gender=[];
 const times=[new Set(),new Set()];
 rows.forEach((row,i)=>{
 const [who,sex,ok,q,d]=cols.map(c=>String(row[c]??'').trim().normalize());
 if(![who,sex,ok,q,d].some(Boolean))return;
 const g={nam:'M',male:'M',m:'M',nu:'F',female:'F',f:'F'}[norm(sex)];
 const yes=['co','yes','true','1','x'].includes(norm(ok));
 if(!who||who.length>24||/[\r\n]/.test(who)||list.some(x=>x.toLowerCase()===who.toLowerCase())||!['F','M'].includes(g)||(!yes&&!['khong','no','false','0'].includes(norm(ok))))throw Error(`Dòng ${i+2}: kiểm tra tên (không trùng, tối đa 24 ký tự), Nam/Nữ và Có/Không.`);
 list.push(who);gender.push(g);if(yes)pool.push(who);
 [q,d].forEach((v,j)=>{if(v)times[j].add(Number(v.replace(',','.')))});
 });
 if(list.length<3||list.length>30||!pool.length)throw Error('Cần 3–30 người và ít nhất một ứng viên Thanh tra.');
 const [q,d]=times.map(x=>[...x][0]);
 if(times.some(x=>x.size!==1)||!(q>=.1&&q<=30&&d>=1&&d<=60))throw Error('Nhập một thời lượng chung mỗi cột. Lượt hỏi 0,1–30 phút, thảo luận 1–60 phút.');
 const col=head.findIndex(x=>/mathieu|tukhoa|keyword/.test(x));
 const words=new Set(rows.map(row=>String(row[col]??'').trim().normalize()).filter(Boolean));
 const word=[...words][0]||passwords[Math.floor(Math.random()*passwords.length)];
 if(words.size>1||word.length>48)throw Error('Nhập một mật hiệu chung ở F2, tối đa 48 ký tự.');
 const chief=list.indexOf(pool[Math.floor(Math.random()*pool.length)]);
 s={names:list,chief,gender,pool,word,secs:Math.round(q*60),mins:d,id:crypto.getRandomValues(new Uint32Array(2)).join('-'),log:[],votes:[],draft:['',''],seen:0};
 trail=[{page:'setup'}];go('tickets');
 }catch(e){notice.textContent='Chưa nhập được. '+e.message}
 finally{if(form.isConnected) $('xlsx').disabled=false}
}
// Self-contained QR for a static host. No server or remote QR service.
function link(){
 const raw=new TextEncoder().encode(JSON.stringify([s.id,s.names,s.chief,s.word,s.gender.join('')]));
 return location.href.split('#')[0]+'#ticket='+btoa(String.fromCharCode(...raw));
}
function tickets(){
 return `<div class="grid"><section class="card center">${tag('Ga Hà Nội · Quầy nhận vé')}<h2>Vé tàu Dạ Hành</h2>
 <canvas id="qr"></canvas><p>Quét mã QR và nhập số thứ tự của bạn. Giữ kín mọi thông tin trên vé và thư đính kèm.</p>
 ${btn('Sao chép liên kết nhận vé','copy')}</section>
 <section class="card"><h2>Danh sách hành khách</h2><div class="seats">${s.names.map((_,i)=>`<div class="person"><b>${num(i+1)}</b> ${person(i)}</div>`).join('')}</div>
 <hr><small>Chỉ bắt đầu khi mọi người đã xác nhận nhận vé.</small>${next('invite','Cho tàu khởi hành →')}</section></div>`;
}
function drawQR(){
 const qr=new TrainQR(0,1);
 try{qr.addData(link());qr.make()}catch{$('qr').replaceWith('Mã quá dài. Hãy dùng liên kết nhận vé.');return}
 const c=$('qr'),ctx=c.getContext('2d'),size=qr.getModuleCount();
 c.width=c.height=(size+8)*6;c.style.width=Math.min(460,(size+8)*5)+'px';
 ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='black';
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)if(qr.isDark(y,x))ctx.fillRect((4+x)*6,(4+y)*6,6,6);
}
function phone(){
 document.querySelector('header').remove();
 let id;
 try{
 const data=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(location.hash.slice(8)),c=>c.charCodeAt(0))));
 const [game,list,chief,word,gender='']=data;
 if(!Array.isArray(list)||typeof word!=='string'||!list.every(v=>typeof v==='string')||!Number.isInteger(chief)||!list[chief])throw Error();
 id='ticket-'+game;s={names:list,chief,word,gender:String(gender).split("")};
 }catch{app.textContent='Vé không hợp lệ. Vui lòng quét lại mã.';return}
 const show=body=>app.innerHTML=`<section class="ticket card paper boarding">${tag('Đường sắt Đông Dương · Hạng nhất')}<h2>Vé tàu Dạ Hành</h2>${body}</section>`;
 function pick(){
 show(`<form><label>Số thứ tự trên màn hình<input id="seat" type="number" inputmode="numeric" min="1" max="${s.names.length}" required></label><button class="main">Kiểm tra tên</button></form>`);
 app.querySelector('form').onsubmit=e=>{
 e.preventDefault();const i=+$('seat').value-1;
 show(`${person(i)}<p>Đây có phải là bạn? Chỉ mở vé của chính mình.</p><nav><button id="back">Nhập lại</button><button class="main" id="open">Đúng, mở vé</button></nav>`);
 $('back').onclick=pick;$('open').onclick=()=>{try{sessionStorage.setItem(id,JSON.stringify(i))}catch{}ticket(i)};
 };
 }
 function ticket(i){
 const chief=i===s.chief;
 show(`${person(i)}<p>Ngày phát hành · ${chief?'24':'17'}/12/1934<br>Mật hiệu · <b>${key()}</b></p>${chief?
 `<small>20:50 · Phát hành theo yêu cầu của Giám đốc Đường sắt.</small><hr><h3>Thanh tra trưởng</h3>Bạn đang nghỉ phép và được người bạn cũ là Giám đốc Đường sắt mời lên tàu vào phút cuối. Giữ kín thân phận. Khi có hiệu lệnh, hãy đọc lời Thanh tra trên màn hình chung.`:
 `<hr><article class="note"><h3>Thư đính kèm</h3>${letter}</article><hr>Giữ kín bí mật. Bạn được phép nói dối để tránh bị tình nghi.`}
 <nav><button class="main" id="hide">Đã hiểu · Cất vé</button></nav>`);
 $('hide').onclick=()=>{show('<p>Đã cất vé. Hãy theo dõi màn hình chung.</p><button id="again">Xem lại vé của tôi</button>');$('again').onclick=()=>ticket(i)};
 }
 const i=read(id);if(Number.isInteger(i)&&s.names[i])ticket(i);else pick();
}
const letter=`<p>Mười hai năm trước, chữ ký của bạn đã không thể mang lại công lý cho An Nhiên.</p><p>Đêm nay, một nhát dao sẽ thay bạn làm điều đó.</p><p>Khoang số 13. Sau 23 giờ. Hãy mặc chiếc áo choàng đen đã chuẩn bị sẵn.</p><p>Và hãy nhớ, nếu có ai hỏi, bạn chưa từng rời khỏi khoang của mình.</p>`;


const scene=`<h3>Hồ sơ hiện trường</h3>Khoang số 13 · Trịnh Đức Thành<br>Phát hiện lúc 23:40 · Tử vong khoảng 23:00–23:40.
<p>Nạn nhân nằm trên giường, tử vong do mất máu sau nhiều vết đâm. </p><div class="keyfact">Một số vết rất sâu, những vết khác chỉ vừa xuyên qua da. Hướng đâm và lực tác động khác nhau đáng kể.</div>
Không có dấu hiệu giằng co rõ ràng. Tiền bạc và tư trang còn nguyên. Chưa tìm thấy hung khí.`;
const evidence=[
 ()=>scene,
 ()=>`<h3>Hai bóng người</h3>${tag('Lời khai · Nhân viên phục vụ')}<p>“Khoảng 23 giờ 10, lúc mang khay trà về phòng phục vụ, tôi thấy một người mặc áo choàng đen bước ra khỏi khoang 13.</p>
 <p>Chừng mười phút sau, khi đi ngang cuối hành lang, tôi lại thấy một người khác bước ra từ căn phòng ấy.</p>
 <p>Ban đầu tôi cứ ngỡ là cùng một người. Nhưng người thứ hai thấp hơn người trước khá nhiều. Tôi nhớ rất rõ, bởi người đầu tiên phải cúi đầu khi bước qua cửa.</p>
 Cả hai đều đội mũ rộng vành. Tôi không nhìn thấy mặt họ.”`,
 ()=>`${tag('Nhật báo Đông Dương · 24/12/1922')}<h3>Vụ án An Nhiên chính thức khép lại</h3>
 <p>Sau nhiều tháng xét xử, ông Trịnh Đức Thành được tuyên trắng án trong vụ án liên quan đến cái chết của cô gái trẻ An Nhiên vì không đủ bằng chứng kết tội.</p>
 <p>Thân nhân, bạn bè và những người từng chăm sóc An Nhiên đã đệ đơn yêu cầu tái điều tra. Yêu cầu sau đó bị bác bỏ.</p>
 <small>Mười hai năm rồi. Chúng tôi vẫn chưa hề quên.</small>
 <hr><h3>Đơn yêu cầu tái điều tra</h3>Hà Nội, ngày 24 tháng 12 năm 1922.
 <p>Chúng tôi, những người ký tên dưới đây, kính đề nghị xem xét lại phán quyết liên quan đến cái chết của An Nhiên. Chừng nào sự thật chưa được làm sáng tỏ, chúng tôi sẽ không từ bỏ việc đòi lại công lý cho cô ấy.</p>
 Tình trạng hồ sơ · Đã bác bỏ<p><small>Phần chữ ký bị ẩm mốc, không còn đọc được tên.</small></p>`,
 ()=>`<h3>Sổ đăng ký vé</h3>${tag('Toa hạng nhất · Tháng 12/1934')}
 <table><colgroup><col style="width:22%"><col><col style="width:14%"></colgroup>
 <tr><th>Ngày</th><th>Giao dịch</th><th>SL</th></tr>
 <tr><td>10/12</td><td>Phát hành vé khách danh dự</td><td>+01</td></tr>
 <tr><td>17/12</td><td>Phát hành vé theo danh sách đăng ký tập thể</td><td>+${num(n()+2)}</td></tr>
 <tr><td>24/12<br>20:45</td><td>Hủy vé trong danh sách đoàn do hai hành khách không có mặt khi điểm danh</td><td>−02</td></tr>
 <tr><td>24/12<br>20:50</td><td>Phát hành vé theo yêu cầu của Giám đốc Đường sắt</td><td>+01</td></tr></table>
 <p>Vé có hiệu lực · ${n()+2}<br>Hành khách thực tế · ${n()+2}</p><small>Phòng giao dịch hành khách, ga Hà Nội<br>Xác nhận lúc 20:55 ngày 24/12/1934</small>`
];
const invitation=()=>`<article class="paper document invitation">${tag('Quỹ từ thiện Bạch Hồng')}<h2>Đêm Giáng sinh</h2>
 Trân trọng kính mời quý vị dự tiệc trên chuyến tàu Dạ Hành.<hr>
 ${face(8)}<small>KHÁCH MỜI DANH DỰ</small><h3>Trịnh Đức Thành</h3>Nhà tài trợ chính của Quỹ Bạch Hồng<hr>
 21:00 · Khởi hành<br>21:30 · Tiệc chào mừng<br>22:00 · Phát biểu của khách danh dự<br>23:00 · Kết thúc buổi tiệc</article>`;
const invite=()=>`<div class="grid"><div class="copy">${tag('Ga Hà Nội · 21:00 · 24/12/1934')}<h1>Chuyến tàu Dạ Hành</h1>
 Đoàn tàu rời ga Hà Nội. Một toa hạng nhất được dành riêng cho những vị khách của Quỹ Bạch Hồng.
 <div class="party">${pax().slice(0,7).map((i,j)=>`<span style="--delay:${j*.13}s">${avatar(i)}</span>`).join('')}</div>
 </div>${invitation()}</div>${next('midnight','Kết thúc buổi tiệc →')}`;
// Anonymous pen strokes stay identical when the petition is reopened.
// Derive the same two fragments on every visit without exposing the roster order.
function signatureHints(){
 let seed=2166136261;
 for(const ch of String(s.id))seed=Math.imul(seed^ch.charCodeAt(0),16777619);
 function take(items){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return items.splice(Math.floor(seed/4294967296*items.length),1)[0];
 }
 const names=s.names.map(name=>name.normalize().match(/\p{L}/gu)||[]);
 const initials=names.map(chars=>chars[0]?.toLowerCase());
 const candidates=pax().map(i=>{
  const letters=names[i];
  const shared=initials.indexOf(initials[i])!==initials.lastIndexOf(initials[i]);
  const eligible=[];
  letters.forEach((letter,pos)=>{
   if((pos>0||shared)&&/^[bcdfghjklmnpqrstvwxzđ]$/i.test(letter))eligible.push(pos);
  });
  return {letters,eligible};
 }).filter(({letters,eligible})=>letters.length>=2&&eligible.length);
 const slots=Array.from({length:n()},(_,i)=>i);
 const hints=new Map();
 const key=letter=>letter.toLocaleLowerCase('vi');
 const pairs=[];
 for(let a=0;a<candidates.length;a++){
  for(let b=a+1;b<candidates.length;b++){
   const first=candidates[a],second=candidates[b];
   const options=[];
   for(const p of first.eligible)for(const q of second.eligible){
    if(key(first.letters[p])!==key(second.letters[q]))options.push([p,q]);
   }
   if(options.length)pairs.push({first,second,options});
  }
 }
 if(pairs.length){
  const {first,second,options}=take(pairs);
  const [p,q]=take(options);
  for(const [person,pos] of [[first,p],[second,q]]){
   hints.set(take(slots),{letter:person.letters[pos],before:pos,after:person.letters.length-pos-1});
  }
 }
 return hints;
}
function signatures(){
 const hints=signatureHints();
 const initials=[
  'M7 29 Q38 -6 27 20 T18 33 Q14 26 38 17 L30 30',
  'M9 23 C46 -6 13 42 16 33 Q40 4 34 21 L29 32',
  'M5 21 Q55 0 26 17 Q2 34 26 30 L39 11 L30 30',
  'M9 34 Q38 -6 28 17 Q7 39 22 18 Q33 1 33 30',
  'M7 29 C18 6 46 3 22 27 S35 38 39 13 L30 30'
 ];
 const tails=[
  'q17 -22 9 -3 t13 -5 q-8 20 10 1 t3 5 q8 7 29 -12',
  'q22 -33 10 -9 t16 -5 q-8 25 9 2 t1 8 Q74 33 94 22',
  'q22 -25 11 -6 t8 0 q7 -19 8 2 q17 -37 11 -8 T96 17',
  'q14 -21 10 -3 t16 -7 q-14 28 13 -3 Q51 46 94 19'
 ];
 return '<div class="signatures">'+Array.from({length:n()},(_,i)=>{
  const hint=hints.get(i);
  if(hint){
   const {letter,before,after}=hint;
   const x=22+63*before/Math.max(1,before+after);
   function smudge(start,end,count,variant){
    if(!count)return '';
    const width=end-start;
    const strokes=count===1?'M1 31 Q29 -6 19 19 T8 31 Q36 6 30 24 T40 26':initials[variant%5]+tails[variant%4];
    return `<g transform="translate(${start} 5) scale(${width/(count===1?40:96)} 1)">
     <path d="${strokes}" stroke-width="7" opacity=".42" vector-effect="non-scaling-stroke"/>
     <path d="${strokes}" stroke-width="2.2" opacity=".77" vector-effect="non-scaling-stroke" style="filter:blur(.85px)"/>
    </g>`;
   }
   return `<svg class="fragment" role="img" aria-label="Chữ ký còn đọc được ${esc(letter)}" viewBox="0 0 108 54" style="transform:rotate(${i%2?-5:2}deg)">
    ${smudge(6,x-13,before,i)}
    ${smudge(x+13,101,after,i+2)}
    <path d="M6 44 Q40 41 98 37" stroke-width="1.4" opacity=".65" style="filter:none"/>
    <text x="${x}" y="36" text-anchor="middle">${esc(letter)}</text>
   </svg>`;
  }
  const path=initials[i%5]+tails[i%4]+' M14 37 Q48 '+(24+i%11)+' 91 '+(24+i%8);
  return `<svg role="img" aria-label="Chữ ký nhòe mực" viewBox="0 0 108 48" style="transform:rotate(${i*7%13-6}deg) scale(${.86+(i*3%7)*.02});opacity:${.70+(i*5%8)*.035}">
   <ellipse cx="${34+i*17%42}" cy="25" rx="18" ry="9" fill="#453625" opacity=".24"/>
   <path d="${path}" stroke-width="5" opacity=".36"/>
   <path d="${path}" stroke-width="${1.6+i%4*.3}"/>
  </svg>`;
 }).join('')+'</div>';
}
function documentView(i){
 if(i===4)return invitation();
 const content=evidence[i]();
 if(i===2){
 const [news,petition]=content.split('<hr>');
 return `<div class="clippings"><article class="paper document news">${news}</article><article class="paper document petition">${petition}${signatures()}</article></div>`;
 }
 return `<article class="paper document doc${i}">${i===0?'<div class="photo"><img src="assets/cabin.webp" alt="Hiện trường khoang số 13"></div>':i===1?face(2):''}${content}</article>`;
}
const discovery=()=>`<section class="discovery">
 <div class="beats">
 <div class="before"><span>23:00 · Sau buổi tiệc</span><p>Các vị khách lần lượt trở về khoang riêng.</p><p>Đèn hành lang được vặn nhỏ.</p><p>Đêm ấy, những lời hứa năm xưa đã được thực hiện.</p></div>
 <div class="shock">23:40<p>Tiếng ly vỡ.</p><p>Một tiếng hét vang lên từ cuối hành lang.</p></div>
 <div class="bodyshot"><img src="assets/cabin.webp" alt="Trịnh Đức Thành nằm bất động trong khoang tàu"><h2>Thi thể ông Thành được phát hiện tại khoang số 13.</h2></div>
 </div>
 <div class="arrival">${quote(`Xin mọi người bình tĩnh. Tôi là ${name(s.chief)}, Thanh tra trưởng. Tôi sẽ tiếp quản cuộc điều tra cho đến khi đoàn tàu đến ga tiếp theo. Không một ai được phép rời đi.`)}
 ${next('crime','Kiểm tra hiện trường →')}</div>
 ${btn('Bỏ qua hiệu ứng','skip','skip')}</section>`;
const pages={
 setup,tickets,invite,
 midnight:discovery,
 crime:()=>`${documentView(0)}${next('rules','Nghe nhận định của Thanh tra →')}`,
 rules:()=>`<div class="grid"><section class="card">${tag('Giả thuyết đầu tiên')}<h2>Xác minh danh tính</h2>
 ${quote('Toa tàu này chỉ dành cho khách mời của Quỹ Bạch Hồng. Tôi nghi ngờ hung thủ đã sử dụng vé giả để tiếp cận ông Thành.<p>Tất cả khách mời chính thức đều nhận được cùng một mật hiệu. Nếu có người sử dụng vé giả, rất có thể mật hiệu của họ khác với chúng ta. Tôi chưa biết có bao nhiêu người liên quan.</p>Hãy lần lượt đặt câu hỏi cho nhau để chứng minh mình biết mật hiệu mà không trực tiếp tiết lộ nó. Tôi sẽ quan sát từng câu hỏi và từng câu trả lời.')}
 </section><section class="card paper"><h3>Quy tắc thẩm vấn</h3>
 <p>Thanh tra hỏi đầu tiên. Hãy chọn một người chưa trả lời và đặt câu hỏi A hoặc B. Người vừa trả lời sẽ hỏi tiếp. Lượt cuối quay lại hỏi Thanh tra.</p>
 <p>${s.secs} giây mỗi lượt. Không công khai mật hiệu hoặc thông tin riêng nhận được đầu game.</p>
 <b>Nhiệm vụ của Hành khách</b><p>Chứng minh bản thân là khách mời hợp lệ, tránh bị tình nghi và phối hợp cùng Thanh tra tìm ra hung thủ.</p>
 <b>Nhiệm vụ của Thanh tra</b><p>Quan sát, thu thập bằng chứng để vạch trần toàn bộ những kẻ đứng sau cái chết của Trịnh Đức Thành.</p>
 ${next('round','Bắt đầu thẩm vấn →')}</section></div>`,
 clue1:()=>`<div class="grid"><section class="copy">${tag('Vật chứng 01 · Lời khai')}<div class="corridor"></div>
 ${quote('Hai người mặc trang phục giống nhau cùng xuất hiện tại một địa điểm trong khoảng thời gian xảy ra án mạng… Xin mời các vị tiếp tục.')}</section>${documentView(1)}</div>${next('round','Tiếp tục thẩm vấn →')}`,
 clue2:()=>`${tag('Vật chứng 02 · Trong chiếc cặp da dưới gầm giường nạn nhân')}${documentView(2)}
 ${quote('Mười hai năm trước, cũng vào đúng ngày này… Liệu có ai trong số các vị từng quen biết An Nhiên?')}
 ${next('debate','Bắt đầu thảo luận →')}`,
 clue3:()=>`${tag('Vật chứng 03 · Bản sao do trưởng tàu cung cấp')}${documentView(3)}${next('debate','Tiếp tục thảo luận →')}`,
 round:question,
 debate:()=>`<div class="grid"><section class="card"><h2>Thảo luận</h2>${clock()}${quote('Nếu có bất kỳ điều gì muốn giải thích, hoặc bất kỳ ai mà các vị nghi ngờ, đây là lúc để lên tiếng.')}Hành khách có quyền tranh luận và bảo vệ bản thân. Thanh tra tự do đặt câu hỏi và điều phối cuộc thảo luận.${next(s.seen===3?'vote':'clue3',s.seen===3?'Đưa ra phán quyết →':'Mở vật chứng cuối →')}</section>${archive()}</div>`,
 vote:()=>`<div class="grid"><section class="card">${tag('Phán quyết · '+name(s.chief))}<h2>Ai liên quan đến cái chết của Trịnh Đức Thành?</h2>${quote('Không còn thời gian nữa, mọi người hãy đưa ra lựa chọn và lời cuối cùng sẽ do tôi quyết định')}<p>Chọn các nghi phạm và giải thích suy luận trước khi xác nhận.</p><div class="seats">${pax().map(i=>btn(person(i),'vote:'+i,s.votes.includes(i)?'chosen':'')).join('')}</div><nav>${btn('Xác nhận phán quyết','lock','main',!s.votes.length)}</nav></section>${archive()}</div>`
};


function archive(){
 const labels=['Hiện trường','01 · Lời khai','02 · Báo và đơn','03 · Sổ vé','Thiệp mời'];
 return `<section class="card archive"><div class="files">${labels.map((v,i)=>i<=s.seen||i===4?btn(v,'file:'+i):'').join('')}</div>
 <div class="bookhead"><h3>Biên bản thẩm vấn</h3><small>${s.log.length} / ${s.names.length} lượt</small></div>
 <div class="records">${s.log.map(({from,to,opts,pick},i)=>`<article class="entry">
 <div class="pair"><small>#${num(i+1)}</small><strong>${name(from)}</strong><small>hỏi →</small><strong>${name(to)}</strong></div>
 <div class="options">${opts.map((text,j)=>`<div class="${pick===j?'picked':''}"><small>${j?'B':'A'}</small> ${esc(text)||'—'}${pick===j?'<b> ✓</b>':''}</div>`).join('')}</div>
 ${pick===2?'<small>Hết giờ</small>':''}</article>`).join('')||'<p>Chưa có câu trả lời.</p>'}</div></section>`;
}
function openFile(i){
 const modal=$('viewer');
 modal.querySelector('section').innerHTML=documentView(i);
 modal.showModal();modal.scrollTop=0;
}
const remaining=()=>s.until?Math.max(0,Math.ceil((s.until-Date.now())/1000)):s.left;
const fmt=x=>num(Math.floor(Math.ceil(x)/60))+":"+num(Math.ceil(x)%60);
function clock(){
 return `<div class="row"><b id="clock">${fmt(remaining())}</b>${btn(s.until?'Tạm dừng':'Tiếp tục','pause','',remaining()===0)}${btn('Đặt lại giờ','reset')}</div>`;
}
function question(){
 const last=s.log.length===s.names.length-1;
 const choices=last?[s.start]:pax().filter(i=>i!==s.start&&!s.log.some(r=>r.to===i));
 return `<div class="grid"><section class="card">${tag('Lượt '+(s.log.length+1)+' / '+s.names.length)}
 <h2>Hỏi A hoặc B</h2>
 <small>${s.from===s.chief?'Thanh tra · Người hỏi':'Người hỏi'}</small>${person(s.from)}<hr>
 <label>Người trả lời<select id="target"><option value="">Chọn để bắt đầu tính giờ</option>${choices.map(i=>`<option value="${i}" ${i===s.to?'selected':''}>${name(i)}</option>`).join('')}</select></label>
 ${s.to==null?'':clock()}
 <div class="row">${['A','B'].map((v,i)=>`<label>Phương án ${v}<input autocomplete="off" maxlength="120" value="${esc(s.draft[i])}" id="opt${i}"></label>`).join('')}</div>
 <div class="row">${btn('Chọn A','pick:0','main',s.to==null)}${btn('Chọn B','pick:1','',s.to==null)}</div>
 ${s.to!=null&&!remaining()?'<nav>'+btn('Ghi nhận hết giờ','pick:2')+'</nav>':''}
 </section>${archive()}</div>`;
}
const stackKey=KEY+'-back';
let trail=read(stackKey)||[];
function remember(){
 const copy=structuredClone(s);
 if(copy.until){copy.left=remaining();copy.until=0;copy.resume=true}
 trail.push(copy);
}
function rewind(){
 if(!trail.length)return;
 if(s.page==='tickets'&&!confirm('Về thiết lập? Phát vé lại sẽ bốc lại Thanh tra.'))return;
 s=trail.pop();
 if(s.resume){start(s.left);delete s.resume}
 render();scrollTo(0,0);
}
function answer(pick){
 if(s.to==null)return;
 if(pick!==2&&s.draft.some(v=>!v.trim()))return alert('Nhập đủ hai phương án A và B.');
 remember();
 s.log.push({from:s.from,to:s.to,opts:s.draft,pick});
 s.from=s.to;s.to=null;s.draft=['',''];s.until=0;
 if(s.log.length===s.names.length)go('clue2');
 else go(s.log.length===Math.ceil(s.names.length/3)?'clue1':'round');
}
function start(seconds){s.left=seconds;s.until=Date.now()+seconds*1000}
function go(page){
 if(page==='clue3')s.left=remaining();
 s.until=0;
 if(page==='round'&&!s.log.length)s.start=s.from=s.chief;
 if(page.startsWith('clue'))s.seen=+page.at(-1);

 if(page==='debate')start(s.page==='clue3'?s.left:s.mins*60);
 
 s.page=page;render();scrollTo(0,0);cue(page);
}
// Short, optional locally synthesized cues. No autoplay on the ticket page.
let audio, audible=false;
function cue(page){
 if(!audible||!audio)return;
 const notes={invite:[392,523,659],midnight:[587,440,220],crime:[147,139],clue1:[131,131,131],clue2:[330,294],clue3:[880,880,660,880],vote:[196,247],theory:[165,147],result:[262,330,392],ending:[523,659,784,1047],justice:[392,330,262],secret:[523,494,392],time:[660,440]};
 const tones=notes[page]||[];
 tones.forEach((f,i)=>{
 const t=audio.currentTime+i*(page==='clue3'?.13:.25);
 const osc=audio.createOscillator(),amp=audio.createGain();
 osc.type='triangle';osc.frequency.value=f;
 amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(.11,t+.012);
 amp.gain.exponentialRampToValueAtTime(.0001,t+(page==='clue1'?.14:1.3));
 osc.connect(amp).connect(audio.destination);osc.start(t);osc.stop(t+1.4);
 });
}
function tick(){
 if(!s.until)return;
 const left=remaining();
 if(s.page==='debate'&&s.seen<3&&left<=(s.mins>2?120:s.mins*30)){
 remember();trail.at(-1).resume=false;go('clue3');return;
 }
 if(!left){
 s.until=0;s.left=0;
 if(s.page==='debate'){save();$('clock').textContent='00:00';app.querySelector('[data-do="pause"]').disabled=true}
 else render();
 cue("time");return;
 }
 if($('clock'))$('clock').textContent=fmt(left);
}
const all=()=>s.votes.length===n();
const reveal=(title,body,to,label)=>frame(title,'23:58 · Sự thật',body+next(to,label));
Object.assign(pages,{
 theory:()=>reveal('Giả thuyết đầu tiên','Còn hai phút nữa là Giáng sinh.<p>Cuộc điều tra bắt đầu bằng giả thuyết hung thủ dùng vé giả và có mật hiệu khác những người còn lại.</p><h3>Liệu có thực sự tồn tại một tấm vé giả?</h3>','truth','Đối chiếu vé →'),
 truth:()=>reveal('Không có kẻ giả mạo',`<table>${s.names.map((_,i)=>`<tr><td>${name(i)}</td><td>${key()}</td><td class="good">Hợp lệ</td></tr>`).join('')}</table><p>Tất cả đều có vé thật. Tất cả đều biết cùng một mật hiệu.</p>`,'petition'),
 petition:()=>reveal('Mười hai năm trước',`Trịnh Đức Thành dùng tiền bạc và những mối quan hệ để thoát khỏi sự trừng phạt. Những người yêu thương An Nhiên đã cùng ký đơn yêu cầu tái điều tra.<p>Họ chờ đợi. Một năm. Năm năm. Rồi mười hai năm. Công lý vẫn chưa bao giờ đến.</p><section class="card paper">${tag('Tái hiện · Những người ký đơn')}<h3>${pax().map(name).join(' · ')}</h3>${n()} chữ ký · 24/12/1922</section>`,'letters'),
 letters:()=>reveal('Những bức thư',`Năm ấy họ từng thề sẽ tự đòi công lý nếu pháp luật không thể trừng phạt ông Thành. Rồi họ mất liên lạc. Một tuần trước Giáng sinh, mỗi người nhận được vé tàu cùng một lá thư.<section class="card paper note">${letter}</section><p>Không ai biết những người khác có nhận được thư hay còn nhớ lời thề. Nhưng cuối cùng, tất cả đều đã lên tàu.</p>`,'knives'),
 knives:()=>reveal('Khoang số 13',`Từng người khoác áo choàng đen, đi qua cùng một hành lang và bước vào cùng một căn phòng.<p>Có người ra tay trong căm phẫn. Có người run rẩy đến mức gần như không cầm nổi dao. Có người bước vào khi ông Thành đã trút hơi thở cuối cùng.</p>
 <p>Vì vậy các vết thương khác nhau cả về hướng và độ sâu. Nhân viên phục vụ khai đúng sự thật. Ông chỉ không ở đó đủ lâu để thấy những người còn lại.</p><b>Không ai biết nhát dao nào đã kết liễu mạng sống của ông Thành. Nhưng mỗi người đều góp một nhát dao vào bản án năm ấy.</b>`,'guest'),
 guest:()=>reveal('Vị khách ngoài dự tính',`<section class="card paper">${person(s.chief)}<hr>24/12/1934 · 20:50 · Phát hành theo yêu cầu của Giám đốc Đường sắt.</section>
 <p>Họ đã cố tình đặt hết chỗ trên toa tàu để không ai ngoài cuộc có thể đi cùng. Hai cái tên cuối danh sách chỉ được dùng để giữ chỗ. Khi cả hai vé bị hủy, một ghế vẫn bỏ trống. Chiếc ghế còn lại thuộc về Thanh tra.</p>
 <p>Thưa Thanh tra, ${chiefPronoun()} đã đúng về một điều. Trên chuyến tàu này thực sự có một người nằm ngoài kế hoạch. Một người đã vô tình bước vào cuộc trả thù kéo dài suốt mười hai năm.</p><h2>Người đó chính là ${chiefPronoun()}.</h2>`,'result','Mở hồ sơ →'),
 result:()=>`<div class="card center">${tag('Hồ sơ 2412 · '+s.votes.length+'/'+n()+' thủ phạm bị phát hiện')}<h1>${all()?'Thanh tra chiến thắng':'Kẻ giết người chiến thắng'}</h1>
 <p>Thưa Thanh tra, trong số những người tham gia cuộc thẩm vấn đêm nay, ${chiefPronoun()} là người vô tội duy nhất.</p>
 <div class="person" style="justify-content:center">${person(s.chief)}<span class="stamp good">VÔ TỘI</span></div><hr>
 <div class="seats">${pax().map((i,j)=>`<div class="card">${person(i)}<p class="stamp" style="--delay:${j*.12}s">ĐỒNG PHẠM</p><br>${s.votes.includes(i)?'Bị phát hiện':'Trốn thoát'}</div>`).join('')}</div>
 ${next('ending','Tiếp tục →')}</div>`,
 ending:()=>frame('Quyết định cuối cùng','00:00 · 25/12/1934',`Tiếng chuông Giáng sinh vang lên. Tàu đang tiến vào ga. Cảnh sát địa phương đã có mặt. Trước mặt Thanh tra là một tờ biên bản còn bỏ trống.
 <p>Mười hai năm trước, những người này từng đặt niềm tin vào pháp luật. Và pháp luật đã khiến họ thất vọng.</p>
 <h3>Thưa Thanh tra, ${chiefPronoun()} sẽ lựa chọn điều gì?</h3>
 <small>Đoạn kết không thay đổi kết quả ván chơi.</small>
 ${next('justice','A · Ghi lại sự thật và giao họ cho cảnh sát')}${next('secret','B · Báo cáo rằng kẻ lạ mặt đã bỏ trốn')}`,false),
 justice:()=>end('Công lý','Đã khép lại','Thanh tra đặt bút ký vào biên bản. Những hành khách lần lượt bị áp giải xuống tàu. Không ai phản kháng.<p>Mười hai năm trước, họ từng đứng trước một phiên tòa với tư cách những người đi tìm công lý. Lần này, họ sẽ trở lại đó với tư cách bị cáo.</p>Ngoài sân ga, những hồi chuông Giáng sinh vẫn tiếp tục ngân vang.'),
 secret:()=>end('Sự im lặng','Chưa xác định được hung thủ','Thanh tra lặng lẽ gấp lá đơn năm 1922 lại và đặt vào túi áo. Trong báo cáo, '+chiefPronoun()+' viết rằng hung thủ đã bỏ trốn trước khi đoàn tàu đến ga.<p>Những hành khách hòa vào dòng người trong buổi sáng Giáng sinh. Không một ai ngoảnh lại.</p>Kể từ hôm ấy, bí mật của chuyến tàu Dạ Hành có thêm một người gìn giữ.')
});
function end(title,status,words){
 const credit=`<aside class="book-credit">
   <img src="assets/agatha-christie.webp" alt="Bìa tiểu thuyết Án mạng trên chuyến tàu tốc hành phương Đông">
   <p>Kịch bản game dựa trên tiểu thuyết <cite>Án mạng trên chuyến tàu tốc hành phương Đông</cite> của Nữ hoàng trinh thám <strong>Agatha Christie</strong>.</p>
 </aside>`;
 return frame(title,'25/12/1934',words+'<hr>'+tag(status)+credit+next('setup','Về phòng chờ'));
}
function render(){
 $('viewer').close();
 $('back').disabled=!trail.length;
 document.body.dataset.page=s.page;
 try{sessionStorage.setItem(stackKey,JSON.stringify(trail))}catch{}
 save();app.innerHTML=pages[s.page]();
 const records=app.querySelector('.records');if(records)records.scrollTop=records.scrollHeight;
 const beats=app.querySelector('.beats');
 if(beats)beats.addEventListener('animationstart',e=>{
 if(e.animationName==='uncover')cue('crime');
 });
 $('controls').hidden=s.page==='setup';
 if(s.page==='tickets')drawQR();
}
if(location.hash.startsWith('#ticket=')){phone();return}
$('back').onclick=rewind;
$('rulesBtn').onclick=()=>{
 const viewer=$('viewer');
 viewer.querySelector('section').innerHTML=`<article class="document paper">
 <h2>Luật chơi</h2>
 <h3>1. Nhận vé</h3><p>Quét mã QR, nhập số thứ tự và xác nhận tên. Đọc kỹ thông tin riêng. Giữ kín mật hiệu và nội dung nhận được.</p>
 <h3>2. Thẩm vấn A/B</h3><p>Thanh tra mở đầu, chọn một hành khách và đưa ra hai phương án. Người trả lời chọn A hoặc B, sau đó hỏi một người chưa trả lời. Người cuối cùng hỏi lại Thanh tra. Mỗi người hỏi và trả lời một lần.</p>
 <p>Đồng hồ chạy khi chọn người trả lời. Không đọc thẳng mật hiệu. Hành khách cần chứng minh mình là khách mời hợp lệ và cùng Thanh tra tìm gián điệp.</p>
 <h3>3. Thảo luận</h3><p>Xem lại vật chứng và biên bản, đối chiếu lời khai, đưa ra nghi vấn hoặc tự biện minh để tìm ra hung thủ trước khi hết giờ.</p>
 <h3>4. Phán quyết</h3><p>Cả nhóm thống nhất danh sách nghi phạm, nhưng Thanh tra là người giữ quyết định cuối cùng. Phe sát hại sẽ giành chiến thắng nếu để bất kỳ đồng phạm nào lọt lưới.</p>
 </article>`;
 viewer.showModal();viewer.scrollTop=0;
};
$('viewer').onclick=e=>{if(e.target===$('viewer'))$('viewer').close()};
$('sound').onclick=()=>{
 if(!window.AudioContext)return alert('Trình duyệt không hỗ trợ âm thanh.');
 audio??=new AudioContext();audio.resume();audible=!audible;
 $('sound').textContent=audible?'Tắt tiếng':'Bật tiếng';cue('invite');
};
$('restart').onclick=()=>{if(s.page!=='setup'&&confirm('Kết thúc ván hiện tại và nhập file mới?')){trail=[];s={page:'setup'};render()}};
app.oninput=e=>{

 if(/^opt[01]$/.test(e.target.id)){s.draft[+e.target.id.at(-1)]=e.target.value;save()}
};
app.onchange=e=>{
 if(e.target.id==='xlsx'){importSheet(e.target.files[0]);e.target.value='';return}
 if(e.target.id==='target'){
 s.to=e.target.value===''?null:+e.target.value;
 if(s.to!=null)start(s.secs);else s.until=0;
 render();
 }
};
app.onclick=async e=>{
 const button=e.target.closest('[data-do]');if(!button)return;
 const [a,v]=button.dataset.do.split(':'),i=+v;
 switch(a){
 case 'file':return openFile(i);
 case 'skip':return document.querySelector('.discovery').classList.add('skipped');
 case 'go':if(v==='setup'){trail=[];s.word=''}else remember();return go(v);
 case 'copy':try{await navigator.clipboard.writeText(link());button.textContent='Đã sao chép'}catch{prompt('Liên kết nhận vé',link())}return;
 case 'pick':return answer(i);
 case 'vote':s.votes=s.votes.includes(i)?s.votes.filter(x=>x!==i):s.votes.concat(i);break;
 case 'lock':if(confirm('Thanh tra đã trình bày suy luận? Khép lại cuộc điều tra và công bố sự thật?')){remember();go('theory')};return;
 case 'pause':if(s.until){s.left=remaining();s.until=0}else start(s.left);break;
 case 'reset':start(s.page==='debate'?s.mins*60:s.secs);break;
 }
 render();
};
render();tick();setInterval(tick,250);
})();
