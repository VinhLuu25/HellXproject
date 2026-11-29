// Nội dung đồng hành do Claude soạn (tóm tắt, ý chính, câu hỏi đàm đạo, góc nhìn phản biện, câu đố).
// Không chứa văn bản gốc của sách. Văn bản sách được đọc trực tiếp từ file PDF của người đọc.
// `match` dùng để tìm tiêu đề phần tương ứng trong PDF (so khớp phần đầu dòng, không phân biệt hoa thường).
window.BOOK_GUIDE = {
  title: "Nghệ thuật quyến rũ",
  author: "Robert Greene",
  translator: "Nguyễn Thị Kim Anh",
  groups: [
    { id: "mo-dau", label: "Mở đầu" },
    { id: "phan-1", label: "Phần I · Kiểu người quyến rũ" },
    { id: "gd-1", label: "Giai đoạn 1 · Phân tách" },
    { id: "gd-2", label: "Giai đoạn 2 · Đánh lạc hướng" },
    { id: "gd-3", label: "Giai đoạn 3 · Vách đứng" },
    { id: "gd-4", label: "Giai đoạn 4 · Chinh phục" },
    { id: "phu-luc", label: "Phụ lục" }
  ],
  sections: [
    {
      id: "tom-tat", group: "mo-dau", kind: "front", title: "Tóm tắt tác phẩm", match: "TÓM TẮT TÁC PHẨM",
      sum: "Lời giới thiệu ngắn về cấu trúc cuốn sách: Phần I mô tả chín kiểu người quyến rũ (cùng kiểu Người không quyến rũ), cầu nối là mười tám loại nạn nhân, và Phần II là hai mươi bốn bước của quá trình quyến rũ. Tác giả mời người đọc tiếp cận cuốn sách với tinh thần tò mò, để đầu óc 'đi hoang' theo các câu chuyện như Diderot từng làm.",
      keys: ["Quyến rũ được xem như một dạng sân khấu ngoài đời, nơi ảo ảnh gặp hiện thực.", "Hai trục phân tích: bản thân bạn có gì hấp dẫn, và người kia đang thiếu điều gì.", "Sách gồm ba khối: 9 kiểu người, 18 loại nạn nhân, 24 bước quyến rũ."],
      qs: ["Bạn tìm đến cuốn sách này để hiểu người khác, hiểu chính mình, hay để tự vệ trước sự thao túng?", "Bạn đồng ý đến đâu với ý 'con người thích được dẫn lệch hướng'?"],
      lens: "Ngay từ trang đầu, tác giả đề nghị 'vứt bỏ khuynh hướng đạo đức'. Bạn nên đọc với hai con mắt: một để hiểu cơ chế tâm lý rất thật mà Greene mô tả, một để tự hỏi khi nào cơ chế ấy trở thành thao túng."
    },
    { id: "cam-on", group: "mo-dau", kind: "front", title: "Lời cảm ơn", match: "LỜI CẢM ƠN", sum: "Lời cảm ơn của tác giả gửi những người đã giúp hoàn thành cuốn sách.", keys: [], qs: [] },
    {
      id: "loi-noi-dau", group: "mo-dau", kind: "front", title: "Lời nói đầu", match: "LỜI NÓI ĐẦU",
      sum: "Greene kể lại lịch sử quyến rũ như một hình thức quyền lực. Khi bạo lực là con đường chính dẫn đến quyền lực, phụ nữ, những người bị gạt khỏi quyền lực trực tiếp, đã phát triển quyến rũ thành vũ khí tinh vi. Về sau đàn ông (những kẻ phóng đãng) học lại nghệ thuật ấy, và ngày nay nó lan sang chính trị, quảng cáo, giải trí. Tác giả cho rằng thế giới hiện đại ngày càng ghét sự cưỡng ép trực tiếp, nên quyến rũ trở thành cách gây ảnh hưởng hiệu quả nhất.",
      keys: ["Quyến rũ là quyền lực gián tiếp, ngược với bạo lực và mệnh lệnh.", "Phụ nữ thời cổ đại như Cleopatra là những bậc thầy đầu tiên.", "Quyến rũ dựa vào tâm lý chứ không dựa vào nhan sắc.", "Mọi lĩnh vực hiện đại (chính trị, kinh doanh, truyền thông) đều dùng các kỹ thuật quyến rũ."],
      qs: ["Bạn có thấy ví dụ nào trong đời sống hiện nay (quảng cáo, mạng xã hội, chính trị) dùng sự quyến rũ thay cho sức ép trực tiếp không?", "Theo bạn, ranh giới giữa 'thuyết phục' và 'quyến rũ' nằm ở đâu?", "Ý tưởng 'quyến rũ là quyền lực của kẻ yếu thế' có làm bạn nhìn lịch sử khác đi không?"],
      lens: "Lập luận lịch sử của Greene khá giản lược và chọn lọc ví dụ có lợi cho luận điểm. Tuy vậy, ý chính rằng ảnh hưởng mềm thường mạnh hơn mệnh lệnh có nhiều bằng chứng trong tâm lý học thuyết phục.",
      quiz: { q: "Theo Lời nói đầu, vì sao quyến rũ ngày càng quan trọng trong thế giới hiện đại?", opts: ["Vì con người ngày càng đẹp hơn", "Vì xã hội ngày càng khó chấp nhận sự cưỡng ép trực tiếp", "Vì tình yêu lãng mạn chỉ mới xuất hiện gần đây", "Vì luật pháp cấm mọi hình thức thuyết phục"], a: 1, why: "Greene cho rằng khi bạo lực và mệnh lệnh mất dần tính chính danh, ảnh hưởng gián tiếp trở thành con đường hiệu quả nhất." }
    },
    {
      id: "phan-1", group: "phan-1", kind: "intro", title: "Dẫn nhập Phần I", match: "PHẦN I.",
      sum: "Mỗi người đều có tiềm năng quyến rũ, nhưng ít ai nhận ra nó. Sự quyến rũ thành công thường bắt đầu từ tính cách, chứ không phải từ mưu mẹo. Greene giới thiệu chín kiểu người quyến rũ như chín 'chiếc bóng' để bạn nhận diện nét nào đã có sẵn trong mình và phát triển nó, đồng thời cảnh báo về kiểu Người không quyến rũ.",
      keys: ["Tính cách là nền móng; kỹ thuật chỉ đến sau.", "Chín kiểu: Mỹ Nhân Ngư, Kẻ Ăn Chơi Phóng Đãng, Người Tình Lý Tưởng, Người Thích Ăn Diện, Người Tự Nhiên, Người Đỏm Dáng, Người Duyên Dáng, Người Có Uy Tín, Ngôi Sao.", "Hãy tìm kiểu gần với mình nhất, rồi phóng đại nó lên."],
      qs: ["Trước khi đọc tiếp: bạn đoán mình gần với kiểu nào nhất trong chín kiểu?", "Có người nào quanh bạn mà bạn thấy có sức hút rất tự nhiên? Nét tính cách nào tạo nên điều đó?"],
      lens: "Phân loại của Greene giống một bộ 'nguyên mẫu' văn hóa hơn là phân loại khoa học. Hãy dùng nó như tấm gương soi để tự hiểu, đừng coi nó là chiếc hộp đóng khung con người."
    },
    {
      id: "siren", group: "phan-1", kind: "type", title: "Mỹ Nhân Ngư", match: "MỸ NHÂN NGƯ",
      sum: "Mỹ Nhân Ngư mang đến cho người khác (thường là đàn ông) cảm giác được giải thoát khỏi trách nhiệm và lý trí. Sức hút của họ là sự kết hợp giữa năng lượng nhục cảm dồi dào, tính sân khấu và một chút nguy hiểm. Cleopatra và Marilyn Monroe là hai hình mẫu. Điều quan trọng không phải nhan sắc mà là khả năng tạo ra một ảo ảnh: giọng nói, cách xuất hiện, sự khác biệt hoàn toàn với đời thường.",
      keys: ["Giọng nói và sự hiện diện thể chất là vũ khí đầu tiên.", "Tính sân khấu: mỗi lần xuất hiện là một màn trình diễn.", "Pha trộn giữa ngây thơ và gợi cảm, giữa vui vẻ và nguy hiểm.", "Điểm yếu: sự ghen tị của người cùng giới và nỗi lo khi tuổi tác làm phai sức hút."],
      qs: ["Vì sao Greene nhấn mạnh giọng nói hơn cả nhan sắc?", "Trong thời đại mạng xã hội, ai là 'Mỹ Nhân Ngư' mà bạn biết? Họ tạo ảo ảnh bằng cách nào?", "Bạn nghĩ gì về cái giá mà Marilyn Monroe phải trả cho hình tượng này?"],
      lens: "Chương này xoay quanh hình ảnh phụ nữ dưới góc nhìn đàn ông. Bạn có thể đọc nó như một nghiên cứu về sức mạnh của sự hiện diện và tính sân khấu, áp dụng được cho mọi giới tính.",
      quiz: { q: "Theo Greene, nguồn sức mạnh chính của Mỹ Nhân Ngư là gì?", opts: ["Sự giàu có", "Mang đến ảo ảnh thoát khỏi trách nhiệm và đời thường", "Trí thông minh vượt trội", "Sự đáng tin cậy"], a: 1, why: "Mỹ Nhân Ngư hấp dẫn vì giúp người khác tạm quên gánh nặng, lý trí và thói quen thường ngày." }
    },
    {
      id: "rake", group: "phan-1", kind: "type", title: "Kẻ Ăn Chơi Phóng Đãng", match: "KẺ ĂN CHƠI PHÓNG ĐÃNG",
      sum: "Kẻ Ăn Chơi Phóng Đãng có ham muốn mãnh liệt đối với người khác giới và không che giấu điều đó. Người phụ nữ ở bên họ cảm thấy mình được khao khát tuyệt đối. Họ dùng lời nói hoa mỹ, sự liều lĩnh và tiếng xấu để hấp dẫn; tiếng xấu càng lớn, sự tò mò càng cao. Hình mẫu: Công tước Richelieu, Gabriele D'Annunzio, Don Juan. Bên dưới là ảo tưởng của người kia rằng mình sẽ là người cải hóa được kẻ phóng đãng.",
      keys: ["Ham muốn chân thật và mãnh liệt có tính lây lan.", "Tiếng xấu trở thành một phần của sức hút.", "Ngôn từ say đắm là công cụ chính.", "Ảo tưởng 'cải hóa' là móc câu tâm lý của người bị quyến rũ."],
      qs: ["Vì sao tiếng xấu đôi khi làm một người hấp dẫn hơn?", "'Ảo tưởng cải hóa' có còn phổ biến trong các mối quan hệ ngày nay không?", "Sự khác biệt giữa đam mê chân thật và màn kịch đam mê nằm ở đâu?"],
      lens: "Chương này lãng mạn hóa những hành vi có thể gây tổn thương sâu. Đọc nó như một bài học nhận diện: dấu hiệu của kiểu người này giúp bạn tỉnh táo khi gặp họ.",
      quiz: { q: "Móc câu tâm lý mà Kẻ Ăn Chơi Phóng Đãng khai thác ở đối phương là gì?", opts: ["Mong muốn được an toàn tài chính", "Ảo tưởng mình là người cải hóa được họ", "Nỗi sợ cô đơn tuổi già", "Mong muốn nổi tiếng"], a: 1, why: "Người kia tin rằng tình yêu của mình sẽ thay đổi được kẻ phóng đãng, và chính niềm tin ấy giữ họ lại." }
    },
    {
      id: "ideal-lover", group: "phan-1", kind: "type", title: "Người Tình Lý Tưởng", match: "NGƯỜI TÌNH LÝ TƯỞNG",
      sum: "Ai cũng mang trong lòng một giấc mơ về con người mình muốn trở thành hoặc người mình muốn được yêu. Người Tình Lý Tưởng có khả năng đọc được giấc mơ ấy và phản chiếu lại nó. Casanova biến mỗi cuộc gặp thành một cuộc phiêu lưu đúng với mong ước của từng người phụ nữ; Madame de Pompadour giữ chân vua Louis XV bằng cách liên tục làm mới thế giới của ông. Bí quyết: quan sát tỉ mỉ, gu thẩm mỹ, và sự kiên nhẫn.",
      keys: ["Quan sát để tìm ra lý tưởng còn dang dở của người kia.", "Trở thành hình ảnh phản chiếu của lý tưởng ấy.", "Gu thẩm mỹ và sự chú ý đến chi tiết tạo nên sự lãng mạn.", "Điểm yếu: khoảng cách giữa ảo ảnh và thực tế, khi lý tưởng sụp đổ."],
      qs: ["Bạn có một 'lý tưởng' về người yêu hay về bản thân mà người khác có thể chạm vào không?", "Phản chiếu mong ước của người khác là sự đồng cảm hay là sự đóng kịch?", "Vì sao Pompadour giữ được vị trí lâu hơn nhiều người tình khác của vua?"],
      lens: "Phần lành mạnh của kiểu người này là sự chú tâm sâu sắc vào người khác. Phần rủi ro là bạn có thể đánh mất chính mình khi chỉ sống như tấm gương.",
      quiz: { q: "Casanova quyến rũ bằng cách nào?", opts: ["Luôn tỏ ra lạnh lùng", "Biến mỗi cuộc gặp thành cuộc phiêu lưu đúng với mong ước của người phụ nữ", "Khoe khoang tài sản", "Hứa hôn với tất cả mọi người"], a: 1, why: "Casanova quan sát người phụ nữ để biết họ khao khát điều gì, rồi dựng nên chính trải nghiệm đó." }
    },
    {
      id: "dandy", group: "phan-1", kind: "type", title: "Người Thích Ăn Diện", match: "NGƯỜI THÍCH ĂN DIỆN",
      sum: "Người Thích Ăn Diện thách thức khuôn mẫu giới tính và quy ước xã hội. Họ mang vẻ đẹp lưỡng tính, phong cách riêng biệt và thái độ bất cần. Rudolph Valentino, Lou Andreas-Salomé, Beau Brummell là những hình mẫu. Sức hút đến từ sự tự do: người khác thấy ở họ điều mình bị cấm đoán. Họ không chạy theo mốt mà tạo ra mốt.",
      keys: ["Lưỡng tính: pha trộn nét nam tính và nữ tính.", "Khác biệt nhưng có gu, không lố bịch.", "Thái độ ngạo nghễ, không cần sự chấp thuận của số đông.", "Điểm yếu: dễ bị xã hội trừng phạt hoặc xa lánh (như Oscar Wilde)."],
      qs: ["Vì sao sự mập mờ về giới tính lại gây tò mò và hấp dẫn?", "Ai là 'Dandy' trong văn hóa đại chúng hiện nay?", "Bạn có dám khác biệt về phong cách không? Điều gì giữ bạn lại?"],
      lens: "Chương này viết từ góc nhìn đầu những năm 2000 về giới tính; một số cách diễn đạt có thể cũ. Ý cốt lõi vẫn đáng nghĩ: sự tự do nội tâm thể hiện qua phong cách có sức hút rất lớn."
    },
    {
      id: "natural", group: "phan-1", kind: "type", title: "Người Tự Nhiên", match: "NGƯỜI TỰ NHIÊN",
      sum: "Người lớn luôn tiếc nuối thời thơ ấu. Người Tự Nhiên giữ được nét trẻ thơ: hồn nhiên, tinh nghịch, cởi mở và không toan tính (ít nhất là trông như vậy). Charlie Chaplin, Emma Hamilton, Josephine Baker là những ví dụ. Sự ngây thơ ấy làm người khác hạ phòng thủ, vì ai lại đề phòng một đứa trẻ?",
      keys: ["Sự hồn nhiên làm người khác buông lỏng cảnh giác.", "Có nhiều biến thể: đứa trẻ ngây thơ, đứa trẻ tinh nghịch, đứa trẻ kỳ diệu, người tình vô tư.", "Tính tự nhiên tốt nhất là tự nhiên có kiểm soát.", "Điểm yếu: nét trẻ con trở nên khó chịu khi tuổi tác lớn dần."],
      qs: ["Có lúc nào bạn bị thu hút bởi sự hồn nhiên của ai đó không? Vì sao?", "'Tự nhiên có chủ đích' có còn là tự nhiên không?", "Charlie Chaplin biến tuổi thơ khốn khó thành nét quyến rũ bằng cách nào?"],
      lens: "Ý tưởng 'giả vờ tự nhiên' khá nghịch lý. Thử đọc theo hướng khác: giữ lại sự tò mò và vui chơi của trẻ con là điều quý cho chính bạn, không chỉ để thu hút người khác."
    },
    {
      id: "coquette", group: "phan-1", kind: "type", title: "Người Đàn Bà Đỏm Dáng", match: "NGƯỜI ĐÀN BÀ ĐỎM DÁNG",
      sum: "Người Đỏm Dáng là bậc thầy của trò nóng lạnh. Họ cho người khác hy vọng rồi rút lui, tạo ra vòng lặp khao khát. Sức mạnh cốt lõi là sự tự tại: họ có vẻ không cần ai, và chính điều đó khiến người khác muốn chinh phục họ. Josephine Bonaparte làm Napoleon điên đảo; Andy Warhol giữ mọi người quanh mình bằng sự lạnh nhạt bí ẩn.",
      keys: ["Luân phiên ấm áp và lạnh lùng để giữ người khác trong trạng thái chờ đợi.", "Sự tự đủ (không cần ai) là thỏi nam châm.", "Ghen tuông và tam giác được dùng để kích thích.", "Điểm yếu: có thể khơi dậy giận dữ, và chính họ cũng có thể bị mắc kẹt trong sự lạnh lùng."],
      qs: ["Vì sao sự thiếu chắc chắn lại làm ham muốn mạnh hơn?", "Bạn đã từng ở trong một mối quan hệ 'nóng lạnh' chưa? Cảm giác thế nào?", "Kiểu người này có điểm gì chung với cơ chế 'phần thưởng ngẫu nhiên' của mạng xã hội?"],
      lens: "Tâm lý học gọi đây là củng cố gián đoạn, một cơ chế rất mạnh và cũng là dấu hiệu thường gặp của quan hệ độc hại. Nhận ra nó giúp bạn chủ động thoát ra.",
      quiz: { q: "Cơ chế chính của Người Đỏm Dáng là gì?", opts: ["Luôn sẵn sàng và chiều chuộng", "Luân phiên nóng và lạnh, hy vọng và rút lui", "Dùng tiền bạc để giữ chân", "Nói thẳng mọi cảm xúc"], a: 1, why: "Sự luân phiên tạo ra bất định, và bất định nuôi dưỡng khao khát." }
    },
    {
      id: "charmer", group: "phan-1", kind: "type", title: "Người Đàn Bà Duyên Dáng", match: "NGƯỜI ĐÀN BÀ DUYÊN DÁNG",
      sum: "Người Duyên Dáng không dùng tình dục mà dùng sự dễ chịu. Họ khiến người khác cảm thấy mình thông minh, quan trọng và được lắng nghe. Disraeli chinh phục Nữ hoàng Victoria bằng sự tôn trọng và tâng bốc khéo léo; Pamela Harriman trở thành tấm gương phản chiếu cho những người đàn ông quyền lực; Chu Ân Lai xoa dịu Tưởng Giới Thạch trong tình thế căng thẳng. Đây là kiểu quyến rũ hữu dụng nhất trong đời sống xã hội và chính trị.",
      keys: ["Đặt người kia làm trung tâm; nói về họ, không nói về mình.", "Mang lại sự dễ chịu và an ủi, tránh tranh cãi.", "Làm người kia thấy mình thông minh hơn.", "Biết dùng sự hài hước nhẹ nhàng và kiên nhẫn.", "Cảnh giác với 'Túi gió': người hay tranh cãi thì đừng đáp trả nhiều."],
      qs: ["Gần đây ai làm bạn thấy dễ chịu nhất khi nói chuyện? Họ đã làm gì?", "Sự duyên dáng có khác gì với nịnh bợ?", "Bạn có thể áp dụng bài học nào của chương này vào công việc ngay tuần này?"],
      lens: "Đây là chương có nhiều bài học tích cực nhất: lắng nghe, tôn trọng, làm người khác thấy được trân trọng. Điều đó chỉ thành thao túng khi nó che giấu một mục đích gây hại.",
      quiz: { q: "Disraeli quyến rũ Nữ hoàng Victoria chủ yếu bằng cách nào?", opts: ["Thách thức quyền lực của bà", "Làm bà cảm thấy mình quan trọng, thông minh và được tôn trọng", "Tạo ra scandal", "Giữ khoảng cách lạnh lùng"], a: 1, why: "Người Duyên Dáng làm người khác thấy tốt hơn về chính họ." }
    },
    {
      id: "charismatic", group: "phan-1", kind: "type", title: "Người Có Uy Tín", match: "NGƯỜI CÓ UY TÍN",
      sum: "Uy tín (charisma) là sự tự tin tỏa ra từ bên trong, một mục đích sống rõ ràng mà người khác không có. Người Có Uy Tín thường có niềm tin mãnh liệt, sự táo bạo, và một chút bí ẩn khiến họ khác thường. Rasputin, de Gaulle, Eva Perón, Malcolm X, Elvis là những ví dụ được nhắc đến. Greene liệt kê các phẩm chất: mục đích, bí ẩn, vẻ thánh thiện, tài hùng biện, tính sân khấu, sự khác thường, nhiệt huyết, sự dễ tổn thương, tinh thần phiêu lưu, sức hút từ ánh mắt.",
      keys: ["Mục đích rõ ràng tạo sức hút; người ta theo những ai biết mình đi đâu.", "Sự tự tin phải bộc lộ ra ngoài qua giọng nói, ánh mắt, cử chỉ.", "Khủng hoảng là đất diễn của người có uy tín.", "Điểm yếu: sự vỡ mộng, và uy tín tan dần khi trở thành thói quen."],
      qs: ["Ai là người có uy tín nhất mà bạn từng gặp? Phẩm chất nào trong danh sách của Greene họ có?", "Uy tín có thể rèn luyện được không, hay là bẩm sinh?", "Vì sao những người có uy tín thường xuất hiện trong thời kỳ khủng hoảng?"],
      lens: "Uy tín là con dao hai lưỡi: nó tạo ra những nhà lãnh đạo truyền cảm hứng và cả những kẻ mị dân. Hãy tự hỏi khi bị cuốn theo một người: mục đích của họ là gì?"
    },
    {
      id: "star", group: "phan-1", kind: "type", title: "Ngôi Sao", match: "NGÔI SAO",
      sum: "Ngôi Sao giống như hình ảnh trên màn bạc: lấp lánh, xa cách, đủ mơ hồ để mọi người phóng chiếu ước mơ của mình lên. Có hai loại: Ngôi Sao huyền thoại (như John F. Kennedy, gắn với những câu chuyện lớn) và Ngôi Sao huyền ảo (như Marlene Dietrich, xa xôi và thần bí). Bí quyết là giữ khoảng cách và kiểm soát hình ảnh.",
      keys: ["Khoảng cách và sự bí ẩn khiến người khác tự lấp đầy bằng tưởng tượng.", "Hình ảnh được dàn dựng như một tác phẩm.", "Ngôi sao chính trị dùng biểu tượng và câu chuyện để thu hút đám đông.", "Điểm yếu: phơi bày quá nhiều sẽ làm ánh sao tắt."],
      qs: ["Thời mạng xã hội, ai cũng có thể làm 'ngôi sao'. Điều đó làm khoảng cách và bí ẩn còn quan trọng không?", "Một chính trị gia hiện nay có hình ảnh 'ngôi sao' kiểu Kennedy?", "Bạn có giữ điều gì bí ẩn về mình không?"],
      lens: "Ngôi Sao sống bằng sự phóng chiếu của người khác, điều này có thể khiến họ cô đơn sau màn ảnh. Hiểu cơ chế này giúp ta tỉnh táo khi thần tượng hóa ai đó."
    },
    {
      id: "anti-seducer", group: "phan-1", kind: "type", title: "Người Không Quyến Rũ", match: "NGƯỜI KHÔNG QUYẾN RŨ",
      sum: "Nếu người quyến rũ thu hút thì Người Không Quyến Rũ đẩy người khác ra xa. Gốc rễ chung là sự bất an và chỉ biết nghĩ đến mình. Greene liệt kê các dạng: kẻ thô bạo, kẻ làm người khác ngộp thở, kẻ thích giảng đạo đức, kẻ keo kiệt, kẻ vụng về, kẻ nói nhiều (Túi gió), kẻ hay phản ứng, kẻ thô tục. Các câu chuyện về Claudius và những kẻ thất bại khác minh họa điều này.",
      keys: ["Bất an và vị kỷ là căn nguyên của mọi kiểu 'không quyến rũ'.", "Nhận diện để loại bỏ những nét này khỏi chính mình.", "Với người hay tranh cãi: gật đầu, đồng ý cho qua, rồi cắt ngắn cuộc nói chuyện."],
      qs: ["Thành thật: bạn thấy mình có nét nào trong danh sách này không?", "Vì sao sự bất an lại dễ bị người khác nhận ra như vậy?", "Bạn đã bao giờ phải đối phó với một 'Túi gió' chưa? Bạn xử lý thế nào?"],
      lens: "Đây là chương có giá trị tự soi xét lớn nhất trong Phần I. Bỏ đi những thói quen gây khó chịu đôi khi hiệu quả hơn mọi kỹ thuật quyến rũ.",
      quiz: { q: "Theo Greene, gốc rễ chung của Người Không Quyến Rũ là gì?", opts: ["Thiếu tiền", "Sự bất an và chỉ biết nghĩ đến mình", "Ngoại hình kém", "Quá thông minh"], a: 1, why: "Người bất an và vị kỷ không thể tập trung vào người khác, nên họ không thể quyến rũ." }
    },
    {
      id: "victims", group: "phan-1", kind: "bridge", title: "Nạn nhân – mười tám loại", match: "NẠN NHÂN CỦA NGHỆ THUẬT QUYẾN RŨ",
      sum: "Cầu nối giữa hai phần: mỗi người đều thiếu một điều gì đó (phiêu lưu, sự quan tâm, lãng mạn, kích thích tinh thần...). Greene phân 18 loại 'nạn nhân' theo khoảng trống bên trong họ, như kẻ chơi bời đã hoàn lương, người mộng mơ thất vọng, hoàng đế được nuông chiều, người mới vào đời, người cứu nguy, người thầy, người đẹp, nhà lãnh đạo cô đơn... Bài học then chốt: nhìn xuyên qua vẻ ngoài. Người nhút nhát có thể khao khát làm ngôi sao; người đoan trang có thể khao khát một trải nghiệm hư hỏng.",
      keys: ["Khoảng trống bên trong mới là điều quyết định, không phải vẻ ngoài.", "Bạn quyến rũ được người khác khi bạn mang đến thứ họ thiếu.", "Thường thì người ta khao khát điều ngược lại với hình ảnh họ thể hiện."],
      qs: ["Nếu soi mình vào 18 loại, bạn thấy mình là loại nào? Bạn thiếu điều gì?", "Biết điểm yếu của mình giúp bạn tự vệ thế nào trước người muốn thao túng bạn?", "Có loại nào làm bạn bất ngờ không?"],
      lens: "Chữ 'nạn nhân' cho thấy góc nhìn của kẻ săn mồi. Đảo ngược nó: đọc chương này để hiểu nhu cầu của người thân, và để nhận ra lỗ hổng nào của mình dễ bị khai thác."
    },
    {
      id: "phan-2", group: "gd-1", kind: "intro", title: "Dẫn nhập Phần II", match: "PHẦN II.",
      sum: "Lỗi lớn nhất khi quyến rũ là quá chú tâm vào bản thân và quá vội vàng. Phần II trình bày quyến rũ như một quá trình gồm bốn giai đoạn, mỗi giai đoạn có mục tiêu tâm lý riêng: tách người kia khỏi thế giới quen thuộc, đánh lạc hướng để tạo thích thú và bối rối, đẩy cảm xúc đến 'vách đứng', và cuối cùng là chinh phục. Thời gian và sự kiên nhẫn là chìa khóa.",
      keys: ["Quyến rũ là quá trình, không phải một hành động.", "Bốn giai đoạn: Phân tách → Đánh lạc hướng → Vách đứng → Chinh phục.", "Tôn trọng nhịp độ giúp phá vỡ phòng vệ và khiến người kia thật sự rung động."],
      qs: ["Vì sao sự vội vàng lại giết chết sự quyến rũ?", "Bạn có thấy cấu trúc bốn giai đoạn này trong các câu chuyện tình yêu hay chiến dịch quảng cáo mà bạn biết không?"],
      lens: "Cấu trúc này có thể đọc như một bản đồ của các kịch bản thao túng, và cũng như một bản đồ để bạn nhận ra mình đang ở đâu trong một mối quan hệ."
    },
    {
      id: "gd-1", group: "gd-1", kind: "phase", title: "Giai đoạn 1: Phân tách – khơi gợi sự quan tâm và mong muốn", match: "GIAI ĐOẠN 1",
      sum: "Mục tiêu: tách người kia ra khỏi thế giới khép kín hằng ngày của họ và lấp đầy tâm trí họ bằng hình ảnh của bạn. Gồm 8 bước: chọn đúng người, tiếp cận gián tiếp, gửi tín hiệu khó hiểu, tỏ ra đáng khao khát, tạo nhu cầu, ám chỉ, đi vào tâm hồn, và cám dỗ.",
      keys: ["Từ chú ý → quan tâm → khao khát.", "Với người dè dặt: tiếp cận chậm, làm bạn trước.", "Với người đang chán: dùng bí ẩn và kịch tính."],
      qs: ["Theo bạn, bước nào trong giai đoạn này quan trọng nhất?"]
    },
    {
      id: "c1", group: "gd-1", kind: "step", step: 1, title: "1. Chọn nạn nhân phù hợp", match: "1. CHỌN NẠN NHÂN",
      sum: "Mọi thứ phụ thuộc vào việc chọn đúng người. Người phù hợp là người có một khoảng trống mà bạn có thể lấp đầy và cũng thấy ở bạn điều gì đó lạ lẫm. Họ thường cô đơn, chán nản hoặc vừa trải qua biến cố. Người hoàn toàn hài lòng với cuộc sống rất khó bị quyến rũ. Hãy chọn người khiến bạn cảm thấy một sức căng tự nhiên, nhưng đừng chọn kẻ quá dễ dãi, vì chinh phục không có thử thách sẽ nhạt nhẽo.",
      keys: ["Tìm người có khoảng trống mà bạn lấp được.", "Sự khác biệt giữa hai người tạo nên sức căng hấp dẫn.", "Tránh người quá dễ hoặc người hoàn toàn mãn nguyện.", "Hành động 'chuẩn bị cho cuộc săn': quan sát trước khi tiếp cận."],
      qs: ["Áp dụng ngược: bạn đang có 'khoảng trống' nào mà người khác có thể nhắm vào?", "Trong kinh doanh, bước 'chọn đúng khách hàng' có giống bước này không?", "Vì sao người hạnh phúc trọn vẹn khó bị quyến rũ?"],
      lens: "Nhắm vào người đang tổn thương là đặc điểm của thao túng. Nhưng ý 'mang đến điều người kia thật sự thiếu' cũng là nền tảng của mọi mối quan hệ tốt và mọi sản phẩm tốt.",
      quiz: { q: "Theo chương 1, ai là người khó bị quyến rũ nhất?", opts: ["Người cô đơn", "Người vừa trải qua biến cố", "Người hoàn toàn hài lòng với cuộc sống", "Người đang chán nản"], a: 2, why: "Không có khoảng trống để lấp đầy thì sự quyến rũ không có chỗ bám." }
    },
    {
      id: "c2", group: "gd-1", kind: "step", step: 2, title: "2. Vờ tạo cảm giác an toàn – tiếp cận gián tiếp", match: "2. VỜ TẠO CẢM GIÁC AN TOÀN",
      sum: "Tiếp cận trực diện quá sớm sẽ khiến người kia dựng hàng rào phòng thủ. Hãy đến từ bên cạnh: trở thành bạn, người tâm giao, người không có vẻ đe dọa. Khi họ đã thả lỏng, bạn mới dần chuyển sang một thứ tình cảm khác. Đôi khi có thể tiếp cận qua một người trung gian hay một nhóm bạn chung.",
      keys: ["Làm bạn trước, để người kia hạ cảnh giác.", "Tránh để lộ ý đồ quá sớm.", "Tiếp cận qua người trung gian hoặc vòng xã giao chung.", "Khi thời cơ đến, sự chuyển đổi từ bạn sang người tình gây bất ngờ thú vị."],
      qs: ["Bạn nghĩ gì về chiến lược 'làm bạn trước' trong thực tế?", "Trong bán hàng, tiếp cận gián tiếp trông như thế nào?", "Làm sao nhận ra một tình bạn đang được 'dùng làm bình phong'?"],
      lens: "Có sự khác biệt giữa một tình bạn chân thành phát triển thành tình yêu và một tình bạn giả vờ để tiếp cận. Khác biệt nằm ở sự trung thực về ý định."
    },
    {
      id: "c3", group: "gd-1", kind: "step", step: 3, title: "3. Phát những tín hiệu khó hiểu", match: "3. PHÁT NHỮNG TÍN HIỆU",
      sum: "Khi đã có sự chú ý, hãy giữ nó bằng sự bí ẩn. Những tín hiệu trái ngược nhau (vừa dịu dàng vừa thô ráp, vừa ngây thơ vừa từng trải) khiến người kia không thể 'đóng hồ sơ' về bạn, họ phải tiếp tục nghĩ về bạn để giải mã. Sự rõ ràng và dễ đoán là kẻ thù của sự hấp dẫn.",
      keys: ["Bí ẩn giữ được sự chú ý lâu hơn vẻ đẹp.", "Pha trộn những nét tính cách đối lập.", "Để lộ một chút bí mật hoặc mặt tối.", "Đừng tiết lộ tất cả về mình."],
      qs: ["Có ai mà bạn 'không thể hiểu nổi' và vì vậy cứ nghĩ về họ mãi?", "Bí ẩn có thể đi quá xa đến mức gây khó chịu không?", "Bạn có nét đối lập nào trong tính cách mình có thể là điểm hấp dẫn?"],
      lens: "Sự phức tạp thật của con người vốn đã thú vị. Bạn không cần dựng lên bí ẩn giả; chỉ cần đừng vội phơi bày mọi thứ.",
      quiz: { q: "Vì sao tín hiệu trái ngược lại hấp dẫn?", opts: ["Vì người ta thích sự rõ ràng", "Vì người kia không thể phân loại bạn và phải tiếp tục nghĩ về bạn", "Vì nó làm bạn trông giàu có", "Vì nó khiến người khác sợ hãi"], a: 1, why: "Một câu đố chưa giải luôn chiếm chỗ trong tâm trí." }
    },
    {
      id: "c4", group: "gd-1", kind: "step", step: 4, title: "4. Tỏ ra là thứ mọi người muốn chiếm hữu – tạo thế tam giác", match: "4. TỎ RA LÀ THỨ",
      sum: "Con người muốn thứ mà người khác muốn. Một người được nhiều người theo đuổi trông có giá trị hơn. Hãy tạo ra tam giác: để người kia thấy bạn được người khác quan tâm, xây dựng danh tiếng, xuất hiện cùng những người hấp dẫn. Sự ghen tị và cạnh tranh khiến ham muốn bùng lên.",
      keys: ["Bằng chứng xã hội: được nhiều người muốn = có giá trị.", "Danh tiếng đi trước bạn.", "Tam giác tình cảm kích thích sự cạnh tranh.", "Đừng tỏ ra quá sẵn có."],
      qs: ["Hiệu ứng 'hàng đang hot' trong mua sắm có giống cơ chế này không?", "Bạn từng thấy ai hấp dẫn hơn chỉ vì người khác đang thích họ?", "Chơi trò tam giác trong một mối quan hệ thật thì hậu quả là gì?"],
      lens: "Đây là 'bằng chứng xã hội', một trong những nguyên tắc thuyết phục được nghiên cứu kỹ nhất. Trong tình cảm, cố tình gây ghen tuông thường làm mất lòng tin."
    },
    {
      id: "c5", group: "gd-1", kind: "step", step: 5, title: "5. Tạo nhu cầu – khơi gợi lo lắng và bất mãn", match: "5. TẠO NHU CẦU",
      sum: "Người hoàn toàn hài lòng thì không thể bị quyến rũ. Vì vậy, hãy khơi lên sự bất mãn: cho người kia thấy cuộc sống của họ thiếu phiêu lưu, thiếu lãng mạn, thiếu ý nghĩa. Khi vết thương đã mở, bạn xuất hiện như người có thể lấp đầy nó. Sự lo lắng và khao khát đi liền với nhau.",
      keys: ["Gợi ra khoảng trống: 'cuộc sống của bạn đang thiếu điều gì đó'.", "Bạn trở thành lời giải cho chính vấn đề bạn khơi lên.", "Ám chỉ tinh tế hiệu quả hơn chỉ trích thẳng."],
      qs: ["Quảng cáo đã làm điều này với bạn như thế nào? Nêu một ví dụ cụ thể.", "Có khác biệt gì giữa giúp ai nhận ra điều họ thật sự muốn và cố tình khiến họ bất mãn?", "Bạn có đang bất mãn vì một nhu cầu do người khác tạo ra không?"],
      lens: "Đây là chiến thuật cổ điển của tiếp thị và cũng là của kẻ thao túng. Câu hỏi tự vệ hữu ích: 'Mình cảm thấy thiếu điều này từ trước, hay từ khi gặp người/sản phẩm này?'",
      quiz: { q: "Chiến lược của chương 5 là gì?", opts: ["Làm người kia hoàn toàn mãn nguyện", "Khơi lên sự bất mãn rồi xuất hiện như lời giải", "Tránh mọi cảm xúc tiêu cực", "Tặng quà đắt tiền"], a: 1, why: "Nhu cầu phải được tạo ra trước, rồi người quyến rũ mới có chỗ để lấp đầy." }
    },
    {
      id: "c6", group: "gd-1", kind: "step", step: 6, title: "6. Làm chủ nghệ thuật tác động", match: "6. LÀM CHỦ NGHỆ THUẬT",
      sum: "Nói thẳng thì dễ bị chống cự; ám chỉ thì lọt vào tiềm thức. Hãy gieo ý tưởng qua những lời nói bâng quơ, ánh mắt, cử chỉ, món quà mang ý nghĩa ngầm. Người kia sẽ tưởng rằng ý nghĩ ấy là của chính họ. Sự ám chỉ hoạt động trong vùng mơ hồ giữa lời nói và im lặng.",
      keys: ["Gieo ý tưởng gián tiếp để tránh sự kháng cự.", "Ánh mắt và cử chỉ nói nhiều hơn lời.", "Để người kia tự 'phát hiện' ra ý tưởng.", "Lời nói hai nghĩa tạo khoảng trống cho tưởng tượng."],
      qs: ["Bạn có nhận ra lần nào mình bị 'gieo' ý tưởng mà tưởng đó là ý mình không?", "Ám chỉ có thể dùng thế nào trong giáo dục hay giao tiếp ở công sở?", "Vì sao con người tin vào kết luận tự mình rút ra hơn là điều được bảo?"],
      lens: "Tâm lý học xác nhận người ta tin những kết luận tự rút ra hơn. Đây là kỹ năng giao tiếp mạnh, và chính vì mạnh nên cần dùng có trách nhiệm."
    },
    {
      id: "c7", group: "gd-1", kind: "step", step: 7, title: "7. Đi vào tâm hồn", match: "7. ĐI VÀO TÂM HỒN",
      sum: "Hầu hết mọi người khép kín trong thế giới riêng và bướng bỉnh. Cách để bước vào là chiều theo tâm trạng của họ, phản chiếu cảm xúc của họ, chơi theo luật của họ. Khi bạn trở thành tấm gương, họ hạ phòng thủ và cảm thấy được thấu hiểu. Chỉ khi đã ở bên trong, bạn mới bắt đầu dẫn dắt.",
      keys: ["Phản chiếu tâm trạng và giá trị của người kia.", "Chiều theo trước, dẫn dắt sau.", "Cảm giác được thấu hiểu là liều thuốc mê mạnh.", "Hãy để họ thấy giá trị của chính họ qua bạn."],
      qs: ["Lần gần nhất bạn cảm thấy 'được hiểu' là khi nào? Người kia đã làm gì?", "Phản chiếu khác gì với mất bản sắc?", "Kỹ thuật này có thể giúp bạn hòa giải một mâu thuẫn không?"],
      lens: "Đồng cảm thật và phản chiếu có tính toán trông giống nhau bên ngoài. Điểm khác là động cơ, và theo thời gian người kia thường cảm nhận được động cơ."
    },
    {
      id: "c8", group: "gd-1", kind: "step", step: 8, title: "8. Tạo cám dỗ", match: "8. TẠO CÁM DỖ",
      sum: "Lôi người kia vào cuộc quyến rũ bằng một cám dỗ không thể cưỡng lại: hứa hẹn một niềm vui, một cuộc phiêu lưu, một điều cấm kỵ. Hãy tìm điểm yếu, điều họ khao khát mà chưa dám làm, rồi cho họ thấy rằng bạn là chìa khóa. Đừng thỏa mãn ngay; cám dỗ sống bằng sự trì hoãn.",
      keys: ["Tìm đúng điểm yếu, ước muốn bị kìm nén của người kia.", "Hứa hẹn ngầm, đừng trao trọn ngay.", "Sự trì hoãn làm cám dỗ mạnh hơn.", "Giúp người kia vượt qua cảm giác tội lỗi."],
      qs: ["Cám dỗ nào trong đời bạn mạnh nhất vì nó bị trì hoãn?", "Cách các nền tảng giải trí giữ chân bạn có giống chương này không?", "Đâu là ranh giới giữa gợi mở một trải nghiệm mới và dụ dỗ?"],
      lens: "Hiểu cơ chế cám dỗ là công cụ tự chủ tốt: biết được 'mồi' trông như thế nào giúp bạn chọn có cắn câu hay không."
    },
    {
      id: "gd-2", group: "gd-2", kind: "phase", title: "Giai đoạn 2: Đánh lạc hướng – tạo thích thú và khó hiểu", match: "GIAI ĐOẠN 2",
      sum: "Khi người kia đã quan tâm, cần đẩy họ đi xa hơn đến mức không thể quay lại. Mục tiêu: tạo niềm vui xen lẫn bối rối, giữ họ trong trạng thái hồi hộp, dùng lời nói, chi tiết, sự vắng mặt, sự yếu đuối có chủ ý, ảo ảnh và sự cô lập (bước 9 đến 15).",
      keys: ["Bất ngờ và hồi hộp giữ người kia không kịp suy nghĩ.", "Cảm xúc thay thế lý trí.", "Đưa người kia dần ra khỏi vùng an toàn."],
      qs: ["Vì sao sự bối rối lại làm người ta dễ bị dẫn dắt hơn?"]
    },
    {
      id: "c9", group: "gd-2", kind: "step", step: 9, title: "9. Làm họ hồi hộp – tiếp theo sẽ là gì?", match: "9. LÀM HỌ HỒI HỘP",
      sum: "Khoảnh khắc người kia đoán được bước tiếp theo của bạn là lúc sức hút bắt đầu tan. Hãy giữ họ trong trạng thái hồi hộp: những bất ngờ, những thay đổi đột ngột, những chuyến đi bất chợt. Casanova là bậc thầy về điều này. Sự bất ngờ khiến người kia cảm thấy cuộc sống bên bạn thú vị hơn cuộc sống thường ngày.",
      keys: ["Sự dễ đoán giết chết sự hấp dẫn.", "Bất ngờ được tính toán kỹ.", "Mỗi bất ngờ là một cơ hội để tiến thêm một bước.", "Duy trì cảm giác 'phiêu lưu'."],
      qs: ["Điều bất ngờ dễ thương nhất mà ai đó từng làm cho bạn là gì?", "Trong các mối quan hệ lâu dài, làm sao giữ được yếu tố bất ngờ?", "Có khi nào bất ngờ làm bạn khó chịu thay vì thích thú?"],
      lens: "Đây là một bài học hữu ích cho các cặp đôi lâu năm: sự mới mẻ nuôi dưỡng hứng thú. Không cần thao túng, chỉ cần chủ động làm mới.",
      quiz: { q: "Theo chương 9, khoảnh khắc nào khiến sức hút bắt đầu tan?", opts: ["Khi bạn tặng quà", "Khi người kia đoán được bước tiếp theo của bạn", "Khi bạn vắng mặt", "Khi bạn nói nhiều"], a: 1, why: "Sự dễ đoán biến bạn thành một phần của đời thường." }
    },
    {
      id: "c10", group: "gd-2", kind: "step", step: 10, title: "10. Dùng sức mạnh hủy hoại của lời nói để gây mơ hồ", match: "10. DÙNG SỨC MẠNH",
      sum: "Ngôn từ có thể làm người ta say. Hãy nói với cảm xúc chứ không phải lý trí: tâng bốc, hứa hẹn mơ hồ, nói về họ, dùng ngôn ngữ gợi hình. Đừng tranh luận, đừng nói về bản thân quá nhiều. Viết thư cũng là công cụ mạnh vì người ta đọc lại nhiều lần. Trong chính trị, những lời hùng biện đánh vào cảm xúc có sức lay động đám đông.",
      keys: ["Nói với cảm xúc, không nói với lý trí.", "Lời nói nên mơ hồ đủ để người kia tự điền vào.", "Tâng bốc khéo léo, đúng điểm người kia tự ti.", "Thư từ là vũ khí lâu dài."],
      qs: ["Câu nói nào từng làm bạn rung động mạnh? Vì sao nó hiệu quả?", "Hùng biện chính trị hiện nay có dùng 'ngôn ngữ say' này không?", "Làm sao phân biệt lời khen chân thành với tâng bốc có chủ đích?"],
      lens: "Ngôn từ cảm xúc là nền tảng của văn chương và diễn thuyết. Cảnh báo: khi lời nói càng mơ hồ và đẹp đẽ, hãy càng hỏi 'cụ thể là gì?'"
    },
    {
      id: "c11", group: "gd-2", kind: "step", step: 11, title: "11. Để tâm đến tiểu tiết", match: "11. ĐỂ TÂM ĐẾN",
      sum: "Lời nói hoa mỹ có thể khiến người ta nghi ngờ, còn những chi tiết nhỏ thì đi thẳng vào cảm xúc: một món quà đúng ý, trang phục chu đáo, một nghi thức nhỏ, sự chú ý đến khẩu vị của người kia. Chi tiết cho thấy bạn đã dành tâm trí cho họ. Người quý tộc thời Heian (Nhật Bản) là ví dụ về văn hóa coi trọng từng nét thư pháp, từng mùi hương.",
      keys: ["Chi tiết tác động đến giác quan và cảm xúc trực tiếp.", "Quà tặng có ý nghĩa quan trọng hơn quà đắt tiền.", "Chi tiết giúp người kia sa vào khoảnh khắc hiện tại.", "Sự chu đáo cho thấy bạn thật sự để ý."],
      qs: ["Chi tiết nhỏ nào từng khiến bạn cảm động hơn cả một món quà lớn?", "Áp dụng chương này vào dịch vụ khách hàng sẽ như thế nào?", "Bạn có thể làm một chi tiết nhỏ nào cho người thân trong tuần này?"],
      lens: "Đây là một trong những chương dễ áp dụng tích cực nhất: sự chú tâm đến chi tiết là ngôn ngữ của quan tâm."
    },
    {
      id: "c12", group: "gd-2", kind: "step", step: 12, title: "12. Thơ hóa sự hiện diện của bạn", match: "12. THƠ HÓA",
      sum: "Khi vắng mặt, bạn có thể trở nên mạnh mẽ hơn khi có mặt. Hãy để người kia nghĩ về bạn: biến mất đúng lúc, gắn mình với những hình ảnh đẹp, những kỷ niệm thi vị. Stendhal gọi đây là 'kết tinh': khi xa nhau, người yêu tự tô vẽ người kia bằng mọi điều tốt đẹp. Đừng để mình trở nên quen thuộc và nhàm chán.",
      keys: ["Vắng mặt đúng lúc kích thích tưởng tượng.", "Gắn bản thân với biểu tượng và kỷ niệm đẹp.", "Sự 'kết tinh' của Stendhal: người kia tự lý tưởng hóa bạn.", "Tránh quá quen thuộc."],
      qs: ["Bạn có từng lý tưởng hóa ai đó khi họ ở xa không?", "Trong thời đại nhắn tin liên tục, 'vắng mặt' còn khả thi không?", "Vì sao sự quen thuộc có thể làm phai đi sức hút?"],
      lens: "Lý tưởng hóa là một phần của yêu đương, nhưng mối quan hệ bền vững phải sống được qua lúc người kia thấy mình một cách chân thật."
    },
    {
      id: "c13", group: "gd-2", kind: "step", step: 13, title: "13. Tỏ ra yếu ớt bằng sự mong manh có chủ ý", match: "13. TỎ RA YẾU",
      sum: "Quá nhiều sự điều khiển sẽ làm người kia nghi ngờ. Hãy bộc lộ một chút yếu đuối, ngượng ngùng, xúc động; cho thấy chính bạn cũng bị cuốn theo. Sự mong manh làm người kia cảm thấy an toàn và có quyền lực, và họ hạ phòng thủ. Đồng thời nó cho thấy bạn là con người, không phải kẻ săn mồi lạnh lùng.",
      keys: ["Yếu đuối có chủ ý làm giảm nghi ngờ.", "Cho thấy bạn cũng bị cảm xúc chi phối.", "Người kia cảm thấy mình có quyền lực và an toàn.", "Đỏ mặt, ngập ngừng có thể quyến rũ hơn sự hoàn hảo."],
      qs: ["Vì sao chúng ta thấy những người hơi vụng về lại đáng yêu?", "Bộc lộ điểm yếu thật và 'diễn' điểm yếu khác nhau ra sao?", "Bạn có dám cho người khác thấy điểm yếu của mình không?"],
      lens: "Nghiên cứu về 'hiệu ứng vụng về' (pratfall effect) cho thấy một chút sai sót khiến người có năng lực đáng mến hơn. Sự dễ tổn thương thật là nền tảng của gắn kết."
    },
    {
      id: "c14", group: "gd-2", kind: "step", step: 14, title: "14. Xóa bỏ ranh giới ước muốn và hiện thực – một ảo giác hoàn hảo", match: "14. XÓA BỎ RANH GIỚI",
      sum: "Ai cũng thất vọng phần nào với hiện thực. Hãy cho người kia một ảo ảnh hoàn hảo: hiện thực hóa những tưởng tượng của họ, đóng đúng vai mà họ mơ thấy. Câu chuyện về điệp viên Shi Pei Pu và nhà ngoại giao Bernard Boursicot cho thấy ảo ảnh có thể mạnh đến mức che lấp cả sự thật hiển nhiên. Bạn càng tạo ra được một thế giới tưởng tượng hoàn chỉnh, người kia càng chìm sâu.",
      keys: ["Con người khao khát được sống trong giấc mơ của mình.", "Đóng vai theo đúng tưởng tượng của người kia.", "Ảo ảnh có thể mạnh hơn bằng chứng.", "Dàn dựng bối cảnh như một vở kịch."],
      qs: ["Câu chuyện Shi Pei Pu – Boursicot nói gì về sức mạnh của niềm tin?", "Chúng ta có tự lừa mình trong tình yêu không?", "Ngành giải trí và du lịch bán 'ảo giác hoàn hảo' như thế nào?"],
      lens: "Ảo giác hoàn hảo có thể là món quà (một vở kịch, một kỳ nghỉ) hoặc một cái bẫy (lừa đảo tình cảm). Điểm khác biệt là người kia có biết và đồng ý tham gia hay không.",
      quiz: { q: "Bài học từ câu chuyện Shi Pei Pu – Boursicot là gì?", opts: ["Ngoại giao luôn trung thực", "Ảo ảnh đủ mạnh có thể che lấp cả sự thật hiển nhiên", "Gián điệp không bao giờ thành công", "Tình yêu luôn sáng suốt"], a: 1, why: "Khi người ta muốn tin vào giấc mơ, họ sẽ bỏ qua bằng chứng trái ngược." }
    },
    {
      id: "c15", group: "gd-2", kind: "step", step: 15, title: "15. Cô lập nạn nhân", match: "15. CÔ LẬP",
      sum: "Người bị cô lập trở nên yếu ớt. Hãy dần tách người kia khỏi bạn bè, gia đình, thói quen, những thứ khiến họ cảm thấy an toàn và tỉnh táo. Đưa họ đến những nơi xa lạ, cho họ thấy rằng thế giới cũ thật tẻ nhạt. Khi chỉ còn bạn bên cạnh, ảnh hưởng của bạn là tuyệt đối.",
      keys: ["Tách khỏi môi trường quen thuộc làm suy yếu phòng vệ.", "Du lịch và nơi chốn mới giúp quá trình nhanh hơn.", "Biến bạn thành điểm tựa duy nhất.", "Gieo nghi ngờ về những ảnh hưởng cũ."],
      qs: ["Đây là một trong những dấu hiệu rõ nhất của quan hệ kiểm soát. Bạn có nhận ra nó trong câu chuyện nào quanh mình không?", "Vì sao những giáo phái và tổ chức đa cấp đều dùng chiến thuật này?", "Làm sao để giữ được 'mạng lưới an toàn' của mình khi đang yêu?"],
      lens: "Cô lập là dấu hiệu cảnh báo kinh điển của bạo hành tình cảm và các nhóm thao túng. Nếu ai đó dần khiến bạn xa bạn bè và gia đình, đó là lúc cần dừng lại và nói chuyện với người bạn tin tưởng.",
      quiz: { q: "Trong đời thực, chiến thuật cô lập là dấu hiệu của điều gì?", opts: ["Một tình yêu lãng mạn lành mạnh", "Quan hệ kiểm soát và thao túng", "Sự độc lập", "Tình bạn bền vững"], a: 1, why: "Tách một người khỏi mạng lưới hỗ trợ là kỹ thuật phổ biến của sự kiểm soát." }
    },
    {
      id: "gd-3", group: "gd-3", kind: "phase", title: "Giai đoạn 3: Vách đứng – gây ấn tượng mạnh bằng những biện pháp đặc biệt", match: "GIAI ĐOẠN 3",
      sum: "Người kia đã bị cuốn hút, nhưng cần đẩy cảm xúc lên cao trào. Giai đoạn này dùng các biện pháp mạnh: chứng tỏ bản thân, đưa người kia về trạng thái trẻ thơ, khơi dậy điều cấm kỵ, dùng mồi tinh thần, và pha trộn khoái cảm với đau đớn (bước 16 đến 20).",
      keys: ["Cảm xúc phải được đẩy đến 'vách đứng'.", "Những biện pháp mạnh tạo ra sự gắn kết sâu.", "Mỗi bước làm người kia mất thêm sự kiểm soát."],
      qs: ["Vì sao cảm xúc cực đoan lại tạo ra gắn kết mạnh?"]
    },
    {
      id: "c16", group: "gd-3", kind: "step", step: 16, title: "16. Tự chứng tỏ mình", match: "16. TỰ CHỨNG TỎ",
      sum: "Đến một lúc, người kia sẽ nghi ngờ: bạn có thật lòng không? Lúc đó lời nói không đủ, cần hành động. Một hành động hào hiệp, một sự hy sinh, một nỗ lực vượt mức bình thường sẽ xóa tan nghi ngờ. Câu chuyện Marion de l'Orme, Ngài Lancelot và những ví dụ khác cho thấy hành động đúng lúc có sức nặng hơn ngàn lời thề.",
      keys: ["Hành động chứng minh điều lời nói không thể.", "Hy sinh có tính biểu tượng có sức mạnh lớn.", "Chọn đúng thời điểm khi người kia đang nghi ngờ.", "Đừng chứng tỏ quá dễ dàng; sự khó khăn tạo giá trị."],
      qs: ["Hành động nào từng thuyết phục bạn rằng ai đó thật lòng?", "Sự hy sinh 'có tính toán' có giá trị không?", "Trong công việc, khi nào bạn cần chứng minh bằng hành động thay vì lời hứa?"],
      lens: "Hành động nhất quán theo thời gian mới là bằng chứng thật. Một cử chỉ hào hiệp đơn lẻ có thể chỉ là màn trình diễn."
    },
    {
      id: "c17", group: "gd-3", kind: "step", step: 17, title: "17. Tạo hiệu ứng hồi tưởng", match: "17. TẠO HIỆU ỨNG",
      sum: "Người lớn mang theo những dấu ấn và khao khát từ thời thơ ấu. Khi bạn đánh thức những ký ức ấy, đóng vai người cha, người mẹ, người anh, hoặc trả lại cho họ sự vô tư của trẻ con, người kia sẽ trở về trạng thái dễ tổn thương và gắn bó sâu sắc. Ví dụ: Victor Hugo và người tình gợi nhớ mẹ, Chateaubriand và hình bóng tưởng tượng thời niên thiếu.",
      keys: ["Bốn dạng: hồi tưởng về tình mẫu tử, tình yêu thời thơ ấu, hình ảnh người cha/mẹ lý tưởng, và tự do vui chơi.", "Lắng nghe người kia kể chuyện tuổi thơ để hiểu họ.", "Trạng thái trẻ thơ làm người lớn buông bỏ phòng thủ."],
      qs: ["Tuổi thơ ảnh hưởng thế nào đến kiểu người mà bạn bị thu hút?", "Freud có lý không khi cho rằng chúng ta tìm lại cha mẹ trong người yêu?", "Bạn có kỷ niệm thơ ấu nào mà một người có thể 'chạm' vào để làm bạn xúc động?"],
      lens: "Tâm lý học gắn bó (attachment theory) có nhiều điểm gần với chương này. Hiểu kiểu gắn bó của mình là cách tốt để chọn mối quan hệ lành mạnh hơn."
    },
    {
      id: "c18", group: "gd-3", kind: "step", step: 18, title: "18. Khơi dậy mong muốn vượt rào và cấm kỵ", match: "18. KHƠI DẬY",
      sum: "Xã hội đặt ra giới hạn, và con người luôn tò mò về những gì bên kia giới hạn. Hãy cho người kia cảm giác được vượt rào: một mối quan hệ bị cấm đoán, một trải nghiệm táo bạo, một phần đen tối trong họ được giải phóng. Rào cản càng lớn, khao khát càng mạnh.",
      keys: ["Điều bị cấm luôn hấp dẫn hơn.", "Rào cản xã hội làm mối quan hệ kịch tính hơn.", "Giúp người kia khám phá phần bị kìm nén của họ.", "Cẩn trọng: đi quá xa có thể gây sợ hãi."],
      qs: ["Vì sao 'Romeo và Juliet' lại là câu chuyện tình bất hủ?", "Hiệu ứng 'trái cấm' xuất hiện ở đâu trong cuộc sống của bạn?", "Có khi nào sự cấm đoán của gia đình làm bạn muốn điều đó hơn?"],
      lens: "Hiệu ứng phản kháng tâm lý (reactance) là có thật: cấm đoán làm tăng ham muốn. Nhận ra điều này giúp bạn tự hỏi mình muốn điều gì đó thật, hay chỉ muốn vì nó bị cấm."
    },
    {
      id: "c19", group: "gd-3", kind: "step", step: 19, title: "19. Sử dụng những con mồi tinh thần", match: "19. SỬ DỤNG NHỮNG",
      sum: "Người ta có thể ngần ngại trước ham muốn thể xác, nhưng dễ dàng mở lòng khi được dẫn vào một trải nghiệm tinh thần: nghệ thuật, tôn giáo, triết học, vũ trụ. Hãy gắn cuộc quyến rũ với điều gì đó cao cả, thiêng liêng; người kia sẽ thấy mình đang trải qua điều sâu sắc chứ không phải sự cám dỗ tầm thường. Khi tâm hồn bay bổng, phòng vệ thể xác cũng tan đi.",
      keys: ["Che phủ ham muốn bằng sự thăng hoa tinh thần.", "Nghệ thuật, thi ca, triết học, định mệnh là những 'mồi' hiệu quả.", "Cảm giác 'định mệnh' khiến người kia bỏ qua lý trí."],
      qs: ["Âm nhạc, nghệ thuật có vai trò gì trong những lần bạn rung động?", "Vì sao những kẻ lừa đảo hay dùng ngôn ngữ tâm linh?", "Ý niệm 'định mệnh' trong tình yêu giúp hay hại chúng ta?"],
      lens: "Chia sẻ đời sống tinh thần là một trong những kết nối đẹp nhất giữa hai người. Hãy cảnh giác khi sự thiêng liêng được dùng để biện minh cho sự phục tùng."
    },
    {
      id: "c20", group: "gd-3", kind: "step", step: 20, title: "20. Sự kết hợp giữa thỏa mãn và sự đau đớn", match: "20. SỰ KẾT HỢP",
      sum: "Sự dễ chịu kéo dài sẽ thành nhàm chán. Để đẩy cảm xúc lên cao, hãy xen lẫn đau đớn và khoái cảm: gây ra xung đột, ghen tuông, khoảng cách, rồi hòa giải nồng nhiệt. Sự tương phản làm khoái cảm mãnh liệt hơn. Người kia bị cuốn vào vòng xoáy cảm xúc và ngày càng phụ thuộc.",
      keys: ["Tương phản làm cảm xúc mạnh hơn.", "Hòa giải sau xung đột tạo gắn kết sâu.", "Cảm giác tội lỗi và tha thứ là công cụ.", "Vòng xoáy cảm xúc tạo sự phụ thuộc."],
      qs: ["Vì sao những mối tình 'sóng gió' thường được nhớ lâu?", "Đây có phải mô tả của 'liên kết sang chấn' (trauma bonding) không?", "Mối quan hệ lành mạnh có cần xung đột để giữ lửa không?"],
      lens: "Chu kỳ đau đớn – hòa giải chính là cơ chế của trauma bonding trong các mối quan hệ bạo hành. Đây là chương nên được đọc như một lời cảnh báo.",
      quiz: { q: "Chu kỳ 'đau đớn – hòa giải' trong đời thực thường được gọi là gì?", opts: ["Tình yêu lý tưởng", "Liên kết sang chấn (trauma bonding)", "Hội chứng tuổi thơ", "Sự kết tinh"], a: 1, why: "Sự luân phiên tổn thương và hòa giải tạo ra gắn kết khó dứt, thường gặp trong quan hệ độc hại." }
    },
    {
      id: "gd-4", group: "gd-4", kind: "phase", title: "Giai đoạn 4: Nghệ thuật chinh phục và duy trì tình cảm", match: "GIAI ĐOẠN 4",
      sum: "Bước cuối: để người kia tự ngã vào vòng tay bạn, dùng sức hút thể xác, hành động táo bạo đúng lúc, và cẩn trọng với những gì đến sau (bước 21 đến 24).",
      keys: ["Để người kia cảm thấy chính họ là người theo đuổi.", "Hành động dứt khoát ở cao trào.", "Quyến rũ không kết thúc ở chinh phục."],
      qs: ["Theo bạn, giai đoạn nào khó nhất trong cả quá trình?"]
    },
    {
      id: "c21", group: "gd-4", kind: "step", step: 21, title: "21. Cho họ cơ hội thua – kẻ theo đuổi sẽ bị theo đuổi", match: "21. CHO HỌ CƠ HỘI",
      sum: "Nếu người kia cảm thấy bị ép buộc, họ sẽ hối hận. Vì thế, đến lúc này hãy rút lui: lạnh nhạt hơn một chút, tạo khoảng cách, để họ sợ mất bạn. Khi đó, chính họ sẽ chủ động tiến tới. Cảm giác 'mình đã lựa chọn' khiến họ gắn bó hơn và không oán trách bạn sau này.",
      keys: ["Rút lui đúng lúc khiến người kia chủ động tiến tới.", "Nỗi sợ mất mát là động lực mạnh.", "Người kia cần cảm thấy mình tự nguyện.", "Đảo vai: kẻ săn trở thành con mồi."],
      qs: ["Vì sao khi ai đó rút lui, chúng ta lại muốn họ hơn?", "Chiến thuật này có phải là 'chơi trò khó với tới' không?", "Cảm giác tự nguyện quan trọng thế nào trong mọi quyết định của bạn?"],
      lens: "Sự đồng thuận và tự nguyện là điều thiết yếu. Chiến thuật rút lui có thể giúp người kia tự quyết, nhưng nếu dùng để gây lo âu kéo dài thì đó là thao túng."
    },
    {
      id: "c22", group: "gd-4", kind: "step", step: 22, title: "22. Cám dỗ thể xác", match: "22. CÁM DỖ THỂ XÁC",
      sum: "Những người có đầu óc hoạt động liên tục rất khó buông thả. Hãy làm dịu tâm trí họ: tạo không khí thư giãn, kích thích giác quan, để cơ thể dẫn dắt. Ánh mắt, sự chạm nhẹ, nhịp điệu, sự gần gũi tạo ra một trạng thái say sưa mà ở đó lý trí tạm lui.",
      keys: ["Làm dịu tâm trí để cơ thể lên tiếng.", "Bầu không khí và giác quan là công cụ.", "Sự tự nhiên và tự tin quan trọng hơn kỹ thuật.", "Tốc độ chậm và nhịp nhàng."],
      qs: ["Vì sao những người hay suy nghĩ khó thư giãn trong tình cảm?", "Môi trường và không khí ảnh hưởng đến cảm xúc của bạn ra sao?", "Ở đây sự đồng thuận rõ ràng có vai trò gì?"],
      lens: "Mọi sự gần gũi thể xác cần có sự đồng thuận rõ ràng và tỉnh táo. Ý tưởng 'làm người kia mất lý trí' là vùng cần đặc biệt cẩn trọng về đạo đức và pháp lý."
    },
    {
      id: "c23", group: "gd-4", kind: "step", step: 23, title: "23. Làm chủ nghệ thuật tấn công táo bạo", match: "23. LÀM CHỦ NGHỆ THUẬT",
      sum: "Khi thời điểm chín muồi, sự do dự sẽ phá hỏng mọi thứ. Một hành động táo bạo, dứt khoát, tự tin cho thấy bạn bị cuốn đi bởi cảm xúc và giải thoát người kia khỏi trách nhiệm lựa chọn. Người quyến rũ phải đọc được tín hiệu và chọn đúng khoảnh khắc.",
      keys: ["Do dự giết chết khoảnh khắc.", "Táo bạo cho thấy đam mê thật.", "Đọc tín hiệu để chọn đúng thời điểm.", "Tự tin là điều hấp dẫn nhất."],
      qs: ["Có khi nào bạn bỏ lỡ một cơ hội chỉ vì do dự?", "Táo bạo khác liều lĩnh ở điểm nào?", "Bài học này áp dụng thế nào vào sự nghiệp?"],
      lens: "Trong công việc và cuộc sống, hành động dứt khoát đúng lúc là kỹ năng quý. Trong tình cảm, sự táo bạo luôn phải đi kèm việc lắng nghe và tôn trọng câu trả lời 'không'."
    },
    {
      id: "c24", group: "gd-4", kind: "step", step: 24, title: "24. Thận trọng với hậu quả", match: "24. THẬN TRỌNG",
      sum: "Sau khi chinh phục, nguy cơ lớn nhất là sự vỡ mộng: ảo ảnh tan, sự quen thuộc thay cho bí ẩn. Greene nêu các cạm bẫy (mệt mỏi, cạn bí ẩn, quá xem nhẹ người kia...) và hai lối đi: hoặc tiếp tục quyến rũ lại bằng sự mới mẻ, hoặc kết thúc nhanh gọn. Các câu chuyện: Belleroche, vua Charles II, Duke Ellington, Frieda von Richthofen và D.H. Lawrence, Ninon de l'Enclos, Napoleon trở về từ Elba.",
      keys: ["Vỡ mộng là kẻ thù sau chinh phục.", "Duy trì quyến rũ bằng sự làm mới liên tục.", "Nếu kết thúc, hãy kết thúc gọn gàng.", "Sự quyến rũ thật sự là một vòng lặp, không phải đích đến."],
      qs: ["Điều gì giữ lửa cho những cặp đôi lâu năm mà bạn biết?", "Chia tay 'nhanh gọn' có phải là cách tử tế nhất?", "Sau khi đọc toàn bộ Phần II, bạn nghĩ gì về quyến rũ: nghệ thuật hay thao túng?"],
      lens: "Đây là chương mở ra hướng tích cực nhất của Phần II: tình cảm bền vững cần được 'quyến rũ lại' mỗi ngày bằng sự chú tâm, mới mẻ và tôn trọng.",
      quiz: { q: "Theo chương 24, nguy cơ lớn nhất sau khi chinh phục là gì?", opts: ["Bị người khác ghen ghét", "Sự vỡ mộng khi bí ẩn và ảo ảnh tan đi", "Thiếu tiền", "Bị lộ bí mật"], a: 1, why: "Khi sự quen thuộc thay thế bí ẩn, sức hút phai dần nếu không được làm mới." }
    },
    {
      id: "phu-luc-a", group: "phu-luc", kind: "appendix", title: "Phụ lục A: Môi trường quyến rũ / thời gian quyến rũ", match: "PHỤ LỤC A",
      sum: "Không gian và thời gian có thể làm thay đổi con người. Những nơi lộng lẫy, mang tính lễ hội, tách biệt khỏi đời thường giúp người kia buông lỏng và trở thành một người khác. Lễ hội, kỳ nghỉ, đêm hội hóa trang là những 'thời gian quyến rũ'. Các ví dụ: những không gian vui chơi, câu lạc bộ, lễ hội hóa trang Venice.",
      keys: ["Môi trường lễ hội làm tạm ngưng quy tắc thường ngày.", "Thời gian được 'kéo giãn' bằng những khoảnh khắc khó quên.", "Niềm vui có tính lan truyền."],
      qs: ["Nơi nào khiến bạn cảm thấy mình 'là một người khác'?", "Các trung tâm thương mại, sòng bạc, khu du lịch thiết kế không gian như thế nào để giữ chân bạn?"],
      lens: "Thiết kế trải nghiệm (từ quán cà phê đến công viên giải trí) dựa nhiều trên ý tưởng này. Biết nó giúp bạn tận hưởng mà vẫn tỉnh táo."
    },
    {
      id: "phu-luc-b", group: "phu-luc", kind: "appendix", title: "Phụ lục B: Cám dỗ nhẹ nhàng – bán bất cứ thứ gì cho công chúng", match: "PHỤ LỤC B",
      sum: "Bạn càng ít tỏ ra đang bán, càng bán được nhiều. 'Quyến rũ nhẹ nhàng' là tạo ra tin tức, sự kiện, câu chuyện để công chúng tự tìm đến. Các ví dụ: chiến dịch hình ảnh của Andrew Jackson, Edward Bernays dàn dựng 'ngọn đuốc tự do' trong lễ Phục sinh 1929, chiến dịch của Ronald Reagan năm 1984, và những màn quảng bá phim của Harry Reichenbach.",
      keys: ["Tiếp cận gián tiếp: tin tức và sự kiện thay cho quảng cáo lộ liễu.", "Bán cảm xúc và hình ảnh, không bán lý lẽ.", "Tạo tranh cãi để giữ sự chú ý.", "Pha trộn thực tế và hư cấu."],
      qs: ["Gần đây bạn có 'bị quyến rũ nhẹ nhàng' bởi một chiến dịch truyền thông nào không?", "Chiến dịch 'Ngọn đuốc tự do' của Bernays dạy gì về sức mạnh của biểu tượng?", "Làm sao để là người tiêu dùng tỉnh táo trong thời đại 'quyến rũ nhẹ nhàng'?"],
      lens: "Bernays được xem là cha đẻ của ngành quan hệ công chúng, và chiến dịch của ông giúp bán thuốc lá cho phụ nữ, với hậu quả sức khỏe rất lớn. Đây là ví dụ rõ về việc kỹ thuật quyến rũ có thể phục vụ cả mục đích tốt lẫn xấu.",
      quiz: { q: "Nguyên tắc cốt lõi của 'cám dỗ nhẹ nhàng' là gì?", opts: ["Quảng cáo càng nhiều càng tốt", "Càng ít tỏ ra đang bán thì càng hiệu quả", "Giảm giá liên tục", "Nói thật mọi nhược điểm"], a: 1, why: "Sự gián tiếp tránh được nghi ngờ của công chúng." }
    }
  ],
  // Trắc nghiệm vui: bạn gần với kiểu người quyến rũ nào?
  typeQuiz: [
    { q: "Ở một bữa tiệc, bạn thường…", opts: [["Thu hút ánh nhìn ngay khi bước vào", "siren"], ["Hỏi han và lắng nghe người khác kể chuyện", "charmer"], ["Đứng ở góc, bí ẩn và hơi xa cách", "star"], ["Bày trò vui, cư xử hồn nhiên như trẻ con", "natural"]] },
    { q: "Điều người khác hay khen ở bạn nhất là…", opts: [["Phong cách khác biệt, không giống ai", "dandy"], ["Niềm tin và năng lượng truyền cảm hứng", "charismatic"], ["Hiểu được điều họ mơ ước", "ideal-lover"], ["Sự đam mê, nói lời nào cũng say", "rake"]] },
    { q: "Khi thích ai đó, bạn có xu hướng…", opts: [["Lúc gần lúc xa, để họ phải đoán", "coquette"], ["Theo đuổi mãnh liệt, không giấu cảm xúc", "rake"], ["Chuẩn bị những chi tiết lãng mạn đúng ý họ", "ideal-lover"], ["Làm họ thấy thoải mái và được tôn trọng", "charmer"]] },
    { q: "Trong nhóm làm việc, bạn thường là…", opts: [["Người dẫn dắt với tầm nhìn rõ ràng", "charismatic"], ["Gương mặt đại diện, người được chú ý", "star"], ["Người phá cách, ý tưởng lạ", "dandy"], ["Người làm không khí vui vẻ", "natural"]] },
    { q: "Điều bạn sợ nhất trong một mối quan hệ là…", opts: [["Trở nên nhàm chán, quá quen thuộc", "star"], ["Mất tự do của mình", "coquette"], ["Bị xem chỉ như một vẻ ngoài", "siren"], ["Làm người khác buồn lòng", "charmer"]] },
    { q: "Một buổi hẹn lý tưởng của bạn là…", opts: [["Một bữa tiệc hóa trang lộng lẫy", "siren"], ["Một chuyến đi bất chợt không lên kế hoạch", "natural"], ["Một đêm nhạc hay triển lãm nghệ thuật độc lạ", "dandy"], ["Một nơi đầy kỷ niệm do bạn sắp đặt từng chi tiết", "ideal-lover"]] }
  ]
};
