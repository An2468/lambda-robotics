/* English is the page as written in index.html. Vietnamese replaces the
   marked text before script.js builds the dynamic sections, and config.js
   carries a `vi` block for the content the team edits. Switching saves the
   choice and reloads, so every generated section is rebuilt in one language. */
(function(){
'use strict';
const KEY='lambda-lang';
const q=new URLSearchParams(location.search).get('lang');
let saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
const lang=(q==='vi'||q==='en')?q:saved||((navigator.language||'').toLowerCase().startsWith('vi')?'vi':'en');
window.LAMBDA_LANG=lang;
document.documentElement.lang=lang;

const VI={
 'meta.description':'Lambda Robotics, đội FTC #36789. Mười học sinh, một khát vọng. Khám phá robot, gặp gỡ đội ngũ và trở thành đối tác của chúng tôi.',
 'nav.main':'Điều hướng chính',
 'nav.about':'GIỚI THIỆU','nav.team':'ĐỘI NGŨ','nav.build':'CHẾ TẠO','nav.sponsors':'NHÀ TÀI TRỢ','nav.partner':'HỢP TÁC','nav.contact':'LIÊN HỆ',
 'nav.ticker':'FTC #36789 · MÙA GIẢI 2026/2027 · ĐANG CHẾ TẠO',
 'nav.lang':'Đổi ngôn ngữ','nav.pill':'TRỞ THÀNH ĐỐI TÁC ↗','nav.menu':'Mở menu',

 'hero.stage':'Mô hình 3D tương tác. Kéo để xoay.',
 'hero.intro':'<strong>10 bộ óc. Một sứ mệnh.</strong>Chế tạo để thi đấu.<br>Dẫn lối bằng sáng tạo.',
 'hero.cta1':'Trở thành đối tác ↗','hero.cta2':'Gặp gỡ đội ngũ',
 'hud.team':'ĐỘI','hud.members':'THÀNH VIÊN','hud.season':'MÙA GIẢI','hud.based':'TRỤ SỞ','hud.city':'TP. HỒ CHÍ MINH','hud.status':'TRẠNG THÁI','hud.building':'ĐANG CHẾ TẠO',
 'hero.partners':'ĐỐI TÁC','strip.aria':'Nhà tài trợ',


 // --- pocket page ---
 'pk.nav':'POCKET','pk.line':'Tự làm máy arcade. Lập trình cùng AI.',
 'pk.about':'Workshop miễn phí của Lambda dành cho các kỹ sư tương lai. Pocket là máy arcade cầm tay bạn sẽ tự lắp tại đó.',
 'pk.get':'Bạn sẽ nhận được','pk.s1':'Lớp học miễn phí','pk.s1p':'Học lắp ráp và lập trình cùng đội Lambda.','pk.s2':'Ứng dụng để hack','pk.s2p':'Dùng AI để thay đổi trò chơi của bạn.','pk.s3':'Chiếc Pocket của riêng bạn','pk.s3p':'Máy arcade cầm tay có cần điều khiển và màn hình màu. Bạn được giữ luôn.',
 'pk.soon':'Sắp ra mắt',
 'pk.alt':'Pocket, máy arcade cầm tay màu trắng với cần điều khiển màu cam và màn hình màu nhỏ','pk.stick':'Cần điều khiển',
 'pk.again':'Chơi lại nhé?',

 // --- scrimyard page, and the Projects menu ---
 'nav.projects':'DỰ ÁN','fe.nav':'FULL EXTENSION','fe.navSub':'Đố vui FRC và FTC mỗi ngày','pk.navSub':'Workshop làm máy arcade miễn phí',
 'sy.nav':'SCRIMYARD','sy.navSub':'Giả lập lái robot FTC miễn phí','sy.h1a':'Lái robot FTC','sy.h1b':'trên trình duyệt.',
 'sy.about':'Giả lập lái robot miễn phí cho các đội FTC. Chọn robot và chơi trọn trận BIOBUZZ. Sắp ra mắt.','sy.join':'Vào danh sách chờ','sy.g1':'Tập lái sớm','sy.g1p':'Học lái ngay cả khi robot của bạn chưa lắp xong.',
 'sy.g2':'Chơi ở mọi nơi','sy.g2p':'Trên laptop, máy tính hoặc điện thoại. Chia đôi màn hình với đồng đội.','sy.g3':'Xem lại trận đấu','sy.g3p':'Xem lại bằng replay 3D và phân tích trận đấu.',
 'sy.own':'Muốn đưa robot của bạn vào game?','sy.ownA':'Nhắn cho Scrimyard trên Instagram','sy.joinP':'Chúng tôi sẽ gửi email khi đến lượt bạn. Chỉ bắt buộc điền email.','sy.under13':'Dưới 13 tuổi? Hãy nhờ phụ huynh hoặc huấn luyện viên điền bằng email của họ.',
 'sy.privacy':'Câu trả lời chỉ được dùng cho danh sách chờ Scrimyard và không được chia sẻ. Bạn có thể yêu cầu xóa bất cứ lúc nào.','sy.q1':'Địa chỉ email','sy.q2':'Chúng tôi nên gọi bạn là gì?','sy.q3':'Số đội FTC',
 'sy.q4':'Bạn làm gì trong đội?','sy.q5':'Bạn ở quốc gia nào?','sy.q6':'Bạn sẽ chơi trên thiết bị nào?','sy.q7':'Bạn sẽ lái bằng gì?',
 'sy.q8':'Bạn muốn thử gì đầu tiên?','sy.q9':'Bạn có muốn thử các bản đầu tiên và báo lỗi không?','sy.q10':'Bạn muốn nhắn gì thêm cho chúng tôi?','sy.driver':'Người lái chính (driver)',
 'sy.operator':'Người điều khiển phụ (operator)','sy.dcoach':'Drive coach','sy.builder':'Chế tạo hoặc CAD','sy.programmer':'Lập trình',
 'sy.mentor':'Cố vấn hoặc huấn luyện viên','sy.noteam':'Chưa vào đội nào','sy.other':'Khác','sy.laptop':'Laptop hoặc máy tính',
 'sy.phone':'Điện thoại','sy.tablet':'Máy tính bảng','sy.controller':'Tay cầm','sy.keyboard':'Bàn phím',
 'sy.touch':'Cảm ứng','sy.ranked':'Đấu xếp hạng','sy.split':'Chia đôi màn hình với đồng đội','sy.replays':'Replay 3D',
 'sy.analysis':'Phân tích trận đấu','sy.practice':'Luyện tập','sy.online':'Đấu trực tuyến (sắp có)','sy.yes':'Có',
 'sy.maybe':'Có thể','sy.no':'Không','sy.bad':'Hãy nhập địa chỉ email, ví dụ ten@example.com.','sy.sending':'Đang gửi…',
 'sy.doneH':'Bạn đã có tên trong danh sách.','sy.doneP':'Chúng tôi sẽ gửi email khi đến lượt bạn.','sy.failed':'Chưa gửi được. Hãy kiểm tra kết nối và thử lại.','sy.made':'Thực hiện bởi FTC 36789 Lambda Robotics, Việt Nam.',
 'sy.unofficial':'Sản phẩm không chính thức, không liên kết với FIRST.',

 // --- build page ---
 'nav.home':'\u2190 TRANG CH\u1ee6','nav.journey':'H\u00c0NH TR\u00ccNH','nav.build':'CH\u1ebe T\u1ea0O',
 'journey.kicker':'03 / H\u00c0NH TR\u00ccNH','journey.h':'\u0110ANG<br>T\u1ea0O N\u00caN.',
 'journey.lead':'T\u1eeb m\u1ed9t \u00fd t\u01b0\u1edfng \u0111\u1ebfn con robot tr\u00ean s\u00e2n \u0111\u1ea5u. \u0110\u00e2y l\u00e0 ch\u1eb7ng ch\u00fang t\u00f4i \u0111ang \u0111i.',
 'bn.kicker':'LAMBDA / X\u01af\u1edeNG',
 'bn.t1':'PH\u00cdA SAU','bn.t2':'CU\u1ed8C CH\u1ebe T\u1ea0O.',
 'bn.lead':'\u1ea2nh t\u1eeb x\u01b0\u1edfng v\u00e0 t\u1eeb nh\u1eefng c\u0103n ph\u00f2ng ch\u00fang t\u00f4i b\u01b0\u1edbc v\u00e0o. Thay t\u1eebng \u00f4 trong config.js khi b\u1ea1n ch\u1ee5p \u0111\u01b0\u1ee3c.',
 'bn.scroll':'CU\u1ed8N',
 'bn.ch1':'B\u00c0N L\u00c0M VI\u1ec6C','bn.ch2':'X\u01af\u1edeNG','nav.minds':'TH\u00c0NH VI\u00caN','nav.aboutSub':'Ch\u00fang t\u00f4i l\u00e0 ai, v\u00e0 v\u00ec sao','nav.mindsSub':'M\u01b0\u1eddi ng\u01b0\u1eddi trong \u0111\u1ed9i','nav.journeySub':'M\u00f9a gi\u1ea3i \u0111ang \u1edf \u0111\u00e2u','nav.backers':'AI \u0110\u1ed2NG H\u00c0NH','nav.backersSub':'Nh\u1eefng c\u00e1i t\u00ean \u0111\u00e3 \u1edf b\u00ean ch\u00fang t\u00f4i','nav.tiers':'C\u00c1C G\u00d3I T\u00c0I TR\u1ee2','nav.tiersSub':'S\u1ef1 h\u1ed7 tr\u1ee3 mang l\u1ea1i g\u00ec','nav.build2':'QU\u00c1 TR\u00ccNH','bn.ch2Sub':'B\u00ean trong x\u01b0\u1edfng','bn.ch3Sub':'Ra v\u1edbi c\u1ed9ng \u0111\u1ed3ng','bn.ch3':'C\u1ed8NG \u0110\u1ed2NG',
 'bn.ch1h':'B\u00c0N L\u00c0M VI\u1ec6C.',
 'bn.ch1p':'Kh\u00f4ng g\u00ec \u0111\u1ebfn m\u00e0 \u0111\u00e3 ho\u00e0n thi\u1ec7n. M\u1ecdi chi ti\u1ebft \u0111\u1ec1u \u0111\u01b0\u1ee3c c\u1eaft, khoan, l\u1eafp th\u1eed v\u00e0 c\u1eaft l\u1ea1i cho \u0111\u1ebfn khi kh\u1edbp.',
 'bn.ch1r':'L\u1eaeP R\u00c1P',
 'bn.ch2h':'X\u01b0\u1edfng.',
 'bn.ch2p':'Nguy\u00ean m\u1eabu, nh\u1eefng \u0111\u00eam l\u1eafp r\u00e1p, v\u00e0 nh\u1eefng kho\u1ea3nh kh\u1eafc gi\u1eefa ch\u00fang.',
 'bn.ch3h':'C\u1ed9ng \u0111\u1ed3ng.',
 'bn.ch3p':'Hackathon ch\u00fang t\u00f4i t\u1ed5 ch\u1ee9c v\u00e0 l\u1edbp h\u1ecdc ch\u00fang t\u00f4i \u0111\u1ebfn.',
 'bn.ch4h':'TI\u1ebeP THEO.',
 'bn.ch4p':'M\u00f9a thi \u0111\u1ea5u, th\u00eam ho\u1ea1t \u0111\u1ed9ng c\u1ed9ng \u0111\u1ed3ng, v\u00e0 m\u1ed9t con robot kh\u00f4ng ng\u1eebng thay \u0111\u1ed5i. \u0110\u1ed3ng h\u00e0nh c\u00f9ng ch\u00fang t\u00f4i.',
 'bn.cta1':'Xem c\u00e1c g\u00f3i \u2197','bn.cta2':'Li\u00ean h\u1ec7',
 'bn.slot':'\u00d4 TR\u1ed0NG','bn.slotH':'Ch\u01b0\u01a1ng tr\u00ecnh ti\u1ebfp theo',
 'bn.slotP':'Th\u00eam v\u00e0o outreach[] trong config.js: t\u00ean, ng\u00e0y, m\u1ed9t d\u00f2ng m\u00f4 t\u1ea3 v\u00e0 m\u1ed9t t\u1ea5m \u1ea3nh.',
 'bn.visit':'Truy c\u1eadp','bn.addPhoto':'TH\u00caM \u1ea2NH',
 'about.kicker':'01 / BẢN SẮC',
 'about.h1':'KHÔNG CHỈ','about.h2':'<i class="muted" style="font-style:normal">CHẾ TẠO.</i>',
 'about.h3':'<em style="font-style:normal;text-decoration:underline;text-decoration-thickness:4px;text-underline-offset:9px">VƯƠN LÊN.</em>',
 'about.manifesto':'Mười học sinh tại TP. Hồ Chí Minh. Không chương trình của trường. Không ngân sách. Không xưởng. Chúng tôi tự tìm chỗ, tự học CAD, và chế tạo một con robot thi đấu được. Mùa giải FTC đầu tiên. Chúng tôi sẽ khiến mọi người khó quên.',
 'about.foot':'Lambda Robotics là đội 36789 của FIRST Tech Challenge (FTC), đến từ TP. Hồ Chí Minh, Việt Nam. Chúng tôi độc lập và tự chủ tài chính. Mọi công cụ và mọi linh kiện đều đến từ mười chúng tôi, và từ những đối tác đồng hành.',
 'about.stat1':'THÀNH VIÊN','about.stat2':'SỨ MỆNH CHUNG','about.stat3':'SỰ TÒ MÒ',

 'team.kicker':'02 / CON NGƯỜI','team.title':'NHỮNG<br>BỘ ÓC.',
 'team.lead':'Nhà thiết kế, thợ chế tạo, lập trình viên và người giải quyết vấn đề. Mỗi người một thế mạnh. Chung một robot. Hãy làm quen với những con người đứng sau Lambda.',
 'team.foot1':'MƯỜI NGƯỜI THỢ · MỘT ROBOT','team.foot2':'HÌNH MINH HỌA TẠO TỪ TÊN MỖI NGƯỜI · ẢNH SẼ CẬP NHẬT KHI CÓ',
 'team.bottom':'ĐỘC LẬP. TỰ CHỦ TÀI CHÍNH. XÂY DỰNG TỪ CHUNG MỘT KHÁT VỌNG.','team.count':'10 / 10 THÀNH VIÊN',

 'build.kicker':'03 / CHẾ TẠO','build.title':'ĐANG<br>CHẾ TẠO.',
 'build.lead':'Kỹ thuật xuất sắc là một quá trình không ngừng. Theo dõi trải nghiệm, nguyên mẫu và những cột mốc tiếp theo của đội.',
 'build.story':'CÂU CHUYỆN CỦA CHÚNG TÔI / TỪNG BƯỚC','build.rail':'Chuyển đến một cột mốc',
 'build.nav':'XEM TỪNG MỐC — BẤM VÀO MỘT ĐIỂM HOẶC DÙNG ← →','build.prev':'Cột mốc trước','build.next':'Cột mốc tiếp theo','build.panel':'Chi tiết cột mốc',
 'build.shotsH':'HẬU TRƯỜNG.','build.shotsP':'Những nguyên mẫu, những buổi chế tạo muộn và mọi khoảnh khắc ở giữa.',
 'build.gallery':'Thư viện ảnh của đội, tự động cuộn',
 'build.nextH':'TIẾP THEO LÀ GÌ? ↗',
 'build.nextP':'Thử nghiệm robot, các sự kiện FTC sắp tới và hoạt động của đội sẽ được cập nhật tại đây khi được xác nhận. <strong>Các ngày trên lịch chỉ là tạm thời cho đến khi Lambda công bố lịch chính thức.</strong>',

 'reel.aria':'B\u0103ng \u1ea3nh','reel.prev':'\u1ea2nh tr\u01b0\u1edbc','reel.next':'\u1ea2nh ti\u1ebfp theo','gr.nav':'HỌC BỔNG','gr.navApply':'NỘP ĐƠN','gr.kicker':'LAMBDA / HỌC BỔNG CHO CÁC ĐỘI','gr.h':'CHÚNG TÔI TÀI TRỢ<br>CÁC ĐỘI KHÁC.','gr.lead':'Chúng tôi bắt đầu không có chương trình của trường, không ngân sách, không xưởng. Chúng tôi biết rõ mùa giải đầu tiên tốn bao nhiêu. Nếu bạn đang ở chỗ chúng tôi từng đứng, hãy nói cho chúng tôi biết điều gì đang cản đường.','gr.mOpen':'ĐANG NHẬN ĐƠN','gr.mClosed':'ĐÃ ĐÓNG ĐƠN','gr.mSoon':'SẮP MỞ','gr.m1':'Xét liên tục · không có hạn chót','gr.m2':'Mức thường gặp, tài trợ bằng hiện vật','gr.m3b':'~10 PHÚT','gr.m3':'Bảy bước, tự lưu khi bạn gõ','gr.cta':'NỘP ĐƠN NGAY','gr.applyH':'Nộp đơn.','gr.applyP':'Bảy bước. Không cần tài liệu, bảng dự toán hay chữ ký. Cứ viết như cách bạn sẽ nói.','gr.s1':'ĐỘI CỦA BẠN','gr.s2':'NGƯỜI CHÚNG TÔI LIÊN HỆ','gr.s3':'BỐI CẢNH & KINH NGHIỆM ĐỘI','gr.s4':'PHÁT TRIỂN KỸ THUẬT','gr.s5':'YÊU CẦU HỌC BỔNG & NHU CẦU','gr.s6':'TRÁCH NHIỆM & BÁO CÁO','gr.s7':'XEM LẠI','gr.inspired':'ĐIỀU GÌ ĐÃ TRUYỀN CẢM HỨNG ĐỂ ĐỘI BẠN THAM GIA FTC?','gr.accomplishments':'THÀNH TỰU LỚN NHẤT CỦA ĐỘI BẠN ĐẾN NAY LÀ GÌ?','gr.challenges':'ĐỘI BẠN ĐÃ GẶP NHỮNG KHÓ KHĂN NÀO KHI XÂY DỰNG CHƯƠNG TRÌNH ROBOT?','gr.standout':'ĐIỀU GÌ KHIẾN ĐỘI BẠN KHÁC BIỆT SO VỚI CÁC ĐỘI FTC KHÁC?','gr.stage':'ĐỘI BẠN ĐANG Ở GIAI ĐOẠN NÀO TRONG QUÁ TRÌNH CHẾ TẠO ROBOT?','gr.finishBy':'DỰ KIẾN KHI NÀO ĐỘI BẠN HOÀN THÀNH ROBOT?','gr.resources':'ĐỘI BẠN ĐANG XIN NHỮNG TÀI NGUYÊN HOẶC LINH KIỆN CỤ THỂ NÀO TỪ HỌC BỔNG LAMBDA?','gr.whyNeed':'VÌ SAO ĐỘI BẠN CẦN ĐÚNG NHỮNG THỨ NÀY?','gr.improve':'NHỮNG THỨ NÀY SẼ CẢI THIỆN ROBOT HOẶC NĂNG LỰC CỦA ĐỘI NHƯ THẾ NÀO?','gr.manage':'NẾU ĐƯỢC TÀI TRỢ, ĐỘI BẠN SẼ PHÂN BỔ VÀ QUẢN LÝ NHỮNG THỨ NÀY NHƯ THẾ NÀO?','gr.aUpdates':'Bạn có đồng ý gửi cập nhật định kỳ về cách các tài nguyên được sử dụng không?','gr.aMedia':'Bạn có đồng ý gửi ảnh hoặc video ghi lại việc sử dụng tài nguyên trong quá trình chế tạo robot không?','gr.aCredit':'Bạn có đồng ý ghi nhận Lambda Robotics là nhà tài trợ trong các bài đăng hoặc ấn phẩm liên quan không?','gr.aUse':'Bạn có đồng ý giữ gìn và sử dụng đúng mục đích giáo dục và FTC đối với mọi tài nguyên được trao không?','gr.aNotify':'Bạn có đồng ý thông báo cho Lambda Robotics nếu tài nguyên bị mất, hỏng hoặc không còn cần nữa không?','gr.aShare':'Bạn có đồng ý chia sẻ tiến độ và trải nghiệm của đội với cộng đồng FTC Lambda khi được yêu cầu không?','gr.yes':'Có','gr.no':'Không','gr.teamName':'TÊN ĐỘI THI','gr.teamNumber':'MÃ SỐ ĐỘI','gr.teamType':'PHÂN LOẠI ĐỘI THI','gr.rookie':'Đội tân binh (Rookie Team – năm đầu tham gia FTC)','gr.veteran':'Đội đã có kinh nghiệm (Veteran Team – từ năm thứ 1 trở lên)','gr.org':'ĐƠN VỊ TRỰC THUỘC','gr.orgh':'Tên trường THPT / THCS, hoặc tổ chức / CLB độc lập','gr.province':'TỈNH / THÀNH PHỐ','gr.members':'SỐ LƯỢNG THÀNH VIÊN','gr.phone':'SỐ ĐIỆN THOẠI / ZALO','gr.applicant':'TÊN CỦA BẠN','gr.role':'VAI TRÒ CỦA BẠN','gr.appEmail':'EMAIL CỦA BẠN','gr.mentor':'NGƯỜI HƯỚNG DẪN','gr.mentorEmail':'EMAIL CỦA HỌ','gr.link':'WEBSITE HOẶC MẠNG XÃ HỘI <em data-i18n="gr.optional">(không bắt buộc)</em>','gr.optional':'(không bắt buộc)','gr.needs':'HỌC BỔNG SẼ CHI CHO NHỮNG GÌ?','gr.needsh':'Chọn tất cả những mục phù hợp.','gr.c1':'Phí đăng ký','gr.c2':'Linh kiện và vật tư','gr.c3':'Dụng cụ','gr.c4':'Bộ phận sân thi','gr.c5':'Đi lại đến giải','gr.c6':'Vật liệu cho hoạt động cộng đồng','gr.itemised':'BẠN SẼ MUA GÌ?','gr.itemisedh':'Liệt kê các món và giá ước chừng của mỗi món. Một danh sách thô vẫn hơn một danh sách hoàn hảo.','gr.amount':'TỔNG ƯỚC CHỪNG','gr.amounth':'Đơn vị tiền nào cũng được. Ghi con số kèm đơn vị, ví dụ 3.000.000 VND.','gr.without':'NẾU KHÔNG CÓ THÌ SAO?','gr.withouth':'Hãy nói thật. “Chúng tôi không đăng ký được” là câu trả lời mạnh hơn một câu mơ hồ.','gr.built':'BẠN ĐÃ LÀM ĐƯỢC GÌ ĐẾN GIỜ?','gr.builth':'Cái gì cũng tính: một hệ truyền động, một nguyên mẫu, một con robot làm dở. Không bắt buộc có ảnh.','gr.barrier':'RÀO CẢN LỚN NHẤT MÙA NÀY','gr.barrierh':'Tiền, chỗ làm, dụng cụ, người hướng dẫn, thời gian. Thứ gì thực sự đang cản đường?','gr.outreach':'ĐỘI BẠN CÒN TIẾP CẬN AI?','gr.outreachh':'Workshop, các em nhỏ hơn, trường của bạn. Nếu chưa có thì cứ ghi “chưa có”; điều đó không làm bạn mất điểm.','gr.a1':'Mọi thông tin ở đây là chính xác.','gr.a2':'Nếu được tài trợ, chúng tôi sẽ gửi một bản cập nhật ngắn và vài tấm ảnh sau đó.','gr.a3':'Lambda có thể công khai tên đội chúng tôi là đội nhận học bổng. <em data-i18n="gr.optional">(không bắt buộc)</em>','gr.reviewNote':'Xem lại một lượt. Bạn có thể quay lại và sửa bất cứ phần nào.','gr.back':'← QUAY LẠI','gr.next':'TIẾP →','gr.send':'GỬI ĐƠN ↗','gr.saved':'Câu trả lời của bạn được lưu trong trình duyệt này khi bạn gõ.','gr.blank':'— chưa trả lời','gr.faqH':'Câu hỏi.','gr.q1':'Chính các bạn cũng là đội mùa đầu mà?','gr.q1a':'Đúng vậy. Đó mới là điều đáng nói. Chúng tôi mới đi được một mùa, vẫn nhớ nó tốn bao nhiêu, và muốn chia lại một phần ngay bây giờ hơn là đợi đến khi thành một đội lớn.','gr.q2':'Chúng tôi có nhận tiền mặt không?','gr.q2a':'Không. Chúng tôi mua linh kiện hoặc trả phí trực tiếp. Cách này tránh việc chuyển tiền giữa những người chưa đủ tuổi, tránh rắc rối ngân hàng và phí chuyển đổi tiền tệ, và bảo đảm khoản tiền đến đúng thứ bạn đã xin.','gr.q3':'Chúng tôi đã có nhà tài trợ thì còn nộp được không?','gr.q3a':'Được, dù một đội chưa có hỗ trợ nào thường sẽ được ưu tiên. Hãy ghi rõ nhà tài trợ của bạn đã lo phần nào, để chúng tôi bù vào chỗ còn thiếu thay vì trùng lặp.','gr.q4':'Các bạn muốn gì đổi lại?','gr.q4a':'Cập nhật định kỳ, ảnh hoặc video về việc sử dụng tài nguyên, và ghi nhận Lambda Robotics trong các bài viết về học bổng. Đó là điều kiện của học bổng, và bạn đồng ý trong đơn.','gr.q5':'Chúng tôi cần thứ không phổ biến.','gr.q5a':'Hãy mô tả trong câu hỏi về tài nguyên. Không có danh sách cố định.','gr.closedH':'Đã đóng nhận đơn.','gr.closedP':'Vòng xét của mùa này đã kết thúc. Hãy quay lại vào mùa sau, hoặc viết cho chúng tôi và chúng tôi sẽ báo khi vòng tiếp theo mở.','gr.preview':'XEM THỬ — CHƯA GỬI','gr.previewMsg':'Chỉ là xem thử: chưa đặt endpoint trong config.js nên chưa có gì được gửi đi.','gr.vNeeds':'Hãy chọn ít nhất một mục mà học bổng sẽ chi.','gr.vMissing':'Còn mục nào đó ở trên chưa điền.','gr.vBad':'Có mục ở trên cần xem lại.','gr.sending':'Đang gửi…','gr.sentH':'Đã nhận được đơn.','gr.sentP':'Chúng tôi đọc từng lá đơn. Bạn sẽ nhận được hồi âm dù kết quả thế nào, qua email bạn đã để lại.','gr.failed':'Chưa gửi được. Hãy thử lại, hoặc email cho chúng tôi và chúng tôi sẽ nhận theo cách đó.','gr.navFaq':'HỎI ĐÁP','gr.q0':'Ai có thể nộp đơn?','gr.q0a':'Bất kỳ đội FIRST nào: FTC, FLL hoặc FRC. Đội mùa đầu và mùa thứ hai được xét trước, sau đó nhu cầu quyết định. Các đội ở Việt Nam trước, rồi đến bất cứ nơi nào chúng tôi liên hệ được nhà cung cấp. Mỗi đội một đơn cho mỗi mùa, và cần một người lớn để chúng tôi liên lạc.','gr.q00':'Học bổng có thể dùng vào việc gì?','gr.q00a':'Phí đăng ký, linh kiện, dụng cụ, bộ phận sân thi, chi phí đi đến giải, vật liệu cho hoạt động cộng đồng. Không dùng cho lương, tiền thưởng hay thiết bị cá nhân. Chúng tôi mua thẳng món đồ thay vì gửi tiền mặt.','sp.kicker':'04 / NHÀ TÀI TRỢ','sp.title':'NHÀ<br>TÀI TRỢ.',
 'sp.lead':'Những công ty và tổ chức giúp mùa giải của Lambda thành hiện thực. Chọn một logo để tìm hiểu thêm về từng đơn vị.',
 'sp.row':'Nhà tài trợ',

 'pt.kicker':'05 / HỢP TÁC CÙNG CHÚNG TÔI','pt.title':'ĐỒNG HÀNH<br>ĐỂ <span style="color:#697180">TIẾN XA.</span>',
 'pt.lead':'Chúng tôi là một đội độc lập, tự chủ tài chính, cùng chung niềm đam mê kỹ thuật. Hãy giúp chúng tôi biến những thiết kế thành hiện thực và tiến thêm một bước trên hành trình FTC.',
 'pt.ways':'CÁC CẤP ĐỘ HỢP TÁC · MỖI CẤP BAO GỒM CẤP TRƯỚC','pt.rail':'Các cấp độ hợp tác','pt.swipe':'VUỐT HOẶC CHỌN MỘT CẤP ĐỘ',
 'pt.buys':'SỰ HỖ TRỢ CỦA BẠN DÀNH CHO',
 'pt.f1':'Phần cứng robot','pt.f2':'Gia công','pt.f3':'Thiết bị','pt.f4':'Phí thi đấu','pt.f5':'Di chuyển','pt.f6':'Hoạt động cộng đồng',

 'm.close':'Đóng','m.eyebrow':'TRỞ THÀNH ĐỐI TÁC','m.title':'CÙNG NHAU<br><span>CHẾ TẠO.</span>',
 'm.h3':'Đồng hành cùng chúng tôi với tư cách đối tác sáng lập.',
 'm.p':'Dù bạn có thể hỗ trợ tài chính, vật liệu, công cụ hay chuyên môn kỹ thuật, chúng tôi rất mong được trò chuyện cùng bạn. Hãy cho chúng tôi biết bạn muốn hỗ trợ như thế nào; chúng tôi sẽ liên hệ lại qua email.',
 'm.quick':'CHỈ BỐN MỤC NGẮN · KHÔNG CẦN THANH TOÁN','m.follow':'Theo dõi hành trình của chúng tôi:',
 'f.eyebrow':'TRỞ THÀNH ĐỐI TÁC CỦA LAMBDA / 01—04',
 'f.l1':'01 / TÊN CÔNG TY HOẶC NGƯỜI LIÊN HỆ','f.p1':'Tên công ty hoặc người liên hệ',
 'f.l2':'02 / BẠN MUỐN HỖ TRỢ CHÚNG TÔI NHƯ THẾ NÀO?',
 'f.s1':'Tài trợ tài chính','f.s2':'Thiết bị hoặc vật liệu','f.s3':'Cố vấn kỹ thuật / chuyên môn','f.notsure':'Chưa chắc chắn',
 'f.l3':'03 / CẤP ĐỘ TÀI TRỢ',
 'f.t1':'Đồng','f.t2':'Bạc','f.t3':'Vàng','f.t4':'Kim cương','f.t5':'Nhà tài trợ chính danh','f.t6':'Đóng góp cá nhân',
 'f.l4':'04 / ĐỊA CHỈ EMAIL CỦA BẠN','f.p4':'ban@congty.com',
 'f.consent':'Tôi đồng ý để Lambda liên hệ về yêu cầu này.','f.submit':'GỬI YÊU CẦU HỢP TÁC',
 'f.note':'Nếu chưa cấu hình điểm nhận biểu mẫu bảo mật, nút này sẽ mở một email nháp để bạn tự gửi. Trang sẽ không báo đã gửi khi thực tế chưa gửi.',

 'ft.backed':'ĐƯỢC TÀI TRỢ BỞI','ft.team':'ĐỘI FTC #36789','ft.indie':'ĐỘI ROBOT HỌC SINH ĐỘC LẬP','ft.top':'LÊN ĐẦU TRANG ↑',
 'ft.newsH':'GHI CHÉP TỪ XƯỞNG.','ft.newsP':'Thỉnh thoảng cập nhật về quá trình chế tạo và các cột mốc của đội.',
 'ft.newsIn':'ĐỊA CHỈ EMAIL CỦA BẠN','ft.newsAria':'Email nhận bản tin','ft.sub':'Đăng ký',
 'ft.motto':'CHẾ TẠO ĐỂ TỐT HƠN MỖI NGÀY.','ft.city':'TP. HỒ CHÍ MINH, VIỆT NAM',

 // strings built by script.js
 'js.portrait':'Chân dung {name}','js.logo':'Logo {name}','js.partner':'ĐỐI TÁC','js.sponsor':'NHÀ TÀI TRỢ',
 'js.learn':'Tìm hiểu thêm ↗','js.show':'Xem {name}','js.milestone':'Cột mốc {n}: {title}',
 'js.COMPLETE':'HOÀN THÀNH','js.ACTIVE':'ĐANG DIỄN RA','js.UPCOMING':'SẮP TỚI',
 'js.level':'CẤP {n} / {total}','js.partnerAt':'Hợp tác cấp {name} ↗','js.talk':'Liên hệ với chúng tôi ↗',
 'js.robotAlt':'Robot FTC của Lambda',
 'js.instaMissing':'Hãy thêm đường dẫn Instagram trong config.js','js.tiktokMissing':'Hãy thêm đường dẫn TikTok trong config.js',
 'js.preparing':'Đang chuẩn bị yêu cầu…','js.sent':'Yêu cầu của bạn đã được gửi. Cảm ơn bạn đã liên hệ với Lambda!',
 'js.failed':'Gửi không thành công. Vui lòng thử lại hoặc liên hệ với chúng tôi qua email.',
 'js.mailSubject':'Lambda Robotics — Yêu cầu tài trợ',
 'js.mailBody':'Công ty/người liên hệ: {company}\nHình thức: {support}\nCấp độ: {tier}\nEmail liên hệ: {email}\n\nVui lòng liên hệ với tôi để trao đổi về việc tài trợ cho Lambda Robotics FTC #36789.',
 'js.draft':'Đã mở email nháp. Vui lòng gửi từ ứng dụng email của bạn.',
 'js.draftNoTo':'Đã mở email nháp. Hãy nhập email của đội Lambda làm người nhận trước khi gửi.',
 'js.subOk':'Đã nhận yêu cầu đăng ký.','js.subFail':'Hiện chưa thể đăng ký. Vui lòng thử lại sau.',
 'js.subSoon':'Tính năng đăng ký bản tin sẽ sớm ra mắt. Hãy thêm newsletter endpoint trong config.js.'
};

// T('key', 'English fallback', {vars}) — English lives at the call site.
window.LAMBDA_T=function(key,fallback,vars){
 let s=lang==='vi'&&VI[key]!=null?VI[key]:fallback;
 if(vars)s=String(s).replace(/\{(\w+)\}/g,(m,k)=>vars[k]!=null?vars[k]:m);
 return s;
};

// Overlay config.vi onto the English content, item by item.
const cfg=window.LAMBDA_CONFIG||{};
if(lang==='vi'&&cfg.vi){
 Object.keys(cfg.vi).forEach(k=>{
  const v=cfg.vi[k],base=cfg[k];
  if(!Array.isArray(v)||!Array.isArray(base))return;
  cfg[k]=base.map((item,i)=>{
   const o=v[i];if(o==null)return item;
   return(typeof item==='object'&&typeof o==='object')?Object.assign({},item,o):o;
  });
 });
}

if(lang==='vi'){
 const font=document.createElement('link');font.rel='stylesheet';
 font.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap';
 document.head.appendChild(font);
 const md=document.querySelector('meta[name="description"]');if(md)md.content=VI['meta.description'];
 document.querySelectorAll('[data-i18n]').forEach(el=>{const v=VI[el.dataset.i18n];if(v!=null)el.innerHTML=v});
 document.querySelectorAll('[data-i18n-attr]').forEach(el=>{
  el.dataset.i18nAttr.split(',').forEach(pair=>{const[attr,k]=pair.split(':');if(VI[k]!=null)el.setAttribute(attr.trim(),VI[k])});
 });
}

// EN / VI controls: the nav button and the mobile menu entry.
document.querySelectorAll('[data-lang-toggle]').forEach(b=>{
 if(b.id==='language')b.innerHTML=`<span class="${lang==='en'?'on':''}">EN</span> / <span class="${lang==='vi'?'on':''}">VI</span>`;
 else b.textContent=lang==='vi'?'ENGLISH':'TIẾNG VIỆT';
 b.addEventListener('click',()=>{
  const next=lang==='vi'?'en':'vi';
  try{localStorage.setItem(KEY,next);sessionStorage.setItem('lambda-scroll',String(window.scrollY))}catch(e){}
  const u=new URL(location.href);
  if(u.searchParams.has('lang')){u.searchParams.delete('lang');location.replace(u.href)}
  else location.reload();
 });
});
// put the reader back where they were after the reload
let back=null;try{back=sessionStorage.getItem('lambda-scroll');sessionStorage.removeItem('lambda-scroll')}catch(e){}
if(back!==null){
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 addEventListener('load',()=>{
  const y=+back;
  document.documentElement.style.scrollBehavior='auto';
  scrollTo(0,y);requestAnimationFrame(()=>{scrollTo(0,y);document.documentElement.style.scrollBehavior=''});
 });
}
})();
