function speaker(id){
  return id===null?"Chờ chọn":id==="group"?"Cả nhóm":escapeHTML(s.names[id]);
}
function picker(id,value,ids,prompt,locked=false){
  return `<select id="${id}" aria-label="${prompt}" ${locked?"disabled":""}>
    <option disabled value="" ${value===null?"selected":""}>${prompt}</option>
    ${ids.map(i=>`<option value="${i}" ${value===i?"selected":""}>${speaker(i)}</option>`).join("")}</select>`;
}

// One row per asker. The extra interrogation can repeat an earlier speaker.
function ledgerRow(h,index,live=false,probe=false){
  const answered=!!h.answer;
  const option=(letter,text)=>`<div class="opt ${h.answer===letter?"chosen":""}"><b>${letter}</b> ${escapeHTML(text)||"…"}</div>`;
  const question=h.a===undefined?escapeHTML(h.question):option("A",h.a)+option("B",h.b);
  return `<tr class="${live?"now":""}">
    <th scope="row"><small>${probe?"CHẤT VẤN":"#"+(index+1)}${live?" • Đang hỏi":""}</small>${speaker(h.asker)}</th>
    <td ${live?'id="draft"':""}>${question}</td>
    <td>${h.target===null?"—":speaker(h.target)}</td>
    <td>${answered?(h.a===undefined?escapeHTML(h.answer):`<strong class="answer ${h.answer}">${h.answer}</strong> ${escapeHTML(h.answer==="A"?h.a:h.b)}`):h.target===null?"—":"Đang trả lời"}</td>
  </tr>`;
}
function choices(){
  return ["A","B"].map(k=>`<div class="opt"><b>${k}</b> ${escapeHTML(s[k.toLowerCase()])||"…"}</div>`).join("");
}
function ledger(){
  const probe=s.phase==="probe",live=probe||s.phase==="round"&&!s.answer;
  const rows=s.roundHistory.map((h,i)=>ledgerRow(h,i));
  s.probeHistory.forEach(h=>rows.push(ledgerRow(h,0,false,true)));
  if(live)rows.push(ledgerRow({
    asker:probe?s.probeAsker:s.visited[s.turn],target:probe?s.probeTarget:s.target,a:s.a,b:s.b
  },s.turn,true,probe));
  const waiting=s.names.map((_,i)=>i).filter(i=>!s.visited.includes(i));
  return `<aside class="panel roster" id="progress">
    <h2><span class="lettering ledger-title"><span>Diễn biến ván chơi</span></span> <small>${s.roundHistory.length} / ${s.count}</small></h2>
    <div class="scroll"><table>
      <thead><tr><th>Người chơi</th><th>Câu hỏi</th><th>Người trả lời</th><th>Trả lời</th></tr></thead>
      <tbody>${rows.join("")}</tbody></table></div>
    ${waiting.length?`<div class="waiting">Chưa đến lượt hỏi · ${waiting.map(speaker).join(", ")}</div>`:""}
    ${live||s.phase==="round"?'<a href="#live">↑ Về lượt hiện tại</a>':""}
  </aside>`;
}
function board(probe){
  const group=s.probeAsker==="group",ids=s.names.map((_,i)=>i);
  const last=s.turn===s.count-1,target=probe?s.probeTarget:s.target;
  const title=probe?"Một lượt chất vấn":"Vòng hỏi A/B";
  const pair=probe?`
    <div class="cols modes">${btn("Một người hỏi","solo",group?"outline":"mint")}${btn("Cả nhóm hỏi","group",group?"mint":"outline")}</div>
    <div class="cols pairpick"><label>Người hỏi${group?"<strong>Cả nhóm</strong>":picker("asker",s.probeAsker,ids,"Chọn người hỏi")}</label>
    <label>Người trả lời${picker("recipient",target,ids.filter(i=>i!==s.probeAsker),"Chọn người trả lời",s.probeAsker===null)}</label></div>`:
    `<div class="duo"><div><small>NGƯỜI HỎI</small><strong>${portrait(s.visited[s.turn])}${speaker(s.visited[s.turn])}</strong></div>
    <b>→</b><div><small>NGƯỜI TRẢ LỜI</small>${s.answer||last?
      `<strong>${portrait(target)}${speaker(target)}</strong>`:picker("respondent",target,options(),"Chọn người trả lời")}</div></div>`;
  return stepbar()+`<div class="casehead"><h1 class="title"><span class="lettering phase${probe?4:3}"><span>${title}</span></span></h1>
    <a href="#progress">Xem bảng ↓</a></div>
    <div class="desk"><section class="panel live" id="live">
    <div class="turn"><b>${probe?"CHẤT VẤN":"LƯỢT "+(s.turn+1)+" / "+s.count}</b>${s.answer?"✓ Đã ghi nhận":timer()}</div>
    ${pair}
    ${s.answer?`<p class="picked">${speaker(target)} chọn ${s.answer} · ${escapeHTML(s.answer==="A"?s.a:s.b)}</p>
      ${btn(last?"Sang chất vấn →":"Lượt tiếp theo →","nextTurn","mint full")}`:
    `<div class="cols">${field("optionA","Phương án A",s.a)}${field("optionB","Phương án B",s.b)}</div>
    <div class="cols">${btn("Chọn A","answerA","choice-a",target===null)}${btn("Chọn B","answerB","choice-b",target===null)}</div>`}
  </section>${ledger()}</div>`;
}
function round(){return board(false)}
function probe(){return board(true)}

function countdown(active,seconds=s.questionSeconds){
  return {seconds,running:active,deadline:active?Date.now()+seconds*1000:null};
}
function recordChoice(answer){
  const probe=s.phase==="probe",target=probe?s.probeTarget:s.target;
  const asker=probe?s.probeAsker:s.visited[s.turn];
  if(s.answer||target===null||asker===null||asker===target)return;
  const a=s.a.trim(),b=s.b.trim();
  if(!a||!b)return warning("Nhập đủ nội dung A và B");
  const entry={asker,target,a,b,answer};
  const stop={running:false,deadline:null};
  if(probe)change({phase:"discussion",probeHistory:[entry],...countdown(true,s.discussionMinutes*60)});
  else change({...stop,a,b,answer,roundHistory:[...s.roundHistory,entry]});
}
document.addEventListener("change",e=>{
  const i=Number(e.target.value);
  if(!Number.isInteger(i)||i<0||i>=s.count)return;
  if(s.phase==="round"&&e.target.id==="respondent"&&!s.answer&&options().includes(i))
    change({target:i,...countdown(true)});
  if(s.phase!=="probe")return;
  if(e.target.id==="asker")change({probeAsker:i,probeTarget:null,...countdown(false)});
  if(e.target.id==="recipient"&&s.probeAsker!==null&&i!==s.probeAsker)
    change({probeTarget:i,...countdown(true)});
});
