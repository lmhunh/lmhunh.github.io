export type Locale = 'en' | 'vi';

export const defaultLocale: Locale = 'en';
export const locales: readonly Locale[] = ['en', 'vi'];

export function getLocaleFromUrl(url: URL): Locale {
  const { pathname } = url;
  if (pathname === '/vi' || pathname.startsWith('/vi/')) {
    return 'vi';
  }
  return 'en';
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/vi' || pathname === '/vi/') {
    return '/';
  }
  if (pathname.startsWith('/vi/')) {
    return pathname.slice(3);
  }
  return pathname || '/';
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') {
    return normalized;
  }
  return normalized === '/' ? '/vi' : `/vi${normalized}`;
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  return localizePath(basePath, targetLocale);
}

export const ui = {
  en: {
    siteName: 'HUNH — Core Terminal',
    skipToContent: 'Skip to main content',
    homeAria: 'HUNH Home',
    avatarAlt: 'HUNH retro avatar',
    mainNavLabel: 'Main navigation',
    quickLinksLabel: 'Quick links',
    langSwitchLabel: 'Language switcher',
    footerTagline: 'HUNH · Scientific Research · Knowledge · Exploration',
    defaultDescription:
      'HUNH — Scientific Research, Knowledge & Exploration. Central navigation hub and academic archive.',
    nav: {
      home: 'Home',
      about: 'About Me',
      research: 'Research & Papers',
      studies: 'Studies & Notes',
      blog: 'Personal Blog',
      projects: 'Projects',
      resources: 'Resources',
      contact: 'Contact',
    },
    quickLinks: {
      blog: 'Blog',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      research: 'Research',
      notes: 'Notes',
      resources: 'Resources',
    },
    hero: {
      greetingLine1: 'Hello.',
      greetingLine2: "I'm HUNH.",
      subtitlePrefix: 'Welcome to my personal research space — Explore, ',
      subtitleResearch: 'Research',
      subtitleMid: ' and ',
      subtitleShare: 'Share',
      subtitleSuffix: ' scientific knowledge.',
      cta: 'Explore My Research →',
      interestsLabel: 'Personal research interests',
      interests: [
        'Physics & Materials Science',
        'Computational Science',
        'Music & Art',
        'Lifelong Learning',
      ],
    },
    home: {
      title: 'Home - Core Terminal',
      heading: 'SYSTEM DASHBOARD',
      description: 'Central navigation hub and online scientific archive.',
      lead: 'Central navigation hub and online scientific archive.',
      heroAria: 'Introduction and visual feed',
      visualAlt: 'Terminal Visual Feed GIF',
      visualCaption: 'Terminal Visual Feed [LIVE GIF]',
      quickLinksHeading: 'Quick links',
      dashboardHeading: 'Scientific Information Dashboard',
      dashboardAria: 'Recent scientific notes, publications, and projects',
      recentNotes: 'Recent Scientific Notes',
      allNotes: 'All Notes →',
      emptyNotes: 'No English scientific notes published yet.',
      latestBlogResearch: 'Latest Blog & Research',
      allPosts: 'All Posts →',
      emptyBlog: 'No English blog entries published yet.',
      emptyResearch: 'Research papers archive is being prepared.',
      currentProjects: 'Current Research & Projects',
      viewProjects: 'View Projects →',
      scientificResources: 'Scientific Resources',
      browseResources: 'Browse Resources →',
      resourcePhysicsTitle: 'Physics & Materials Science',
      resourcePhysicsDesc: 'Raman spectroscopy references, solid-state physics notes, and lab guides.',
      resourceCompTitle: 'Computational Science',
      resourceCompDesc: 'Python (NumPy, SciPy), signal processing, and numerical modeling references.',
    },
    about: {
      title: 'About Me - Core Terminal',
      heading: 'ABOUT ME',
      description: 'Personal background, skills, research directions, and goals.',
      sectionPersonal: 'Personal Information',
      avatarAlt: 'Animated avatar of HUNH',
      intro1:
        'Hello, this is the personal archive of HUNH — a space for study materials, scientific research, and technical notes.',
      intro2:
        'Personal biography, research directions, and academic activities are being updated.',
      sectionSkills: 'Skills & Tools',
      skill1: 'Skill 1: To be updated...',
      skill2: 'Skill 2: To be updated...',
      sectionGoals: 'Goals',
      goalsText: 'Study and research goals will be updated here...',
    },
    research: {
      title: 'Research & Papers - Core Terminal',
      heading: 'RESEARCH & PAPERS',
      description: 'Collection of research reports, papers, and technical analyses.',
      listHeading: 'RESEARCH REPORTS & PAPERS',
      emptyMessage: 'No English entries in src/content/research/ yet.',
      backLabel: 'Back to Research',
    },
    studies: {
      title: 'Studies & Notes - Core Terminal',
      heading: 'STUDIES & NOTES',
      description: 'Academic notes, course materials, and study logs.',
      visualAlt: 'Chemistry 12 study reference sheet',
      visualCaption: 'Reference material: Chemistry 12 study notes.',
      listHeading: 'LESSONS & STUDY NOTES',
      emptyMessage: 'No English entries in src/content/studies/ yet.',
      backLabel: 'Back to Studies',
    },
    blog: {
      title: 'Personal Blog - Core Terminal',
      heading: 'PERSONAL BLOG',
      description: 'Personal journal, perspectives, and reflections.',
      badgeAlt: 'Retro icon',
      listHeading: 'BLOG POSTS & REFLECTIONS',
      emptyMessage: 'No English entries in src/content/blog/ yet.',
      backLabel: 'Back to Blog',
    },
    projects: {
      title: 'Projects - Core Terminal',
      heading: 'PROJECTS',
      description: 'Personal projects, source code, and technical experiments by HUNH.',
      listHeading: 'Projects & Experiments',
    },
    resources: {
      title: 'Resources - Core Terminal',
      heading: 'RESOURCES',
      description: 'References, scientific tools, computational software, and useful links.',
      listHeading: 'Research Materials & Tools',
      physicsTitle: '🔬 Physics & Materials Science',
      physicsDesc: 'References on Raman spectroscopy, materials characterization, and experimental analysis.',
      compTitle: '💻 Computational Science',
      compDesc: 'Python libraries (NumPy, SciPy), signal processing scripts, and numerical simulations.',
      archiveTitle: '📚 Archive & References',
      archiveDesc: 'Curated textbooks, lecture notes, and reliable academic websites.',
    },
    contact: {
      title: 'Contact - Core Terminal',
      heading: 'CONTACT',
      description: 'Contact information for HUNH.',
      listHeading: 'Contact Information',
      emailLabel: '✉️ Email',
      githubLabel: '🌐 GitHub',
    },
    notFound: {
      title: '404 - Page Not Found - Core Terminal',
      heading: 'ERROR 404: FILE NOT FOUND',
      description: 'The requested page could not be found on Core Terminal.',
      noticeTitle: '⚠️ SYSTEM NOTICE',
      noticeDesc: 'The requested resource does not exist or has been moved.',
      backBefore: 'Please select a section from the navigation bar or return to the ',
      backLink: 'home page',
      backAfter: '.',
    },
    post: {
      breadcrumbLabel: 'Breadcrumb',
      home: 'Home',
      publishedOn: 'Published on:',
      tags: 'Tags:',
      backToTop: 'Back to Top',
      backToIndex: 'Back to Index',
    },
  },
  vi: {
    siteName: 'HUNH — Core Terminal',
    skipToContent: 'Chuyển tới nội dung chính',
    homeAria: 'Trang chủ HUNH',
    avatarAlt: 'Ảnh đại diện retro của HUNH',
    mainNavLabel: 'Điều hướng chính',
    quickLinksLabel: 'Liên kết nhanh',
    langSwitchLabel: 'Chuyển đổi ngôn ngữ',
    footerTagline: 'HUNH · Nghiên cứu khoa học · Tri thức · Khám phá',
    defaultDescription:
      'HUNH — Nghiên cứu khoa học, Tri thức & Khám phá. Trạm điều hướng trung tâm và lưu trữ học thuật.',
    nav: {
      home: 'Trang chủ',
      about: 'Giới thiệu',
      research: 'Nghiên cứu',
      studies: 'Học tập & Ghi chép',
      blog: 'Blog cá nhân',
      projects: 'Dự án',
      resources: 'Tài nguyên',
      contact: 'Liên hệ',
    },
    quickLinks: {
      blog: 'Blog',
      projects: 'Dự án',
      about: 'Giới thiệu',
      contact: 'Liên hệ',
      research: 'Nghiên cứu',
      notes: 'Ghi chép',
      resources: 'Tài nguyên',
    },
    hero: {
      greetingLine1: 'Xin chào.',
      greetingLine2: 'Tôi là HUNH.',
      subtitlePrefix: 'Chào mừng đến không gian nghiên cứu cá nhân — Khám phá, ',
      subtitleResearch: 'Nghiên cứu',
      subtitleMid: ' và ',
      subtitleShare: 'Chia sẻ',
      subtitleSuffix: ' tri thức khoa học.',
      cta: 'Khám phá nghiên cứu →',
      interestsLabel: 'Lĩnh vực nghiên cứu quan tâm',
      interests: [
        'Vật lý & Khoa học Vật liệu',
        'Khoa học Tính toán',
        'Âm nhạc & Nghệ thuật',
        'Tự học suốt đời',
      ],
    },
    home: {
      title: 'Trang chủ - Core Terminal',
      heading: 'SYSTEM DASHBOARD',
      description: 'Trạm điều hướng trung tâm và quản lý dữ liệu trực tuyến.',
      lead: 'Trạm điều hướng trung tâm và quản lý dữ liệu trực tuyến.',
      heroAria: 'Giới thiệu và khung hình trực quan',
      visualAlt: 'Ảnh động Terminal Visual Feed',
      visualCaption: 'Terminal Visual Feed [LIVE GIF]',
      quickLinksHeading: 'Liên kết nhanh',
      dashboardHeading: 'Bảng thông tin khoa học',
      dashboardAria: 'Ghi chép khoa học, bài viết và dự án gần đây',
      recentNotes: 'Ghi chép khoa học gần đây',
      allNotes: 'Tất cả ghi chép →',
      emptyNotes: 'Chưa có ghi chép khoa học tiếng Việt nào.',
      latestBlogResearch: 'Blog & Nghiên cứu mới nhất',
      allPosts: 'Tất cả bài viết →',
      emptyBlog: 'Chưa có bài viết blog tiếng Việt nào.',
      emptyResearch: 'Kho lưu trữ bài nghiên cứu tiếng Việt đang được cập nhật.',
      currentProjects: 'Nghiên cứu & Dự án hiện tại',
      viewProjects: 'Xem dự án →',
      scientificResources: 'Tài nguyên khoa học',
      browseResources: 'Xem tài nguyên →',
      resourcePhysicsTitle: 'Vật lý & Khoa học Vật liệu',
      resourcePhysicsDesc: 'Tài liệu phổ học Raman, ghi chép vật lý chất rắn và hướng dẫn thí nghiệm.',
      resourceCompTitle: 'Khoa học Tính toán',
      resourceCompDesc: 'Thư viện Python (NumPy, SciPy), xử lý tín hiệu và mô phỏng số.',
    },
    about: {
      title: 'Giới thiệu - Core Terminal',
      heading: 'GIỚI THIỆU',
      description: 'Thông tin cá nhân, kỹ năng, định hướng nghiên cứu và mục tiêu.',
      sectionPersonal: 'Thông Tin Cá Nhân',
      avatarAlt: 'Ảnh đại diện động của HUNH',
      intro1:
        'Xin chào, đây là trạm lưu trữ cá nhân của HUNH — nơi tổng hợp tài liệu học tập, nghiên cứu và những ghi chép tản mạn.',
      intro2:
        'Nội dung giới thiệu bản thân, định hướng nghiên cứu và hoạt động cá nhân đang được cập nhật dần.',
      sectionSkills: 'Kỹ Năng & Công Cụ',
      skill1: 'Kỹ năng 1: Cập nhật thông tin tại đây...',
      skill2: 'Kỹ năng 2: Cập nhật thông tin tại đây...',
      sectionGoals: 'Mục Tiêu',
      goalsText: 'Cập nhật mục tiêu học tập và sự nghiệp tại đây...',
    },
    research: {
      title: 'Nghiên cứu & Bài báo - Core Terminal',
      heading: 'NGHIÊN CỨU & BÀI BÁO',
      description: 'Tổng hợp các bài báo cáo, công trình nghiên cứu và phân tích kỹ thuật.',
      listHeading: 'DANH SÁCH BÁO CÁO NGHIÊN CỨU',
      emptyMessage: 'Chưa có bài viết tiếng Việt nào trong thư mục src/content/research/.',
      backLabel: 'Quay lại Nghiên cứu',
    },
    studies: {
      title: 'Học tập & Ghi chép - Core Terminal',
      heading: 'HỌC TẬP & GHI CHÉP',
      description: 'Ghi chép học thuật, tài liệu môn học và nhật ký đào tạo.',
      visualAlt: 'Bảng ghi chép Hóa học 12',
      visualCaption: 'Tư liệu minh họa: Bảng ghi chú Hóa học 12.',
      listHeading: 'DANH SÁCH BÀI HỌC VÀ GHI CHÉP',
      emptyMessage: 'Chưa có bài viết tiếng Việt nào trong thư mục src/content/studies/.',
      backLabel: 'Quay lại Ghi chép',
    },
    blog: {
      title: 'Blog cá nhân - Core Terminal',
      heading: 'BLOG CÁ NHÂN',
      description: 'Nhật ký cá nhân, tản mạn góc nhìn và trải nghiệm đời sống.',
      badgeAlt: 'Biểu tượng retro',
      listHeading: 'DANH SÁCH BÀI VIẾT TẢN MẠN',
      emptyMessage: 'Chưa có bài viết tiếng Việt nào trong thư mục src/content/blog/.',
      backLabel: 'Quay lại Blog',
    },
    projects: {
      title: 'Dự án - Core Terminal',
      heading: 'DỰ ÁN',
      description: 'Tổng hợp các dự án cá nhân, mã nguồn và thử nghiệm kỹ thuật của HUNH.',
      listHeading: 'Dự án & Thử nghiệm',
    },
    resources: {
      title: 'Tài nguyên - Core Terminal',
      heading: 'TÀI NGUYÊN',
      description: 'Tài liệu tham khảo, công cụ khoa học, phần mềm tính toán và liên kết hữu ích.',
      listHeading: 'Tài liệu & Công cụ nghiên cứu',
      physicsTitle: '🔬 Vật lý & Khoa học Vật liệu',
      physicsDesc: 'Tổng hợp tài liệu tham khảo về phổ học Raman, vật liệu và phân tích thí nghiệm.',
      compTitle: '💻 Khoa học Tính toán',
      compDesc: 'Thư viện Python (NumPy, SciPy), script xử lý tín hiệu và mô phỏng số.',
      archiveTitle: '📚 Kho lưu trữ & Tham khảo',
      archiveDesc: 'Danh sách sách, giáo trình và các trang web học thuật đáng tin cậy.',
    },
    contact: {
      title: 'Liên hệ - Core Terminal',
      heading: 'LIÊN HỆ',
      description: 'Thông tin liên hệ của HUNH.',
      listHeading: 'Thông tin liên hệ',
      emailLabel: '✉️ Email',
      githubLabel: '🌐 GitHub',
    },
    notFound: {
      title: '404 - Không tìm thấy trang - Core Terminal',
      heading: 'LỖI 404: KHÔNG TÌM THẤY TÀI NGUYÊN',
      description: 'Không tìm thấy trang bạn yêu cầu trên Core Terminal.',
      noticeTitle: '⚠️ THÔNG BÁO HỆ THỐNG',
      noticeDesc: 'Tài nguyên bạn yêu cầu không tồn tại hoặc đã được di chuyển khỏi hệ thống.',
      backBefore: 'Vui lòng chọn một phân mục trên thanh điều hướng hoặc quay lại ',
      backLink: 'trang chủ',
      backAfter: '.',
    },
    post: {
      breadcrumbLabel: 'Đường dẫn',
      home: 'Trang chủ',
      publishedOn: 'Đăng ngày:',
      tags: 'Thẻ:',
      backToTop: 'Lên đầu trang',
      backToIndex: 'Quay lại danh sách',
    },
  },
} as const;
