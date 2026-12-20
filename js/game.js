
"use strict";
// Six silhouettes × five palettes. Identity follows the seat, never the secret role.
function portrait(i){
  const ink="#101719", tone=["#e5b985","#bb8261","#e5c9a6","#a76148","#d89d79"][i%5];
  const coat=["#456366","#843e35","#675b43","#445263","#61515a"][i%5];
  const hair=[
    "M3 24L14 16 18 5 32 8 44 5 50 18 62 24 36 21Z",
    "M10 54Q1 2 31 4Q58 1 54 53L45 42 44 21 26 13 19 29 18 46Z",
    "M12 27L8 13 17 15 15 6 26 10 40 3 53 13 48 30 42 18 20 21 16 31Z",
    "M12 29Q5 9 24 10A10 10 0 1 1 41 10Q56 14 49 32L43 22 30 16 18 26Z",
    "M11 26Q9 4 33 5Q54 6 52 26L45 23 17 23ZM8 26L18 19 54 21 57 26Z",
    "M5 48Q-1 33 12 24Q5 4 29 6Q53 0 54 25Q65 41 56 50L44 43 45 19 33 26 35 18 17 28 18 46Z"
  ][i%6];
  return `<svg class="portrait" aria-hidden="true" viewBox="0 0 64 64" fill="${ink}">
    <rect width="64" height="64" fill="${coat}"/><circle cx="32" cy="31" r="26" fill="#ebdcb2" opacity=".5"/>
    <path d="M0 64L6 54 24 46V36H40V46L58 54 64 64"/>
    <path fill="${tone}" d="M15 21Q28 -3 49 20L46 37 36 47H28L18 38Z"/>
    <path opacity=".33" d="M32 16L49 19 46 37 36 47H30L37 36 31 35Z"/>
    <path d="${hair}"/><path stroke="${ink}" stroke-width="2.5" d="M20 29L28 30M36 30L44 28M28 40H36"/>
    ${i%3===2?'<path d="M15 27H49L44 35H35L32 30 29 35H20Z"/>':i%3===1?'<g stroke="#171919" fill="none" stroke-width="2"><circle cx="24" cy="31" r="6"/><circle cx="40" cy="31" r="6"/><path d="M30 30H34"/></g>':''}
    <path fill="${coat}" d="M8 41L24 45 31 64 10 51 16 50ZM56 41L40 45 33 64 54 51 48 50Z"/>
    <path fill="#e5d6ba" d="M25 47L32 52 39 47 32 62Z"/>
  </svg>`;
}
function city(){
  const towers=Array.from({length:23},(_,i)=>{
    const x=i*35,y=75+(i*53%116);
    return `<path fill="url(#windows)" d="M${x} 270V${y}h10v-8h12v8h14V270Z"/>`;
  }).join("");
  return `<svg class="city" aria-hidden="true" viewBox="0 0 800 270" preserveAspectRatio="xMaxYMid slice">
  <defs>
    <linearGradient id="fog" x2="0" y2="1"><stop stop-color="#14282d"/><stop offset=".72" stop-color="#8a9890"/><stop offset="1" stop-color="#293f42"/></linearGradient>
    <pattern id="windows" width="32" height="29" patternUnits="userSpaceOnUse"><rect width="32" height="29" fill="#1a3034"/><path stroke="#cfac75" opacity=".65" stroke-width="3" d="M6 6v5m9 0V6m9 15v4"/></pattern>
    <pattern id="rain" width="79" height="67" patternUnits="userSpaceOnUse"><path stroke="#fffae1" opacity=".23" d="M28 2l-7 17m42 17-10 25M8 38l-4 10"/></pattern>
  </defs>
  <rect width="800" height="270" fill="url(#fog)"/>
  <circle cx="586" cy="125" r="110" fill="#d65a42"/>
  <path fill="#152529" opacity=".4" d="M290 59H690L450 72H800V78H300Z"/>
  ${towers}
  <path fill="#0b1215" d="M0 254L391 209 446 235 800 186V270H0Z"/>
  <g fill="#090f12">
    <path d="M419 270L448 217 532 185 516 141 548 150 539 98 630 104 617 143 637 165 610 162 604 187 578 190 588 205 680 218 735 270Z"/>
    <path d="M468 108L537 85 551 32 587 43 618 39 642 95 708 128Z"/>
    <path fill="#364447" d="M536 82L638 90 642 96ZM516 141L549 152 589 222 544 168 534 169ZM455 220L534 192 513 208ZM538 213L601 252 576 250 594 270Z"/>
    <path fill="#deaa76" d="M631 108L617 143 637 165 610 162 607 173 592 169 608 153 600 148 616 144 598 125 615 127ZM550 33L537 84 542 80Z"/>
    <path fill="#a73c30" d="M588 205L620 189 661 210 614 210 606 249Z"/>
  </g>
  <rect class="rain" width="900" height="404" y="-134" fill="url(#rain)"/>
  </svg>`;
}

