/*
 * ─────────────────────────────────────────────────────────────
 *  TOÀN BỘ NỘI DUNG TRANG NẰM Ở FILE NÀY.
 *  Sửa thông tin của bạn bên dưới, lưu lại, tải lại trang là xong.
 *
 *  - Chữ có 2 ngôn ngữ viết dạng { vi: "...", en: "..." }.
 *    Chỉ cần một ngôn ngữ thì ghi chuỗi thường: "..." (cả 2 ngôn ngữ dùng chung).
 *  - Bọc chữ trong **...** để in đậm.
 *  - Mục nào không có thì để mảng rỗng [] — trang sẽ tự ẩn mục đó.
 *  - Thời gian viết dạng "YYYY-MM" hoặc chỉ "YYYY". end: null nghĩa là "Hiện tại".
 *  - Nguồn nội dung: CV-tieng-viet.md. Sửa CV thì sửa luôn ở đây cho khớp.
 * ─────────────────────────────────────────────────────────────
 */
window.PROFILE = {
  isSample: false,
  updated: "2026-12",
  // Ngôn ngữ mặc định khi mở trang. Gửi bản tiếng Anh thì thêm ?lang=en vào cuối link.
  defaultLang: "vi",

  name: "Huỳnh Đại Phú",
  initials: "HĐP",
  avatar: "assets/avatar.jpg",

  role: "Flutter Developer",
  level: { vi: "Mid-level · 6 năm", en: "Mid-level · 6 years" },
  tagline: {
    vi: "Tôi làm app mobile bằng Flutter. Gần đây nhất là 2 app giao dịch FX cho thị trường Nhật, **SBI FX** và **OANDA証券**.",
    en: "I build mobile apps with Flutter. My most recent work is two FX trading apps for the Japanese market, **SBI FX** and **OANDA証券**."
  },
  location: { vi: "Nha Trang, Khánh Hòa", en: "Nha Trang, Vietnam" },
  availability: { vi: "Sẵn sàng nhận việc mới", en: "Open to new opportunities" },
  openTo: {
    vi: ["Sẵn sàng làm việc Onsite / Hybrid / Remote"],
    en: ["Open to Onsite / Hybrid / Remote"]
  },

  contact: {
    email: "phuhd.dev@gmail.com",
    phone: "(+84) 768 860 660",
    zalo: "0945548502",          // số Zalo (khác số điện thoại), để "" nếu không dùng
    telegram: "https://t.me/phuhd2", // để "" nếu không dùng
    linkedin: "https://www.linkedin.com/in/phuhd/",
    github: "",
    website: "",
    cvPage: "cv.html",           // CV khổ A4 (bản tiếng Việt). Để "" thì ẩn nút.
    note: {
      vi: "Gọi điện, nhắn Zalo / Telegram hay gửi email đều được.",
      en: "Call, message me on Zalo / Telegram, or email."
    }
  },

  stats: [
    { value: { vi: "6 năm", en: "6 yrs" }, label: { vi: "phát triển ứng dụng mobile đa nền tảng", en: "building cross-platform mobile apps" } },
    { value: { vi: "2 app FX", en: "2 FX apps" }, label: { vi: "SBI FX & OANDA証券 cho thị trường Nhật", en: "SBI FX & OANDA証券 for the Japanese market" } },
    { value: "−30%", label: { vi: "thời gian tải app CiAMS (Vinpearl)", en: "app load time at CiAMS (Vinpearl)" } }
  ],

  about: {
    vi: [
      "Tôi là Flutter Developer mid-level, làm app mobile từ tháng 01/2020. Gần bốn năm nay tôi làm remote từ Nha Trang cho GUIDE, trên hai app giao dịch FX của Nhật: **SBI FX** và **OANDA証券**. Phần tôi làm chính là đặt lệnh, cập nhật giá realtime và đăng nhập. Với OANDA証券, tôi là developer chính cùng leader từ ngày đầu dự án đến bản 1.0.0 (11/2026).",
      "Trước đó tôi là developer chính của **CiAMS**, app quản lý tài sản cho nhân viên Vinpearl, và từng làm team lead nhóm 3 người ở FPT Software. Tôi quen xây codebase theo Clean Architecture, có viết test và review code. Claude Code và GitHub Copilot là công cụ tôi dùng hằng ngày."
    ],
    en: [
      "I'm a mid-level Flutter developer and have been building mobile apps since January 2020. For almost four years I've worked remotely from Nha Trang for GUIDE on two Japanese FX trading apps, **SBI FX** and **OANDA証券**. I mainly work on order entry, real-time prices and login. On OANDA証券 I was the main developer alongside the lead, from the first day of the project to version 1.0.0 (Nov 2026).",
      "Before that I was the main developer of **CiAMS**, an asset management app for Vinpearl staff, and led a team of three at FPT Software. I'm used to Clean Architecture codebases, and I write tests and review code. I use Claude Code and GitHub Copilot every day."
    ]
  },

  experience: [
    {
      company: "GUIDE Co., Ltd",
      role: { vi: "Lập trình viên Mobile (Flutter)", en: "Mobile Developer (Flutter)" },
      start: "2023-01",
      end: null,                                  // vẫn đang làm, dự kiến nghỉ 31/01/2027 → hiện "Hiện tại"
      location: { vi: "Trụ sở: Tân Bình, TP. HCM · Hình thức làm việc: Remote tại Nha Trang", en: "Office: Tan Binh, Ho Chi Minh City · Work mode: Remote from Nha Trang" },
      summary: {
        vi: "Làm 2 app giao dịch FX cho thị trường Nhật, SBI FX và OANDA証券. Team mobile mỗi dự án có 3 người (1 leader, 2 developer), trao đổi với khách hàng Nhật qua BrSE.",
        en: "Two FX trading apps for the Japanese market, SBI FX and OANDA証券. Each mobile team has 3 people (1 lead, 2 developers) and talks to the Japanese client through a BrSE."
      },
      highlights: {
        vi: [
          "Làm chính phần đặt lệnh của **SBI FX**: lệnh thường, IFD, OCO, IFD-OCO, Limit/Stop, Trail, Speed Order, sửa lệnh và đóng vị thế hàng loạt. Tôi cũng viết phần tính lãi/lỗ theo pips và quy ra Yên. Kiểm thử tích hợp (ITb) không phát sinh lỗi nghiêm trọng.",
          "Là developer chính cùng leader của app **OANDA証券** từ lúc bắt đầu (02/2025) đến bản 1.0.0 (11/2026), làm các màn hình home, watchlist, đặt lệnh và position. App đang beta kín trên Google Play và TestFlight cho 100 người do OANDA mời, giao dịch bằng tài khoản thật.",
          "Viết phần cập nhật giá và vị thế realtime. Dữ liệu không bị mất hay sai thứ tự khi mạng chậm, khi đổi tab hoặc khi app chạy nền.",
          "Đưa app OANDA証券 lên màn hình gập và màn hình kép (Pixel Fold, Android Adaptive Apps, iPhone Duo với iOS 27 SDK). Bố cục đổi theo kích thước màn hình; gập, mở hay xoay máy thì app vẫn giữ trạng thái và phiên đăng nhập. Tôi cũng sửa lỗi app bị treo khi đổi chế độ điều hướng hệ thống, phải xử lý cả ở phía native Android.",
          "Đề xuất và dựng mock stream API, mock Remote Config và cách chuyển nhanh giữa API thật với stub API. Cả team code và test được khi backend chưa xong. Tôi có review code cho các thành viên khác.",
          "Dùng GitHub Copilot, sau này là Claude Code, hằng ngày để viết code, debug, dò root cause từ log, review và viết test. Nhờ vậy test phủ được nhiều case hơn, kể cả test thao tác trên giao diện app."
        ],
        en: [
          "Main developer of **SBI FX** order entry: market, IFD, OCO, IFD-OCO, Limit/Stop, Trail and Speed Order, plus order amendment and bulk position closing. I also wrote the P/L calculation in pips and in yen. Integration testing (ITb) found no critical defects.",
          "Main developer alongside the lead on **OANDA証券**, from the start (Feb 2025) to version 1.0.0 (Nov 2026). I worked on the home, watchlist, order entry and position screens. The app is in closed beta on Google Play and TestFlight for 100 users invited by OANDA, who trade on live accounts.",
          "Wrote the real-time price and position updates. No data is lost or out of order when the network is slow, when the user switches tabs or when the app is in the background.",
          "Got the OANDA証券 app working on foldable and dual-screen devices (Pixel Fold, Android Adaptive Apps, iPhone Duo with the iOS 27 SDK). The layout follows the screen size, and the app keeps its state and login session when the device is folded, unfolded or rotated. I also fixed a freeze when switching the system navigation mode, which needed changes on the native Android side.",
          "Proposed and built a mock streaming API, a mock Remote Config and a quick way to switch between the real and stub APIs. The whole team could code and test before the backend was ready. I also review teammates' code.",
          "I use GitHub Copilot, and later Claude Code, every day to write code, debug, trace root causes from logs, review and write tests. Our tests now cover more cases, including UI interaction tests."
        ]
      },
      // Tiêu đề ngắn cho từng gạch đầu dòng ở trên (cùng thứ tự). Có tiêu đề thì công ty này được trình bày dạng lưới nổi bật.
      titles: {
        vi: ["Đặt lệnh SBI FX", "OANDA từ con số 0 đến 1.0.0", "Giá & vị thế realtime", "Màn hình gập & màn hình kép", "Mock API cho cả team", "AI trong công việc hằng ngày"],
        en: ["SBI FX order entry", "OANDA from scratch to 1.0.0", "Real-time prices & positions", "Foldable & dual-screen", "Mock APIs for the team", "AI in daily work"]
      },
      tech: ["Flutter", "Riverpod", "AutoRoute", "SSE", "Auth0", "Platform channel"]
    },
    {
      company: "VinHMS Software JSC",
      role: { vi: "Lập trình viên Mobile (Flutter)", en: "Mobile Developer (Flutter)" },
      start: "2021-11",
      end: "2022-12",
      location: { vi: "Quận 3, TP. HCM", en: "District 3, Ho Chi Minh City" },
      summary: {
        vi: "Developer chính của **CiAMS**, app quản lý tài sản doanh nghiệp (EAM) dùng nội bộ cho nhân viên Vinpearl.",
        en: "Main developer of **CiAMS**, an in-house enterprise asset management (EAM) app for Vinpearl staff."
      },
      highlights: {
        vi: [
          "Giao app đúng hạn dù yêu cầu nghiệp vụ thay đổi liên tục.",
          "Làm chế độ offline: mất mạng app vẫn dùng được, có mạng lại thì tự đồng bộ. Cache bằng SQLite cùng lazy loading **giảm 30%** thời gian tải app.",
          "Làm các nghiệp vụ kiểm kê tài sản bằng quét mã, giao việc và bảo trì, tra cứu thông tin và lịch sử vòng đời tài sản, kho vật tư phụ tùng, báo lỗi kèm ảnh, ghi chỉ số điện nước.",
          "Cùng DevOps và backend đưa Datadog vào app để theo dõi lỗi và hiệu năng trên production."
        ],
        en: [
          "Delivered the app on schedule while the business requirements kept changing.",
          "Built the offline mode: the app works without a connection and syncs by itself once it is back online. SQLite caching and lazy loading cut app load time **by 30%**.",
          "Built asset inventory by code scanning, work orders and maintenance, asset details and lifecycle history, spare-parts stock, fault reports with photos, and utility meter readings.",
          "Worked with DevOps and backend to add Datadog to the app for tracking errors and performance in production."
        ]
      },
      tech: ["Flutter", "GetX", "SQLite", "Firebase", "Datadog"]
    },
    {
      company: "FPT Software",
      role: { vi: "Lập trình viên Mobile (Flutter)", en: "Mobile Developer (Flutter)" },
      start: "2020-11",
      end: "2021-10",
      location: { vi: "TP. Thủ Đức, TP. HCM", en: "Thu Duc City, Ho Chi Minh City" },
      summary: {
        vi: "Làm **DxKit**, app tiện ích cho cư dân khu đô thị.",
        en: "Worked on **DxKit**, a services app for residents of urban developments."
      },
      highlights: {
        vi: [
          "Team Lead nhóm 3 người ở giai đoạn kick-off (03–06/2021). Tôi nhận yêu cầu từ BA, chia task cho từng người và giữ dự án đúng tiến độ.",
          "Điều phối các đợt phát hành tính năng mới và bản sửa lỗi.",
          "Đọc báo cáo lỗi để tìm những lỗi hay lặp lại và sửa dứt điểm."
        ],
        en: [
          "Team lead for a group of 3 during kick-off (Mar–Jun 2021). I took requirements from the BA, split the work between us and kept the project on schedule.",
          "Coordinated feature and bug-fix releases.",
          "Went through bug reports to find recurring defects and fix them for good."
        ]
      },
      tech: ["Flutter", "BLoC", "RxDart", "Provider", "Firebase"]
    },
    {
      company: "Two Media Co., Ltd",
      role: { vi: "Lập trình viên Mobile (Flutter)", en: "Mobile Developer (Flutter)" },
      start: "2020-01",
      end: "2020-10",
      location: { vi: "Quận 1, TP. HCM", en: "District 1, Ho Chi Minh City" },
      summary: {
        vi: "Làm **Mano**, nền tảng kiểm duyệt và xem video.",
        en: "Worked on **Mano**, a video moderation and viewing platform."
      },
      highlights: {
        vi: [
          "Cùng nhóm hoàn thiện app Flutter, gồm quản lý tài khoản và xem video đã kiểm duyệt.",
          "Hỗ trợ đội backend (Golang / Buffalo) làm API tải video lên AWS S3, WebSocket server và client."
        ],
        en: [
          "Finished the Flutter app with the team, covering account management and viewing moderated videos.",
          "Helped the backend team (Golang / Buffalo) build a video upload API to AWS S3 and a WebSocket server and client."
        ]
      },
      tech: ["Flutter", "BLoC", "Firebase", "Golang", "AWS S3"]
    }
  ],

  projects: [
    {
      name: "SBI FX",
      start: "2023-01", end: null,               // dùng cho dải thời gian
      period: { vi: "2023 – nay", en: "2023 – present" },
      domain: { vi: "Giao dịch FX, thị trường Nhật", en: "FX trading, Japan" },
      role: { vi: "Developer, làm chính phần đặt lệnh", en: "Developer, main dev on order entry" },
      tech: ["Flutter", "Riverpod", "AutoRoute", { vi: "Platform channel iOS", en: "iOS platform channel" }],
      link: "https://apps.apple.com/jp/app/sbi%E8%A8%BC%E5%88%B8-fx%E3%82%A2%E3%83%97%E3%83%AA-fx-%E7%82%BA%E6%9B%BF%E3%81%AE%E5%8F%96%E5%BC%95%E3%82%A2%E3%83%97%E3%83%AA/id449512771"
    },
    {
      name: "OANDA証券",
      start: "2025-02", end: null,               // dùng cho dải thời gian
      period: { vi: "2025 – nay", en: "2025 – present" },
      domain: { vi: "Giao dịch FX & CFD, thị trường Nhật", en: "FX & CFD trading, Japan" },
      role: { vi: "Developer chính cùng leader, từ đầu dự án", en: "Main developer with the lead, from day one" },
      tech: ["Flutter", "Riverpod", "SSE", "Auth0", "WebView"],
      link: "https://play.google.com/store/apps/details?id=com.oanda.android.japan"   // iOS chỉ có TestFlight, không có link công khai
    },
    {
      name: "CiAMS",
      start: "2021-11", end: "2022-12",          // dùng cho dải thời gian
      period: "2021 – 2022",
      domain: { vi: "Quản lý tài sản doanh nghiệp (EAM), Vinpearl", en: "Enterprise asset management (EAM), Vinpearl" },
      role: { vi: "Developer chính", en: "Main developer" },
      tech: ["Flutter", "GetX", { vi: "SQLite (offline sync)", en: "SQLite (offline sync)" }, "Firebase", "Datadog"],
      link: "https://apps.apple.com/vn/app/staff-app/id6449700366?l=vi"
    },
    {
      name: "DxKit",
      start: "2020-11", end: "2021-10",          // dùng cho dải thời gian
      lead: ["2021-03", "2021-06"], // giai đoạn làm Team Lead
      period: "2021",
      domain: { vi: "Tiện ích cư dân đô thị", en: "Urban resident services" },
      role: "Developer, Team Lead",
      tech: ["Flutter", "BLoC", "RxDart", "Provider", "Firebase"],
      link: ""
    },
    {
      name: "Mano",
      start: "2020-01", end: "2020-10",          // dùng cho dải thời gian
      period: "2020",
      domain: { vi: "Nền tảng kiểm duyệt video", en: "Video moderation platform" },
      role: "Developer",
      tech: ["Flutter", "BLoC", "Firebase", "Golang"],
      link: ""
    }
  ],

  skills: [
    { group: "Mobile", items: ["Flutter", "Dart", { vi: "Đa nền tảng iOS & Android", en: "Cross-platform iOS & Android" }, "Clean Architecture", "Platform channel (Swift / Kotlin)"] },
    { group: "State management", items: ["Riverpod", "BLoC", "GetX", "RxDart", "Provider", "GetIt"] },
    { group: { vi: "Chất lượng", en: "Quality" }, items: ["Unit / Widget / Integration test", { vi: "Review code", en: "Code review" }, "Mock / stub API"] },
    { group: { vi: "Dữ liệu & dịch vụ", en: "Data & services" }, items: ["SQLite", "Firebase (Crashlytics, FCM, Remote Config)", "NoSQL", "REST API", { vi: "SSE / streaming realtime", en: "SSE / real-time streaming" }, "WebSocket", "AWS S3"] },
    { group: { vi: "Xác thực & nền tảng", en: "Auth & platform" }, items: ["Auth0 / OAuth2 PKCE", { vi: "WebView lai (cookie, header)", en: "Hybrid WebView (cookies, headers)" }, { vi: "Đa ngôn ngữ (ja/en)", en: "Localization (ja/en)" }, { vi: "Màn hình gập & màn hình kép (Android Adaptive Apps, iPhone Duo)", en: "Foldable & dual-screen (Android Adaptive Apps, iPhone Duo)" }, { vi: "Xoay màn hình theo cảm biến", en: "Sensor-based rotation" }] },
    { group: { vi: "AI trong phát triển", en: "AI in development" }, items: ["Claude Code", "GitHub Copilot", { vi: "Viết code & debug với AI", en: "AI-assisted coding & debugging" }, { vi: "Phân tích log", en: "Log analysis" }, { vi: "Sinh test", en: "Test generation" }, { vi: "Viết Skill cho Claude Code (vd OCR bằng Apple Vision chạy trên máy)", en: "Custom Claude Code Skills (e.g. on-device OCR with Apple Vision)" }] },
    { group: { vi: "Giám sát & công cụ", en: "Monitoring & tools" }, items: ["Datadog", "Jira", "Backlog", "Git (GitHub, GitLab)"] },
    { group: { vi: "Khác", en: "Other" }, items: ["Android (Java, MVC)", { vi: "Golang / Buffalo (cơ bản)", en: "Golang / Buffalo (basic)" }, "OOP", { vi: "Cấu trúc dữ liệu & giải thuật", en: "Data structures & algorithms" }] },
    { group: { vi: "Làm việc nhóm", en: "Teamwork" }, items: [{ vi: "Dẫn dắt nhóm nhỏ", en: "Leading small teams" }, { vi: "Chia việc theo yêu cầu từ BA", en: "Planning work from BA requirements" }, { vi: "Phối hợp UX/UI, backend, DevOps", en: "Working with UX/UI, backend, DevOps" }, { vi: "Khách hàng Nhật (qua BrSE)", en: "Japanese clients (via BrSE)" }] }
  ],

  education: [
    {
      school: { vi: "Học viện Công nghệ Bưu chính Viễn thông (PTIT), TP. HCM", en: "Posts & Telecommunications Institute of Technology (PTIT), HCMC" },
      degree: { vi: "Kỹ sư Công nghệ Đa phương tiện", en: "Engineer's Degree in Multimedia Technology" },
      start: "2014",
      end: "2019"
    }
  ],

  certifications: [],

  languages: [
    { name: { vi: "Tiếng Anh", en: "English" }, level: { vi: "Đọc hiểu tài liệu kỹ thuật", en: "Reading technical documentation" } }
  ],

  // Lời nhận xét từ sếp / đồng nghiệp cũ (vd lấy từ LinkedIn Recommendations). Để [] nếu chưa có.
  testimonials: []
};
