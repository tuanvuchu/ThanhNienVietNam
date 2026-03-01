// Đổi tất cả đáp án sang 1
// Ví dụ answers: ["4"] => answers: ["1"]

// exam_id: id lấy được khi gửi request getQuestions exam -> id
// completion_time: thời gian làm bài >=5
const data = JSON.stringify({
  exam_id: 3226,
  start_at: 1089046800,
  end_at: 1089047100,
  completion_time: 5,
  answers: [
    {
      question:
        "<p>Nghị quyết 71-NQ/TW yêu cầu thay đổi trong lãnh đạo, chỉ đạo như thế nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Nghị quyết số 59-NQ/TW xác định rằng hội nhập quốc tế phải gắn với lĩnh vực nào sau đây để tạo sự bền vững?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết số 59-NQ/TW, đến năm 2030, Việt Nam phấn đấu nằm trong nhóm bao nhiêu nước dẫn đầu thế giới về Chỉ số đổi mới sáng tạo toàn cầu (Global Innovation Index)?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Một trong những định hướng chiến lược được Nghị quyết số 59-NQ/TW đề cập là “xây dựng năng lực thể chế về hội nhập quốc tế”. Theo đó, trọng tâm của nhiệm vụ này là gì?</p>",
      answers: ["1"],
    },
    {
      question:
        "Mục tiêu tổng quát của Nghị quyết số 59-NQ/TW, hội nhập quốc tế trong tình hình mới được xác định là gì?",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 71-NQ/TW, tỷ lệ phân bổ chi đầu tư trong tổng chi NSNN dành cho giáo dục là tối thiểu bao nhiêu?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết số 70-NQ/TW, Nghị quyết yêu cầu các tập đoàn, doanh nghiệp nhà nước trong lĩnh vực năng lượng phải tiếp tục cơ cấu lại, đổi mới, nâng cao hiệu quả hoạt động và vai trò nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Đối với nguồn nhân lực đã đủ tuổi nghỉ hưu nhưng có trình độ chuyên môn cao, kinh nghiệm sâu sắc về xây dựng pháp luật, Nghị quyết số 66-NQ/TW đề xuất cơ chế, chính sách nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 72-NQ/TW, bảo vệ, chăm sóc và nâng cao sức khỏe Nhân dân được xác định là?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Mục tiêu tổng quát đến năm 2030, theo Nghị quyết số 70-NQ/TW, ngành năng lượng Việt Nam đạt trình độ nào so với khu vực ASEAN?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, môi trường kinh doanh cần đạt yêu cầu gì?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Trong quan điểm chỉ đạo, Nghị quyết số 66-NQ/TW yêu cầu công tác xây dựng pháp luật phải bám sát thực tiễn với tinh thần nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết số 70-NQ/TW, mục tiêu đặt ra là đưa các dự án điện hạt nhân Ninh Thuận 1 và Ninh Thuận 2 vào vận hành trong giai đoạn nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 71-NQ/TW, mục tiêu đặt ra đến năm 2030 là hoàn thành phổ cập giáo dục mầm non cho nhóm tuổi nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Trong công tác xây dựng pháp luật, Nghị quyết số 66-NQ/TW yêu cầu Người đứng đầu bộ, cơ quan ngang bộ phải chịu trách nhiệm chính về yếu tố nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Nghị quyết Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, yêu cầu đẩy mạnh điều gì trong công tác quản lý nhà nước?</p>",
      answers: ["1"],
    },
    {
      question: "<p>Theo Nghị quyết 72-NQ/TW, mục tiêu đến năm 2030 là gì?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, một trong những giải pháp quan trọng để phát triển kinh tế tư nhân là gì?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết số 59-NQ/TW, hội nhập quốc tế về kinh tế quốc tế bao gồm nội dung nào sau đây?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Trung ương Đoàn tập trung thực hiện nhiệm vụ trọng tâm nào để cụ thể hóa Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 72-NQ/TW, mục tiêu đến năm 2030 về tuổi thọ trung bình của người Việt Nam là?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, một trong những nhiệm vụ quan trọng về nhân lực là gì?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 72-NQ/TW, phát triển y học cổ truyền được định hướng như thế nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo kế hoạch hành động của Trung ương Đoàn thực hiện Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, hoạt động nào nhằm hỗ trợ xây dựng hệ sinh thái khởi nghiệp thanh niên?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân đề cao việc liên kết của doanh nghiệp tư nhân với khu vực nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 72-NQ/TW, cần phát triển mạng lưới y tế cơ sở theo hướng nào?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân khẳng định phát triển kinh tế tư nhân là nhiệm vụ như thế nào ?</p>",
      answers: ["1"],
    },
    {
      question:
        '<p>Theo Nghị quyết số 66-NQ/TW, mốc thời gian cơ bản hoàn thành việc tháo gỡ những "điểm nghẽn" do quy định pháp luật là năm nào?</p>',
      answers: ["1"],
    },
    {
      question:
        "<p>Nghị quyết 71-NQ/TW khẳng định người học có vị trí như thế nào trong quá trình giáo dục?</p>",
      answers: ["1"],
    },
    {
      question:
        "<p>Theo Nghị quyết 68-NQ/TW của Bộ Chính trị về phát triển kinh tế tư nhân, cần bảo đảm đầy đủ những quyền nào của kinh tế tư nhân?</p>",
      answers: ["1"],
    },
  ],
});

function sendAnswers(token) {
  const options = {
    method: "POST",
    headers: {
      "User-Agent":
        "Mozilla/5.0 (iPhone; CPU iPhone OS 16_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148",
      UnitCode: "TW",
      AppId: "2",
      Authorization: `Bearer ${token}`,
      "Accept-Language": "vi-VN,vi;q=0.9",
      "Content-Type": "application/json; charset=UTF-8",
      Origin: "https://m-thitructuyen-twd.vivas.vn",
      Referer: "https://m-thitructuyen-twd.vivas.vn/",
    },
    body: data,
  };

  fetch("https://competition-app.vivas.vn/v1/competitions/289/submit", options)
    .then((response) => response.json())
    .then((result) => console.log(result))
    .catch((error) => console.log("error", error));
}

sendAnswers();