const KEY="spy-party-session-v3",MAX=30,GUIDE_VIDEO_URL="";
const phases=["setup","roles","rules","round","probe","discussion","vote","result"];
const labels={setup:"PHÒNG CHỜ",rules:"LUẬT CHƠI",roles:"PHÂN VAI",round:"HỎI A/B",probe:"CHẤT VẤN",discussion:"THẢO LUẬN",vote:"BÌNH CHỌN",result:"KẾT QUẢ"};
function initial(){return {phase:"setup",count:10,spyCount:2,questionSeconds:60,discussionMinutes:5,names:Array.from({length:10},(_,i)=>"Người chơi "+(i+1)),keyword:"",roles:[],distributing:false,roleIndex:0,showRole:false,starter:null,visited:[],turn:0,target:null,question:"",a:"",b:"",answer:"",roundHistory:[],probeAsker:null,probeTarget:null,probeQuestion:"",probeAnswer:"",probeHistory:[],votes:[],seconds:0,running:false,deadline:null};}
let s=initial();try{const old=JSON.parse(sessionStorage.getItem(KEY));if(old&&phases.includes(old.phase)&&Array.isArray(old.names)&&old.names.length<=MAX&&Array.isArray(old.roles))s=Object.assign(initial(),old,{showRole:false,running:false,deadline:null});}catch(e){}
function save(){try{sessionStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function change(o){
  const advance=(o.phase&&o.phase!==s.phase)||o.turn!==undefined;
  Object.assign(s,o);save();render();
  if(advance)window.scrollTo(0,0);
}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function node(id){return document.getElementById(id)}
function warning(msg){alert(msg)}
function btn(label,act,cl,disabled){return '<button type="button" class="btn '+(cl||"primary")+'" data-act="'+act+'" '+(disabled?"disabled":"")+'>'+label+'</button>'}
function field(id,label,value,type,min,max){return '<label class="field">'+label+'<input id="'+id+'" type="'+(type||"text")+'" value="'+escapeHTML(value)+'" '+(min!==undefined?'min="'+min+'" max="'+max+'"':"")+'></label>'}
function stepbar(){return '<div class="steps">'+phases.slice(1).map((p,i)=>'<span class="step '+((s.distributing?"rules":s.phase)===p?"active":phases.indexOf(s.distributing?"rules":s.phase)>i+1?"done":"")+'">'+(i+1)+'. '+labels[p]+'</span>').join("")+'</div>'}
function heading(title,description){return stepbar()+'<h1 class="title">'+title+'</h1><p class="subtitle">'+description+'</p>'}
function persons(selectable,selected,act,states){selectable=selectable||[];selected=selected||[];states=states||{};return '<div class="grid">'+s.names.map((n,i)=>'<button type="button" class="person '+(selected.includes(i)?"selected ":"")+(states[i]||"")+(selectable.includes(i)?" selectable":"")+'" data-act="'+(act||"noop")+'" data-i="'+i+'" '+(!selectable.includes(i)?"disabled":"")+'>'+portrait(i)+'<strong>'+escapeHTML(n)+'</strong></button>').join("")+'</div>'}
function nameFields(){
  return s.names.map((name,i)=>`<label>${portrait(i)}<input data-name="${i}" aria-label="Người chơi ${i+1}" placeholder="Người chơi ${i+1}" value="${escapeHTML(name)}"></label>`).join("");
}
function setup(){return '<div class="intro">'+city()+'<b>HỒ SƠ MẬT / 01</b><h1><span class="lettering lead"><span>AI LÀ</span></span> <span class="lettering accent"><span>GIÁN ĐIỆP?</span></span></h1><p>Một từ khóa bí mật. Những câu hỏi A hoặc B. Và những người đang cố che giấu thân phận.</p></div><div class="layout"><section class="panel"><h2><span class="lettering section0"><span>01 · Thiết lập ván chơi</span></span></h2><div class="cols three">'+field("count","Số người chơi",s.count,"number",3,MAX)+field("spies","Số gián điệp",s.spyCount,"number",1,MAX-1)+field("seconds","Giây / câu hỏi",s.questionSeconds,"number",10,900)+'</div><div class="cols">'+field("minutes","Thảo luận (phút)",s.discussionMinutes,"number",1,120)+field("keyword","Từ khóa bí mật",s.keyword)+'</div><div class="hint">Chỉ quản trò nhập từ khóa và chọn gián điệp. Không cho người chơi xem màn hình này.</div><h2><span class="lettering section1"><span>02 · Danh sách người chơi</span></span> (<span id="nameCount">'+s.count+'</span>)</h2><div class="names" id="names">'+nameFields()+'</div><div class="row" style="margin-top:18px">'+btn("Tiếp tục · Chọn gián điệp →","submit","primary full")+'</div></section><aside class="panel"><h2><span class="lettering section2"><span>Luật chơi nhanh</span></span></h2><div class="side"><strong>01 · Chia phe bí mật</strong><p>Người thường biết từ khóa, gián điệp không biết.</p></div><div class="side"><strong>02 · Vòng hỏi A/B</strong><p>Người mở đầu được chọn ngẫu nhiên, hỏi nối tiếp cho đến khi quay về người đầu tiên.</p></div><div class="side"><strong>03 · Một lượt chất vấn</strong><p>Chọn một người hỏi hoặc để cả nhóm cùng hỏi. Chọn một người trả lời tự do.</p></div><div class="side"><strong>04 · Bình chọn</strong><p>Thảo luận và chọn ra số người nghi ngờ bằng số gián điệp.</p></div><p class="muted" style="font-size:12px">Trò chơi không cần máy chủ. Dữ liệu chỉ lưu trong tab hiện tại.</p></aside></div>'}
function readSetup(){const count=Number(node("count").value),spyCount=Number(node("spies").value),questionSeconds=Number(node("seconds").value),discussionMinutes=Number(node("minutes").value),keyword=node("keyword").value.trim();if(!Number.isInteger(count)||count<3||count>MAX)return warning("Số người chơi cần từ 3 đến "+MAX),false;if(!Number.isInteger(spyCount)||spyCount<1||spyCount>=count)return warning("Số gián điệp phải từ 1 đến số người chơi trừ 1"),false;if(!Number.isInteger(questionSeconds)||questionSeconds<10||questionSeconds>900)return warning("Thời gian hỏi 10–900 giây"),false;if(!Number.isInteger(discussionMinutes)||discussionMinutes<1||discussionMinutes>120)return warning("Thời gian thảo luận 1–120 phút"),false;if(!keyword)return warning("Hãy nhập từ khóa"),false;const names=Array.from(document.querySelectorAll("[data-name]")).map((e,i)=>e.value.trim()||"Người chơi "+(i+1));if(names.length!==count||new Set(names.map(x=>x.toLowerCase())).size!==count)return warning("Tên người chơi không được trùng nhau"),false;Object.assign(s,{count,spyCount,questionSeconds,discussionMinutes,keyword,names});return true}
function rules(){const rules=[["Hai phe bí mật","Trong "+s.count+" người có "+s.spyCount+" gián điệp và "+(s.count-s.spyCount)+" người biết từ khóa. Quản trò gửi từ khóa qua tin nhắn riêng cho người thường; gián điệp không được biết."],["Vòng hỏi A hoặc B","Hệ thống chọn ngẫu nhiên người mở đầu. Người đang hỏi chọn một người chưa tham gia để trả lời A/B; người trả lời trở thành người hỏi tiếp. Người cuối cùng hỏi lại người đầu tiên. Mỗi lượt có "+s.questionSeconds+" giây."],["Một lượt chất vấn","Nhóm chọn một người hỏi hoặc cùng đặt câu hỏi, rồi chọn một người khác trả lời. Nếu cả nhóm hỏi, bất kỳ ai cũng có thể trả lời. Câu hỏi, câu trả lời có thể tự do, không cần A/B."],["Thảo luận và tìm gián điệp","Thảo luận trong "+s.discussionMinutes+" phút và chỉ định đúng "+s.spyCount+" người bị nghi ngờ. Chỉ thắng nếu tìm đủ mọi gián điệp."]];return heading('<span class="lettering phase0"><span>Luật chơi</span></span>',"Quản trò đọc luật cho mọi người trước khi bắt đầu.")+'<section class="panel center">'+rules.map((r,i)=>'<div class="rule"><span class="num">'+(i+1)+'</span><div><strong>'+r[0]+'</strong><p>'+r[1]+'</p></div></div>').join("")+'<div class="row" style="margin-top:17px">'+'<details class="video-guide"><summary>▶ Video hướng dẫn chơi</summary>'+(GUIDE_VIDEO_URL?'<video controls preload="metadata" style="width:100%;max-height:320px" src="'+escapeHTML(GUIDE_VIDEO_URL)+'"></video>':'<div class="video-placeholder">Video hướng dẫn sẽ được cập nhật sau.</div>')+'</details>'+btn("← Chọn lại gián điệp","editRoles","outline")+btn("Đã gửi từ khóa riêng · Bắt đầu →","startDistribution")+'</div></section>'}
function roles(){return heading('<span class="lettering phase1"><span>Phân vai bí mật</span></span>',"Quản trò chọn chính xác "+s.spyCount+" gián điệp trong danh sách bên dưới.")+'<section class="panel"><p class="tag">ĐÃ CHỌN '+s.roles.length+" / "+s.spyCount+"</p>"+persons(s.names.map((_,i)=>i),s.roles,"toggleSpy")+'<div class="row" style="margin-top:18px">'+btn("← Thiết lập","backSetup","outline")+btn("Xác nhận · Xem luật chơi →","confirmRoles","primary",s.roles.length!==s.spyCount)+'</div></section>'}
function distribution(){let spy=s.roles.includes(s.roleIndex);return heading('<span class="lettering phase2"><span>Gửi thông tin bí mật</span></span>',"Chỉ cho người có tên bên dưới nhìn màn hình, sau đó ẩn trước khi đưa cho người tiếp theo.")+'<section class="panel center" style="text-align:center"><p class="tag">NGƯỜI '+(s.roleIndex+1)+' / '+s.count+'</p><h2 class="title">'+escapeHTML(s.names[s.roleIndex])+'</h2>'+(s.showRole?'<div class="secret"><p class="muted">'+(spy?"VAI TRÒ":"TỪ KHÓA")+'</p><strong>'+(spy?"BẠN LÀ GIÁN ĐIỆP":escapeHTML(s.keyword))+'</strong><p class="muted">'+(spy?"Bạn không biết từ khóa. Hãy hòa nhập và tìm cách tránh bị phát hiện.":"Bạn biết từ khóa. Đừng nói thẳng đáp án.")+'</p></div>':'<div class="hint" style="text-align:center">Đảm bảo người khác không nhìn thấy thông tin của bạn.</div>')+'<div class="row" style="justify-content:center">'+(s.showRole?btn(s.roleIndex===s.count-1?"Đã gửi · Bắt đầu →":"Đã gửi · Người tiếp theo →","nextRole","mint"):btn("Hiện vai trò / từ khóa","showRole"))+'</div></section>'}
function random(n){const a=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n}
function options(){return s.turn===s.count-1?[s.starter]:s.names.map((_,i)=>i).filter(i=>!s.visited.includes(i))}
function timefmt(n){n=Math.max(0,Math.ceil(n));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function timer(){return '<div class="clock" id="clock"><strong id="time">'+timefmt(s.seconds)+'</strong><p class="muted" id="timerState">'+(s.running?"Đang chạy":"Đang tạm dừng")+'</p><div class="row" style="justify-content:center">'+btn(s.running?"Tạm dừng":"Bắt đầu / Tiếp tục","toggleClock","outline")+btn("Đặt lại giờ","resetClock","outline")+'</div></div>'}
function discussion(){return heading('<span class="lettering phase5"><span>Thảo luận</span></span>',"Mọi người có "+s.discussionMinutes+" phút để tìm ra "+s.spyCount+" gián điệp.")+'<section class="panel center"><p class="tag" style="text-align:center">ĐỒNG HỒ THẢO LUẬN</p>'+timer()+'<div class="hint">Dựa trên lịch sử hỏi đáp và lượt chất vấn để tranh luận. Quản trò không công bố từ khóa.</div><div class="row">'+btn("Xem / ẩn lịch sử","history","outline")+btn("Kết thúc · Bình chọn →","goVote")+'</div><div id="hist" class="hidden">'+history(s.roundHistory,"VÒNG A/B")+history(s.probeHistory,"CHẤT VẤN")+'</div></section>'}
function vote(){return heading('<span class="lettering phase6"><span>Ai là gián điệp?</span></span>',"Chọn đúng "+s.spyCount+" người mà nhóm nghi ngờ.")+'<section class="panel"><p class="tag">ĐÃ CHỌN '+s.votes.length+" / "+s.spyCount+"</p>"+persons(s.names.map((_,i)=>i),s.votes,"toggleVote")+'<p class="hint">Nghi phạm: '+(s.votes.length?s.votes.map(i=>escapeHTML(s.names[i])).join(", "):"Chưa chọn")+'</p><div class="row">'+btn("← Thảo luận","backDiscussion","outline")+btn("Khóa bình chọn · Công bố →","goResult","primary",s.votes.length!==s.spyCount)+'</div></section>'+history(s.roundHistory,"VÒNG A/B")+history(s.probeHistory,"CHẤT VẤN")}
function result(){const found=s.votes.length===s.spyCount&&s.votes.every(i=>s.roles.includes(i));const states={};s.names.forEach((_,i)=>states[i]=s.roles.includes(i)?"spy":"good");return heading('<span class="lettering phase7"><span>Khép lại hồ sơ</span></span>',"Tất cả bí mật được tiết lộ.")+'<div class="results"><p class="tag">KẾT QUẢ CUỐI CÙNG</p><h2 class="'+(found?"success":"danger")+'">'+(found?"PHE BIẾT TỪ KHÓA CHIẾN THẮNG":"PHE GIÁN ĐIỆP CHIẾN THẮNG")+'</h2><p class="muted">'+(found?"Đã tìm đúng tất cả gián điệp.":"Ít nhất một gián điệp không bị phát hiện.")+'</p><p class="muted">TỪ KHÓA</p><div class="word">'+escapeHTML(s.keyword)+'</div></div><section class="panel"><h2><span class="lettering section3"><span>Thân phận thực sự</span></span></h2>'+persons([],[],"noop",states)+'<div class="cols" style="margin-top:18px"><div><p class="tag">GIÁN ĐIỆP</p>'+s.roles.map(i=>escapeHTML(s.names[i])).join(", ")+'</div><div><p class="tag">NGƯỜI BỊ CHỌN</p>'+s.votes.map(i=>escapeHTML(s.names[i])).join(", ")+'</div></div><div class="row" style="margin-top:20px">'+btn("Xem / ẩn lịch sử","history","outline")+btn("Chơi lại cùng nhóm","rematch","mint")+btn("Tạo ván mới","restart")+'</div><div id="hist" class="hidden">'+history(s.roundHistory,"VÒNG A/B")+history(s.probeHistory,"CHẤT VẤN")+'</div></section>'}
function render(){const renderers={setup,rules,roles:()=>s.distributing?distribution():roles(),round,probe,discussion,vote,result};node("app").innerHTML=renderers[s.phase]();node("phaseBadge").textContent=s.distributing?"GỬI VAI TRÒ":labels[s.phase];showTime()}
function showTime(){if(!node("time"))return;node("time").textContent=timefmt(s.seconds);node("clock").classList.toggle("warning",s.seconds<=10);node("timerState").textContent=s.running?"Đang chạy":"Đang tạm dừng"}
function tick(){if(!s.running||!s.deadline)return;let next=Math.max(0,Math.ceil((s.deadline-Date.now())/1000));if(next!==s.seconds){s.seconds=next;save();showTime()}if(next===0){s.running=false;s.deadline=null;save();showTime();warning("Hết giờ!")}}
function clockToggle(){if(s.running){tick();s.running=false;s.deadline=null}else{if(s.seconds<=0)return warning("Hãy đặt lại đồng hồ");s.running=true;s.deadline=Date.now()+s.seconds*1000}save();render()}
function clockReset(){s.seconds=s.phase==="discussion"?s.discussionMinutes*60:s.questionSeconds;s.running=false;s.deadline=null;save();render()}
function handle(act,i){i=Number(i);switch(act){
case "submit":if(readSetup())change({phase:"roles",roles:[],distributing:false});break;
case "backSetup":change({phase:"setup"});break;
case "backRules":change({phase:"rules",distributing:false,roles:[]});break;
case "editRoles":change({phase:"roles",distributing:false});break;case "startDistribution":{const starter=random(s.count);change({phase:"round",distributing:false,showRole:false,starter,visited:[starter],turn:0,target:null,question:"",a:"",b:"",answer:"",roundHistory:[],probeHistory:[],votes:[],seconds:s.questionSeconds,running:false,deadline:null});break;}case "goRoles":change({phase:"roles",roles:[],distributing:false});break;
case "toggleSpy":if(s.roles.includes(i))s.roles=s.roles.filter(x=>x!==i);else if(s.roles.length<s.spyCount)s.roles.push(i);else return warning("Đã chọn đủ gián điệp");save();render();break;
case "confirmRoles":if(s.roles.length!==s.spyCount)return;change({phase:"rules"});break;
case "showRole":change({showRole:true});break;
case "nextRole":if(s.roleIndex<s.count-1)change({roleIndex:s.roleIndex+1,showRole:false});else{const starter=random(s.count);change({phase:"round",distributing:false,showRole:false,starter,visited:[starter],turn:0,target:null,question:"",a:"",b:"",answer:"",roundHistory:[],probeHistory:[],votes:[],seconds:s.questionSeconds,running:false,deadline:null})}break;
case "selectTarget":if(!s.answer&&options().includes(i))change({target:i});break;
case "answerA":case "answerB":{if(s.target===null||s.answer)return;const answer=act==="answerA"?"A":"B";const a=s.a.trim(),b=s.b.trim();if(!a||!b)return warning("Nhập đủ nội dung A và B");const roundHistory=s.roundHistory.concat([{asker:s.visited[s.turn],target:s.target,question:s.question.trim(),a,b,answer}]);change({a,b,answer,roundHistory,running:false,deadline:null});break;}
case "nextTurn":if(s.turn===s.count-1)change({phase:"probe",probeAsker:null,probeTarget:null,probeQuestion:"",probeAnswer:""});else change({turn:s.turn+1,visited:s.visited.concat([s.target]),target:s.turn+2===s.count?s.starter:null,question:"",a:"",b:"",answer:"",seconds:s.questionSeconds,running:false,deadline:null});break;
case "group":change({probeAsker:"group"});break;
case "solo":if(s.probeAsker==="group")change({probeAsker:null,probeTarget:null});break;
case "finishProbe":{if(s.probeAsker===null||s.probeTarget===null)return;const question=node("probeQ").value.trim(),answer=node("probeA").value.trim();if(!question||!answer)return warning("Nhập câu hỏi và câu trả lời");const probeHistory=s.probeHistory.concat([{asker:s.probeAsker,target:s.probeTarget,question,answer}]);change({phase:"discussion",probeHistory,seconds:s.discussionMinutes*60,running:false,deadline:null});break;}
case "toggleClock":clockToggle();break;case "resetClock":clockReset();break;
case "history":node("hist")?.classList.toggle("hidden");break;
case "goVote":tick();change({phase:"vote",running:false,deadline:null});break;
case "backDiscussion":change({phase:"discussion"});break;
case "toggleVote":if(s.votes.includes(i))s.votes=s.votes.filter(x=>x!==i);else if(s.votes.length<s.spyCount)s.votes.push(i);else return warning("Đã chọn đủ nghi phạm");save();render();break;
case "goResult":if(s.votes.length===s.spyCount)change({phase:"result"});break;
case "rematch":{let o=initial();Object.assign(o,{count:s.count,spyCount:s.spyCount,names:s.names.slice(),discussionMinutes:s.discussionMinutes,questionSeconds:s.questionSeconds});change(o);break;}
case "restart":change(initial());break;
}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(b&&!b.disabled)handle(b.dataset.act,b.dataset.i)});
document.addEventListener("input",e=>{if(s.phase==="setup"&&e.target.id==="count"){const count=Number(e.target.value);if(!Number.isInteger(count)||count<3||count>MAX)return;const prev=Array.from(document.querySelectorAll("[data-name]")).map(e=>e.value);s.names=Array.from({length:count},(_,i)=>prev[i]??s.names[i]??"Người chơi "+(i+1));s.count=count;s.spyCount=Math.min(s.spyCount,count-1);node("spies").value=s.spyCount;node("spies").max=count-1;node("nameCount").textContent=count;node("names").innerHTML=nameFields();save()}if(s.phase==="round"){if(e.target.id==="roundQ")s.question=e.target.value;if(e.target.id==="optionA")s.a=e.target.value;if(e.target.id==="optionB")s.b=e.target.value;save()}if(s.phase==="probe"){if(e.target.id==="probeQ")s.probeQuestion=e.target.value;if(e.target.id==="probeA")s.probeAnswer=e.target.value;save()}});
if(s.phase==="round" && s.turn===s.count-1 && s.target===null)s.target=s.starter;
if(s.phase==="probe" && s.probeHistory.length)Object.assign(s,{phase:"discussion",seconds:s.discussionMinutes*60});
setInterval(tick,250);render();
