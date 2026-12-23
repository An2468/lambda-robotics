/* EDIT THIS FILE TO CUSTOMIZE YOUR TEAM'S WEBSITE */
window.LAMBDA_CONFIG = {
  teamNumber: '36789',
  // Official FIRST mark, shown beside the wordmark in the nav. Download the
  // current logo from FIRST's brand pages and save it here; it is a trademark,
  // so use their file rather than a redrawn copy. Empty = nothing renders.
  firstLogo: '',          // e.g. 'assets/first-logo.svg'
  firstUrl: 'https://www.firstinspires.org/robotics/ftc',
  season: '2026 / 2027',
  email: 'teamlambdarobotics@gmail.com',
  instagram: '#', // Replace with Instagram profile URL
  tiktok: '#', // Replace with TikTok profile URL
  inquiryEndpoint: '', // Optional: HTTPS endpoint accepting POST JSON; leave blank for email-draft fallback

  // ---- Team grants -------------------------------------------------------
  // Where grant applications are delivered. Paste a Formspree endpoint here
  // (formspree.io -> new form -> copy the URL). Until it is filled in, the
  // form tells applicants it is not accepting entries yet rather than
  // pretending to send. A grant application is far too long to fall back to
  // a mailto: draft the way the sponsor form does.
  grantEndpoint: '',

  // Or, for Web3Forms, paste only the access key here and leave
  // grantEndpoint empty. Get one at web3forms.com: it is emailed to you,
  // no password to set.
  grantKey: '9028a941-2632-459c-9eda-817c97719bad',
  grants: {
    open: true,            // false closes applications and hides the form
    deadline: '',          // none. A date like '2027-03-31' closes the form after that day;
                           // if you set one, change the "no deadline" text (gr.m1) too
    rolling: true,         // reviewed as applications come in
    typical: '3,000,000 VND'  // the headline figure; edit per season
  },
  newsletterEndpoint: '', // Optional: HTTPS endpoint accepting POST JSON
  robotImage: '', // Optional path such as assets/robot.webp. Empty keeps 3D placeholder cube.
  teamPhoto: '', // Optional team image
  // Gallery: drop photos in assets/ and set src. Empty src renders a styled placeholder tile.
  // Behind the scenes. Save a photo to the path in `suggest`, then set `src`
  // to the same path. An empty `src` renders a labelled slot instead.
  // Optional `shape` sets the frame on the home strip: 'land', 'port' or 'square'.
  gallery: [
    {src:'assets/build/field-perimeter.jpg', shape:'port', caption:'Building Field Perimeter'},
    {src:'assets/build/cad-session.jpg', shape:'land', caption:'CAD Session!'},
    {src:'', suggest:'assets/build/drivetrain.jpg',caption:'Drivetrain'},
    {src:'assets/build/soldering.jpg', shape:'port', caption:'Soldering the Electronics'},
    {src:'assets/build/autonomous.jpg', shape:'land', caption:'Autonomous Programming'},
    {src:'assets/build/biobuzz-workspace.jpg', shape:'land', caption:'BioBuzz Workspace'}
  ],
  // Sponsors: set logo to a path in assets/ when you have the real file.
  // White or light logos on a transparent background (SVG/PNG) look best on the dark Sponsors section.
  // about is the text on the sponsor card; url adds a "Learn more" link.
  sponsors: [
    {name:'OpenAI', logo:'assets/sponsors/openai.png', url:'https://openai.com', about:'The AI research and deployment company behind ChatGPT, on a mission to ensure artificial general intelligence benefits all of humanity.'},
    {name:'LotusHacks', logo:'assets/sponsors/lotushacks.png', url:'https://lotushack.org', about:'A hackathon bringing together young builders and innovators in Vietnam.'},
    {name:'sixonefour labs', logo:'assets/sponsors/sixonefour-labs.png', url:'https://sixonefourlabs.com', about:'Proud sponsor of Lambda Robotics.'},
    {name:'Symbotic', logo:'assets/sponsors/symbotic.png', url:'https://www.symbotic.com', about:'A robotics and AI company transforming supply chains with automated warehouse systems.'},
    {name:'Anh Dong', logo:'assets/sponsors/anhdong.png', url:'https://anhdong.vn', about:'Proud sponsor of Lambda Robotics.'},
    {name:'Saigon South Dragons', logo:'assets/sponsors/frc-10951.png', url:'https://www.thebluealliance.com/team/10951', about:'FRC Team 10951 from Saigon South International School. Fellow FIRST robotics team in Ho Chi Minh City.'}
  ],
  members: [
    {name:'Sonic Nguyen',role:'Team Captain',photo:'assets/team/member-01.jpg'},
    {name:'Bond Pham',role:'Head of Technical & Mechanical',photo:'assets/team/member-02.jpg'},
    {name:'James Ho',role:'Head of CAD & Electrical',photo:'assets/team/member-03.jpg'},
    {name:'Duy An',role:'Co-head of Software',photo:'assets/team/member-04.jpg'},
    {name:'Minh Nhat',role:'Co-head of Software',photo:'assets/team/member-05.jpg'},
    {name:'Duc Duong',role:'Sr. Full Stack Engineer',photo:'assets/team/member-06.jpg'},
    {name:'Felix Diep',role:'Mechanical & Build Team',photo:'assets/team/member-07.jpg'},
    {name:'Duy Anh',role:'Software & Build Team',photo:'assets/team/member-08.jpg'},
    {name:'Gia Bao',role:'Software Member',photo:'assets/team/member-09.jpg'},
    {name:'Miki Nguyen',role:'Business and Media',photo:'assets/team/member-10.jpg'}
  ],
  // Community outreach photos. Same rule: save to `suggest`, then set `src`.
  outreach: [
    {src:'', suggest:'assets/outreach/lotushacks.jpg', caption:'LotusHacks'},
    {src:'', suggest:'assets/outreach/schools.jpg',    caption:'STEM in local schools'},
    {src:'', suggest:'assets/outreach/workshop.jpg',   caption:'Community workshop'}
  ],
  milestones: [
    {index:'01',date:'MAY 2026',label:'THE BEGINNING',title:'An independent team takes shape.',body:'Ten students unite around a shared interest in robotics, engineering and competition.',status:'COMPLETE'},
    {index:'02',date:'SEP 2026',label:'KICKOFF',title:'BioBuzz season started.',body:'A brand-new game is revealed. We break down the rules, study the field and map out our strategy for the 2026–2027 season.',status:'COMPLETE'},
    {index:'03',date:'SEP–JAN',label:'BUILD SEASON',title:'Build time!',body:'From September to January, ideas turn into hardware: CAD models, rapid prototypes, test drives, and rebuild after rebuild until every mechanism earns its place on the robot.',status:'ACTIVE'},
    {index:'04',date:'JAN 2027',label:'SCRIMMAGE',title:'Lambda Robotics Scrimmage.',body:'We host the first-ever FTC scrimmage in Southern Vietnam, bringing teams together to test their robots before the championship.',status:'UPCOMING'},
    {index:'05',date:'FEB 2027',label:'NATIONALS',title:'Vietnam Championship.',body:'Competing on the national stage against the best FTC teams in Vietnam.',status:'UPCOMING'}
  ],
  // Official tiers from the 2026 sponsorship packet. Cumulative: each tier
  // includes everything below it. `amount` is stored but NOT rendered.
  tiers: [
    {name:'Bronze',amount:'$500',note:'Get your name on the team',benefits:[
      'Social media feature',
      'Company logo on team uniform and event banner',
      'Company logo on our website']},
    {name:'Silver',amount:'$1,000',note:'Ride along on the robot',benefits:[
      'Company logo on the robot',
      'Individual social media post',
      'Special thank-you on the team standee']},
    {name:'Gold',amount:'$2,000',note:'Show up at competition',benefits:[
      'Promotional video played at our booth (2 min)',
      'Distribute your product at our booth',
      'Exclusive banner / standee at team events and our booth']},
    {name:'Diamond',amount:'$4,000',note:'Front and centre, all season',benefits:[
      'Company logo on team giveaway merchandise',
      'Primary sponsor placement across all team assets',
      'Special recognition across every channel we publish on',
      'Team appearance with the robot and a live presentation at your event']}
  ],
  // Shown under the tiers; these are offers, not levels.
  tierFootnotes: [
    'Logo size and placement scale with tier. Higher tiers get priority positioning.',
    'Promotional video length: 2 minutes at Gold, 3 minutes at Diamond.',
    'Team appearances are subject to scheduling, with priority for events in Vietnam.'
  ],
  extras: [
    {name:'Presenting Sponsor',body:'The team competes as Lambda Robotics presented by your company for the whole season. One partner only, so get in touch to discuss it.'},
    {name:'Individual Contribution',body:'Any amount helps. Individual gifts go straight to robot parts, tools, competition registration and travel.'}
  ],

  // Vietnamese. Each list matches the English list above, item by item, in the
  // same order; only the fields given here change. Anything left out stays English.
  vi: {
    gallery: [
      {caption:'Dựng khung sân thi đấu'},
      {caption:'Buổi làm CAD!'},
      {caption:'Nguyên mẫu hệ truyền động'},
      {caption:'Hàn mạch điện tử'},
      {caption:'Lập trình tự hành'},
      {caption:'Không gian tập luyện BioBuzz'},
      {caption:'Cơ cấu nạp'},
      {caption:'Sân tập'}
    ],
    sponsors: [
      {about:'Công ty nghiên cứu và triển khai AI đứng sau ChatGPT, với sứ mệnh đảm bảo trí tuệ nhân tạo tổng quát mang lại lợi ích cho toàn nhân loại.'},
      {about:'Cuộc thi hackathon quy tụ những người trẻ đam mê sáng tạo và công nghệ tại Việt Nam.'},
      {about:'Tự hào là nhà tài trợ của Lambda Robotics.'},
      {about:'Công ty robot và AI đang thay đổi chuỗi cung ứng bằng hệ thống kho hàng tự động.'},
      {about:'Tự hào là nhà tài trợ của Lambda Robotics.'},
      {about:'Đội FRC #10951 từ Trường Quốc tế Nam Sài Gòn. Đồng đội FIRST tại TP. Hồ Chí Minh.'}
    ],
    members: [
      {role:'Đội trưởng'},
      {role:'Trưởng ban Kỹ thuật & Cơ khí'},
      {role:'Trưởng ban CAD & Điện'},
      {role:'Đồng trưởng ban Phần mềm'},
      {role:'Đồng trưởng ban Phần mềm'},
      {role:'Kỹ sư Full Stack cấp cao'},
      {role:'Cơ khí & Chế tạo'},
      {role:'Phần mềm & Chế tạo'},
      {name:'Gia Bao',role:'Thành viên Phần mềm'},
      {name:'Miki Nguyen',role:'Kinh doanh & Truyền thông'}
    ],
    milestones: [
      {date:'05/2026',label:'KHỞI ĐẦU',title:'Một đội độc lập ra đời.',body:'Mười học sinh cùng chung niềm đam mê robot, kỹ thuật và thi đấu.'},
      {date:'09/2026',label:'KHAI MẠC',title:'Mùa giải BioBuzz bắt đầu.',body:'Thể thức thi đấu mới được công bố. Chúng tôi phân tích luật, nghiên cứu sân đấu và lên chiến lược cho mùa giải 2026–2027.'},
      {date:'T9–T1',label:'MÙA CHẾ TẠO',title:'Đến giờ chế tạo!',body:'Từ tháng 9 đến tháng 1, ý tưởng trở thành phần cứng: mô hình CAD, nguyên mẫu nhanh, chạy thử, và chế tạo lại hết lần này đến lần khác cho đến khi mọi cơ cấu xứng đáng có mặt trên robot.'},
      {date:'01/2027',label:'GIAO HỮU',title:'Giải giao hữu Lambda Robotics.',body:'Chúng tôi tổ chức giải giao hữu FTC đầu tiên tại miền Nam Việt Nam, quy tụ các đội để thử nghiệm robot trước giải vô địch.'},
      {date:'02/2027',label:'TOÀN QUỐC',title:'Giải Vô địch Quốc gia.',body:'Tranh tài trên đấu trường quốc gia cùng những đội FTC mạnh nhất Việt Nam.'}
    ],
    tiers: [
      {name:'Đồng',note:'Ghi danh cùng đội',benefits:[
        'Giới thiệu trên mạng xã hội',
        'Logo công ty trên đồng phục đội và băng rôn sự kiện',
        'Logo công ty trên website của đội']},
      {name:'Bạc',note:'Đồng hành trên robot',benefits:[
        'Logo công ty trên robot',
        'Bài đăng mạng xã hội riêng',
        'Lời cảm ơn đặc biệt trên standee của đội']},
      {name:'Vàng',note:'Hiện diện tại giải đấu',benefits:[
        'Video quảng bá phát tại gian hàng của đội (2 phút)',
        'Phân phát sản phẩm của bạn tại gian hàng',
        'Băng rôn / standee riêng tại sự kiện và gian hàng của đội']},
      {name:'Kim cương',note:'Nổi bật suốt cả mùa giải',benefits:[
        'Logo công ty trên quà tặng của đội',
        'Vị trí nhà tài trợ chính trên mọi ấn phẩm của đội',
        'Ghi nhận đặc biệt trên mọi kênh truyền thông của đội',
        'Đội mang robot đến và trình diễn trực tiếp tại sự kiện của bạn']}
    ],
    tierFootnotes: [
      'Kích thước và vị trí logo tăng theo cấp độ. Cấp cao hơn được ưu tiên vị trí.',
      'Thời lượng video quảng bá: 2 phút với cấp Vàng, 3 phút với cấp Kim cương.',
      'Lịch xuất hiện của đội tùy thuộc vào thời gian, ưu tiên các sự kiện tại Việt Nam.'
    ],
    extras: [
      {name:'Nhà tài trợ chính danh',body:'Đội thi đấu với tên gọi \u201cLambda Robotics presented by\u201d công ty của bạn trong suốt mùa giải. Chỉ dành cho một đối tác, hãy liên hệ để trao đổi.'},
      {name:'Đóng góp cá nhân',body:'Mọi khoản đóng góp đều quý giá. Đóng góp cá nhân được dùng trực tiếp cho linh kiện robot, công cụ, phí đăng ký thi đấu và chi phí di chuyển.'}
    ]
  }
};
