// Entries are recorded only when the moderator confirms an answer.
function speaker(id) {
  return id === "group" ? "Cả nhóm" : escapeHTML(s.names[id]);
}
function history(items,label) {
  if (!items.length) return "";
  return `<section class="log"><h3>${label} · ${items.length} lượt</h3>
    ${items.map((h,i)=>`<article id="${h.a===undefined?"probe":"turn"}-${i+1}">
      <b>#${i+1}　${speaker(h.asker)} → ${speaker(h.target)}</b>
      <p>${escapeHTML(h.question || "Chọn A hay B?")}</p>
      ${h.a===undefined ? "" : `<div>A · ${escapeHTML(h.a)}</div><div>B · ${escapeHTML(h.b)}</div>`}
      <strong>${speaker(h.target)}${h.a===undefined ? " trả lời · " : " chọn "}${h.a===undefined ? "" : h.answer+" · "}${escapeHTML(h.a===undefined?h.answer:h.answer==="A"?h.a:h.b)}</strong>
    </article>`).reverse().join("")}</section>`;
}
function journal() {
  return `<section class="panel journal" id="journal"><h2>Lịch sử hỏi đáp</h2>
    ${history(s.probeHistory,"Chất vấn")}${history(s.roundHistory,"Vòng A/B") ||
      '<p class="muted">Sau mỗi lượt, câu hỏi và câu trả lời sẽ xuất hiện ở đây.</p>'}
    <a href="#live">↑ Về lượt hiện tại</a></section>`;
}
function picker(id,value,ids,prompt,locked=false) {
  return `<select id="${id}" aria-label="${prompt}" ${locked?"disabled":""}>
    <option disabled value="" ${value===null?"selected":""}>${prompt}</option>
    ${ids.map(i=>`<option value="${i}" ${value===i?"selected":""}>${speaker(i)}</option>`).join("")}</select>`;
}
function roster() {
  const mark=i=>i<0?'<span aria-label="Chưa">—</span>':`<a href="#turn-${i+1}" aria-label="Xem lượt ${i+1}"><b>✓ #${i+1}</b></a>`;
  return `<aside class="panel roster" id="progress"><h2>Tiến độ từng người</h2>
    <p class="muted">Bấm vào số lượt để xem lại hỏi đáp.</p><div class="scroll">
    <table><thead><tr><th>Người chơi</th><th>Đã hỏi</th><th>Đã trả lời</th></tr></thead>
    <tbody>${s.names.map((n,i)=>`<tr><th scope="row"><div>${portrait(i)}${speaker(i)}</div></th>
      <td>${!s.answer&&i===s.visited[s.turn]?"Đang hỏi":mark(s.roundHistory.findIndex(h=>h.asker===i))}</td>
      <td>${!s.answer&&i===s.target?"Đang trả lời":mark(s.roundHistory.findIndex(h=>h.target===i))}</td></tr>`).join("")}</tbody></table></div><a class="back" href="#live">↑ Về lượt hiện tại</a></aside>`;
}
function desk(title,content) {
  const previous=s.roundHistory.at(-1);
  return stepbar()+`<div class="casehead"><h1 class="title">${title}</h1><nav><a href="#progress">Tiến độ</a><a href="#journal">Lịch sử (${s.roundHistory.length}) ↓</a></nav></div>
    <div class="desk"><section class="panel live" id="live">${content}
      ${previous&&!s.answer?`<div class="last"><small>LƯỢT TRƯỚC · ${speaker(previous.asker)} → ${speaker(previous.target)}</small>
        <p>${escapeHTML(previous.question||"Chọn A hay B?")} · ${previous.answer} — ${escapeHTML(previous.answer==="A"?previous.a:previous.b)}</p></div>`:""}</section>${roster()}${journal()}</div>`;
}
function round() {
  const asker=s.visited[s.turn],last=s.turn===s.count-1;
  return desk('<span class="lettering phase3"><span>Vòng hỏi A/B</span></span>',`
    <div class="turn"><b>LƯỢT ${s.turn+1} / ${s.count}</b>${s.answer?"✓ Đã ghi nhận":timer()}</div>
    <div class="duo"><div><small>NGƯỜI HỎI</small><strong>${portrait(asker)}${speaker(asker)}</strong></div>
    <b>→</b><div><small>NGƯỜI TRẢ LỜI</small>${s.answer||last?
      `<strong>${portrait(s.target)}${speaker(s.target)}</strong>`:picker("respondent",s.target,options(),"Chọn người trả lời")}</div></div>
    ${s.answer?`<p>${escapeHTML(s.question||"Chọn A hay B?")}</p>
      <p class="picked">${speaker(s.target)} chọn ${s.answer} · ${escapeHTML(s.answer==="A"?s.a:s.b)}</p>
      ${btn(last?"Sang chất vấn →":"Lượt tiếp theo →","nextTurn","mint full")}`:
    `<label class="field">Câu hỏi (nếu có)<input id="roundQ" placeholder="Ví dụ: Bạn thích đi đâu hơn?" value="${escapeHTML(s.question)}"></label>
    <div class="cols">${field("optionA","Phương án A",s.a)}${field("optionB","Phương án B",s.b)}</div>
    <p class="prompt">${s.target===null?"Chọn người trả lời để ghi nhận đáp án.":"Ghi nhận câu trả lời của "+speaker(s.target)}</p>
    <div class="cols">${btn("Chọn A","answerA","choice-a",s.target===null)}${btn("Chọn B","answerB","choice-b",s.target===null)}</div>`}
  `);
}
function probe() {
  const group=s.probeAsker==="group",ids=s.names.map((_,i)=>i);
  return desk('<span class="lettering phase4"><span>Một lượt chất vấn</span></span>',`
    <p class="tag">MỘT LƯỢT DUY NHẤT · TRẢ LỜI TỰ DO</p>
    <div class="cols modes">${btn("Một người hỏi","solo",group?"outline":"mint")}${btn("Cả nhóm hỏi","group",group?"mint":"outline")}</div>
    <div class="cols"><label>Người hỏi${group?"<strong>Cả nhóm</strong>":picker("asker",s.probeAsker,ids,"Chọn người hỏi")}</label>
    <label>Người trả lời${picker("recipient",s.probeTarget,ids.filter(i=>i!==s.probeAsker),"Chọn người trả lời",s.probeAsker===null)}</label></div>
    <label class="field">Câu hỏi chất vấn<textarea id="probeQ">${escapeHTML(s.probeQuestion)}</textarea></label>
    <label class="field">Câu trả lời<textarea id="probeA">${escapeHTML(s.probeAnswer)}</textarea></label>
    ${btn("Ghi nhận và thảo luận →","finishProbe","primary full",s.probeAsker===null||s.probeTarget===null)}
  `);
}
document.addEventListener("change",e=>{
  const i=Number(e.target.value);
  if(s.phase==="round"&&e.target.id==="respondent")handle("selectTarget",i);
  if(s.phase!=="probe"||!Number.isInteger(i)||i<0||i>=s.count)return;
  if(e.target.id==="asker")change({probeAsker:i,probeTarget:i===s.probeTarget?null:s.probeTarget});
  if(e.target.id==="recipient"&&i!==s.probeAsker)change({probeTarget:i});
});
