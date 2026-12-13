import type { Locale } from "./locale.ts";
import { toChineseNumber } from "../utils/yearsOfExperience.ts";

type AccentedTitle = { plain: string; accent: string };

export type Messages = {
  siteName: string;
  nav: { home: string; about: string; portfolio: string; resume: string };
  toggleMenu: string;
  language: string;
  backToTop: string;
  loader: { progress: string; loading: string; done: string };
  notFound: { message: string; backHome: string };
  home: {
    greeting: AccentedTitle;
    titles: readonly string[];
    titlesLabel: string;
    intro: { before: string; accent: string; after: string };
    viewPortfolio: string;
    photoAlt: string;
  };
  about: {
    title: AccentedTitle;
    introTitle: string;
    intro: string;
    experience: {
      beforeYears: string;
      years: (count: number) => string;
      betweenYears: string;
      teaching: string;
      afterTeaching: string;
    };
    skills: string;
    tools: string;
    hobbiesTitle: string;
    hobbies: { anime: string; fitness: string; reading: string };
    quote: string;
  };
  portfolio: {
    title: AccentedTitle;
    lead: string;
    viewDetails: string;
    viewDetailsOf: (title: string) => string;
    technologies: string;
    completedOn: (date: string) => string;
    visit: string;
    back: string;
    backOf: (title: string) => string;
  };
  resume: {
    title: AccentedTitle;
    lead: string;
    download: string;
    downloadLabel: string;
    pdfUrl: string;
    pdfFileName: string;
    documentTitle: (name: string) => string;
    work: string;
    education: string;
    competitions: string;
    achievements: string;
  };
};

