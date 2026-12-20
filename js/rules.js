function playTips(expanded) {
  return `<details class="tips" ${expanded ? "open" : ""}>
    <summary>Mẹo chơi</summary>
    <div class="tip-grid">
      <section><h3>Dành cho Dân làng</h3>
        <ul>
          <li><b>Hỏi khéo để giấu từ khóa.</b> Đừng chỉ hỏi về đặc điểm dễ nhận biết. Bạn có thể chơi chữ hoặc tách từ, miễn là đồng đội nhận ra manh mối.
            <p>Ví dụ, với từ khóa <b>“biển”</b>, thử hỏi <em>“S hay X?”</em>. Chữ S mở đầu từ <em>sea</em> trong tiếng Anh. Cách này kín đáo hơn “Mặn hay ngọt?” hay “Xanh hay đỏ?”.</p></li>
          <li><b>Soi cả cách đặt câu hỏi.</b> Ngoài câu trả lời, hãy để ý xem ai hay lặp lại gợi ý của người trước mà chẳng đưa thêm manh mối nào mới.</li>
          <li><b>Tận dụng lượt chất vấn.</b> Hỏi về một khía cạnh khác của từ khóa, rồi đối chiếu với câu trả lời cũ để tìm điểm mâu thuẫn trước khi bỏ phiếu.</li>
        </ul>
      </section>
      <section><h3>Dành cho Gián điệp</h3>
        <ul>
          <li><b>Ghép các manh mối.</b> Lắng nghe cả hai lựa chọn A/B và đáp án của mọi người để khoanh vùng từ khóa.</li>
          <li><b>Chiến thuật mở đầu.</b> Nếu phải hỏi đầu tiên, hãy chọn câu “an toàn”, dùng được trong nhiều tình huống, chẳng hạn “Một mình hay cùng bạn bè?”. Còn nếu lỡ xui bị gọi tên trả lời đầu tiên thì… cố gắng nhé!</li>
          <li><b>Trà trộn tự nhiên.</b> Khi đã đoán được phần nào từ khóa, hãy đặt câu hỏi và trả lời sao cho nhất quán với những gì bạn đã nói trước đó.</li>
        </ul>
      </section>
    </div>
  </details>`;
}

function rulesContent(game) {
  const {count, spyCount, questionSeconds, discussionMinutes} =
    game || {count:4, spyCount:1, questionSeconds:60, discussionMinutes:5};
  const sections = [
    ["Hai phe bí mật", `
      <p>Trong ${count} người chơi có <b>${count-spyCount} Dân làng</b> và <b>${spyCount} Gián điệp</b>. Quản trò nhắn riêng <b>từ khóa</b> cho từng Dân làng. Gián điệp không biết từ khóa và phải tìm cách diễn sao cho cả nhóm tin mình là Dân làng.</p>`],
    ["Vòng hỏi A hoặc B", `
      <ul>
        <li><b>Thứ tự.</b> Hệ thống chọn ngẫu nhiên một người mở đầu. Người hỏi chọn một người chưa từng được hỏi để trả lời câu hỏi dạng <b>A hoặc B</b>.</li>
        <li><b>Nối tiếp.</b> Người vừa trả lời sẽ hỏi tiếp. Ở lượt cuối, người hỏi quay lại hỏi người mở đầu.</li>
        <li><b>Thời gian.</b> Mỗi lượt có tối đa <b>${questionSeconds} giây</b>. Đồng hồ tự chạy khi chọn người trả lời.</li>
      </ul>`],
    ["Vòng chất vấn (A hoặc B)", `
      <p>Cả nhóm có <b>một lượt chất vấn</b>. Câu hỏi phải có hai lựa chọn đối lập <b>A hoặc B</b>. Nhóm chọn một trong hai hình thức sau.</p>
      <ul>
        <li><b>Tập thể chất vấn.</b> Cả nhóm thảo luận, chốt một câu hỏi và chọn một thành viên bất kỳ để trả lời.</li>
        <li><b>Chỉ định đối đầu.</b> Nhóm cử một người đại diện đặt câu hỏi. Người này toàn quyền chọn một thành viên khác trả lời.</li>
      </ul>`],
    ["Thảo luận và tìm gián điệp", `
      <p>Cả nhóm có <b>${discussionMinutes} phút</b> để thảo luận, sau đó bỏ phiếu chọn đúng <b>${spyCount} người</b> bị nghi là Gián điệp.</p>
      <p><b>Điều kiện thắng.</b> Dân làng thắng nếu tìm đủ Gián điệp. Chỉ cần <b>1 Gián điệp</b> lọt lưới, phe Gián điệp sẽ thắng.</p>`]
  ];
  return sections.map(([title,body],i)=>`
    <section class="rule"><span class="num">${i+1}</span>
      <div><h2>${title}</h2>${body}</div>
    </section>`).join("") + playTips(!game);
}
