function result(){
  const hits=s.roles.filter(i=>s.votes.includes(i)).length;
  const win=hits===s.spyCount;
  const files=[...s.roles,...s.votes.filter(i=>!s.roles.includes(i))];
  return stepbar()+`<section class="verdict ${win?"solved":"escaped"}">
    <div class="seal"><b>${hits}/${s.spyCount}</b>ĐÃ TÌM RA</div>
    <div><small>HỒ SƠ MẬT　/　KẾT QUẢ</small>
    <h1><span class="lettering ${win?"captured":"escape"}"><span>${win?"Đã bắt đủ gián điệp!":"Gián điệp thắng!"}</span></span></h1>
    <p>${win?"Phe biết từ khóa chiến thắng.":(s.spyCount-hits)+" gián điệp đã lọt qua vòng bình chọn."}</p>
    <div class="key">Từ khóa <strong>${escapeHTML(s.keyword)}</strong></div></div>
  </section>
  <section class="panel"><h2><span class="lettering suspects"><span>Hồ sơ nghi phạm</span></span></h2><div class="files">
    ${files.map(i=>{
      const spy=s.roles.includes(i),picked=s.votes.includes(i);
      return `<article class="dossier ${spy&&picked?"caught":"missed"}">
        ${portrait(i)}<div><small>${spy?"GIÁN ĐIỆP":"NGƯỜI THƯỜNG"}</small>
        <h3>${speaker(i)}</h3><b>${spy?(picked?"✓ Bắt đúng":"Đã trốn thoát"):"Bị chọn nhầm"}</b></div>
      </article>`;
    }).join("")}</div>
    <div class="row">${btn("Chơi lại cùng nhóm","rematch","mint")}${btn("Tạo ván mới","restart")}</div>
    <details><summary>Xem tất cả thân phận</summary>${persons([],[],"noop",Object.fromEntries(s.names.map((_,i)=>[i,s.roles.includes(i)?"spy":"good"])))}</details>
    <details><summary>Xem lại ván chơi</summary>${ledger()}</details>
  </section>`;
}