export const MESSAGES: Record<Locale, Messages> = {
  zh: {
    siteName: "我的網站",
    nav: { home: "首頁", about: "關於我", portfolio: "作品集", resume: "履歷" },
    toggleMenu: "切換導覽選單",
    language: "語言",
    backToTop: "返回頁面頂部",
    loader: { progress: "頁面載入進度", loading: "頁面載入中", done: "頁面載入完成" },
    notFound: { message: "找不到頁面", backHome: "返回首頁" },
    home: {
      greeting: { plain: "Hi! 我是", accent: "吳振榮" },
      titles: ["軟體設計師", "遊戲開發者", "網頁開發者", "自由接案者", "授課講師"],
      titlesLabel: "我是軟體設計師、遊戲開發者、網頁開發者、自由接案者、授課講師",
      intro: {
        before:
          "每一個專案對我來說，都像是自己的孩子一樣珍貴。我用心呵護和投入熱情，因為這是我所熱愛的領域。在這個瞬息萬變的數位時代，我始終保持著學習的熱忱與行動力。",
        accent: "持續思考與成長",
        after:
          "，是我認為成為一名優秀軟體設計師最重要的核心能力。這份熱情與堅持，讓我在每一次挑戰中都能全力以赴，並從中找到成就感與喜悅。",
      },
      viewPortfolio: "查看作品集",
      photoAlt: "吳振榮個人照",
    },
    about: {
      title: { plain: "關於", accent: "我" },
      introTitle: "專業簡介",
      intro:
        "大家好，我來自台灣，目前是一位軟體設計師，主要使用 Unity 開發無人機模擬器與 VR 版本。也做過遊戲、網頁應用程式與企業系統，致力於帶給使用者良好的體驗。",
      experience: {
        beforeYears: "擁有",
        years: (count) => `${toChineseNumber(count)}年以上`,
        betweenYears: "的軟體開發經驗，以及",
        teaching: "半年",
        afterTeaching: "程式教學經驗。專長涵蓋模擬器與 VR 應用、遊戲開發，以及網頁前端技術。",
      },
      skills: "接觸過的專業技能",
      tools: "使用過的工具",
      hobbiesTitle: "除了編程，我還喜歡以下活動：",
      hobbies: { anime: "看動漫", fitness: "健身", reading: "閱讀" },
      quote: "「努力創造能夠改變世界的數位產品！」",
    },
    portfolio: {
      title: { plain: "作品", accent: "集" },
      lead: "以下是我的部分作品，涵蓋了遊戲開發、網頁設計和應用程式開發等領域。",
      viewDetails: "查看詳細資料",
      viewDetailsOf: (title) => `查看 ${title} 詳細資料`,
      technologies: "使用技術：",
      completedOn: (date) => `完成日期：${date}`,
      visit: "查看作品",
      back: "返回",
      backOf: (title) => `返回 ${title} 卡片正面`,
    },
    resume: {
      title: { plain: "履", accent: "歷" },
      lead: "歡迎了解我的經歷和個人成就",
      download: "下載履歷",
      downloadLabel: "下載履歷 PDF 檔案",
      pdfUrl: "/resume.pdf",
      pdfFileName: "吳振榮履歷.pdf",
      documentTitle: (name) => `${name}履歷`,
      work: "工作經驗",
      education: "教育背景",
      competitions: "競賽經驗",
      achievements: "個人成就",
    },
  },
  en: {
    siteName: "My Website",
    nav: { home: "Home", about: "About", portfolio: "Portfolio", resume: "Resume" },
    toggleMenu: "Toggle navigation menu",
    language: "Language",
    backToTop: "Back to top",
    loader: { progress: "Page loading progress", loading: "Page loading", done: "Page loaded" },
    notFound: { message: "Page not found", backHome: "Back to home" },
    home: {
      greeting: { plain: "Hi! I'm ", accent: "Zhenrong Wu" },
      titles: ["Software designer", "Game developer", "Web developer", "Freelancer", "Instructor"],
      titlesLabel:
        "I'm a software designer, game developer, web developer, freelancer and instructor",
      intro: {
        before:
          "Every project is as precious to me as a child of my own. I care for each one with passion, because this is the field I love. In a digital world that never stops changing, I stay eager to learn and quick to act. ",
        accent: "Continuous thinking and growth",
        after:
          " is, to me, the most important quality of a good software designer. That passion and persistence help me give my all to every challenge and find joy and fulfillment in it.",
      },
      viewPortfolio: "View my work",
      photoAlt: "Portrait of Zhenrong Wu",
    },
    about: {
      title: { plain: "About ", accent: "Me" },
      introTitle: "Professional summary",
      intro:
        "Hello! I'm a software designer from Taiwan, currently building a drone simulator and its VR version with Unity. I've also worked on games, web applications and enterprise systems, and I'm dedicated to giving users a great experience.",
      experience: {
        beforeYears: "I have",
        years: (count) => `${count}+ years`,
        betweenYears: "of software development experience and",
        teaching: "6 months",
        afterTeaching:
          "of experience teaching programming. My expertise covers simulators and VR applications, game development and front-end web technologies.",
      },
      skills: "Skills I've worked with",
      tools: "Tools I've used",
      hobbiesTitle: "Besides coding, I also enjoy:",
      hobbies: { anime: "Anime", fitness: "Working out", reading: "Reading" },
      quote: '"Striving to create digital products that can change the world!"',
    },
    portfolio: {
      title: { plain: "My ", accent: "Portfolio" },
      lead: "A selection of my work across game development, web design and application development.",
      viewDetails: "View details",
      viewDetailsOf: (title) => `View details of ${title}`,
      technologies: "Technologies:",
      completedOn: (date) => `Completed: ${date}`,
      visit: "View project",
      back: "Back",
      backOf: (title) => `Back to the front of the ${title} card`,
    },
    resume: {
      title: { plain: "My ", accent: "Resume" },
      lead: "Get to know my experience and personal achievements",
      download: "Download resume",
      downloadLabel: "Download resume as PDF",
      pdfUrl: "/resume-en.pdf",
      pdfFileName: "Zhenrong-Wu-Resume.pdf",
      documentTitle: (name) => `${name} - Resume`,
      work: "Work Experience",
      education: "Education",
      competitions: "Competitions",
      achievements: "Personal Achievements",
    },
  },
};
