function playTips(){
  return `<details class="tips">
    <summary>Mẹo chơi cho dân làng và gián điệp</summary>
    <div class="tip-grid">
      <section><h3>Dân làng</h3>
        <ul>
          <li><b>Hỏi khéo để giữ bí mật.</b> Nếu từ khóa là “biển”, hỏi “Đi chân trần hay mang giày?” sẽ kín đáo hơn “Nước mặn hay nước ngọt?”.</li>
          <li><b>Để ý cả câu hỏi.</b> Ai thường xuyên lặp lại gợi ý của người trước mà chẳng thêm manh mối nào?</li>
          <li><b>Tận dụng lượt chất vấn.</b> Hỏi về một khía cạnh khác rồi đối chiếu với câu trả lời trước khi bỏ phiếu.</li>
        </ul>
      </section>
      <section><h3>Gián điệp</h3>
        <ul>
          <li><b>Ghép manh mối.</b> Nghe cả hai phương án và đáp án của từng người để đoán dần từ khóa.</li>
          <li><b>Nếu phải hỏi đầu tiên,</b> chọn câu dễ áp dụng cho nhiều tình huống như “Một mình hay cùng bạn bè?”.</li>
          <li><b>Trà trộn tự nhiên.</b> Khi đã có phỏng đoán, hãy đặt câu hỏi mới phù hợp với những gì bạn đã trả lời.</li>
        </ul>
      </section>
    </div>
  </details>`;
}
function rulesContent(game){
  const s=game||{count:4,spyCount:1,questionSeconds:60,discussionMinutes:5};
  const rules=[["Hai phe bí mật","Trong "+s.count+" người có "+s.spyCount+" gián điệp và "+(s.count-s.spyCount)+" người biết từ khóa. Quản trò gửi từ khóa qua tin nhắn riêng cho dân làng. Gián điệp không biết từ khóa và phải tìm cách trà trộn."],["Vòng hỏi A hoặc B","Hệ thống chọn ngẫu nhiên người mở đầu. Người đang hỏi chọn một người chưa tham gia để trả lời A/B; người trả lời trở thành người hỏi tiếp. Người cuối cùng hỏi lại người đầu tiên. Đồng hồ "+s.questionSeconds+" giây tự chạy khi chọn người trả lời."],["Một lượt chất vấn","Nhóm chọn một người hỏi hoặc cùng đặt câu hỏi, rồi chọn một người khác trả lời. Nếu cả nhóm hỏi, bất kỳ ai cũng có thể trả lời. Người trả lời chọn A hoặc B."],["Thảo luận và tìm gián điệp","Thảo luận trong "+s.discussionMinutes+" phút và chỉ định đúng "+s.spyCount+" người bị nghi ngờ. Dân làng thắng nếu tìm đủ gián điệp. Chỉ cần một gián điệp thoát, phe gián điệp thắng."]];
  return rules.map((r,i)=>'<div class="rule"><span class="num">'+(i+1)+'</span><div><strong>'+r[0]+'</strong><p>'+r[1]+'</p></div></div>').join("")+playTips();
}
