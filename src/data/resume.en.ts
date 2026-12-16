import type { ResumeData } from "./resume.ts";

const FRONT_END_COURSE =
  "Front-End Web Designer Training Course, Taiwan government-funded youth program (產業新尖兵計畫)";

export const resumeDataEn: ResumeData = {
  personalInfo: {
    name: "Zhenrong Wu",
    title: "Software Designer",
    email: "tim4224171@gmail.com",
    location: "Kaohsiung, Taiwan",
  },
  education: [
    {
      institution: "Ling Tung University",
      degree: "Bachelor's degree, Digital Media Design and Business Administration",
      period: "2018 - 2022",
    },
  ],
  workExperience: [
    {
      position: "Unity Engineer",
      company: "Cangshi Technology Co., Ltd. (藏識科技有限公司)",
      location: "Kaohsiung, Taiwan",
      period: "2026.05 - Present",
      responsibilities: [
        "Develop drone simulator software with Unity and C#",
        "Optimize performance and fix bugs across the PC, mobile and VR (HTC, Meta) versions of the simulator",
        "Resolve SonarQube findings: fixed 240 bugs, reviewed 14 security hotspots, cut code smells from 1,205 to 6 and added tests that raised coverage from 59.8% to 92.6%, passing the Quality Gate with A ratings on all four measures",
        "Address 168 app-side findings from an MDASH source code scan, fixing 154 (including 6 critical and 27 high) and documenting the reasons and risks for the rest",
        "Discuss requirements with the PM and clarify feature specifications",
        "Handle application packaging, release and version updates",
        "Onboard new team members to the project",
      ],
    },
    {
      position: "Instructor",
      company:
        "AI Front-End Engineer Training Course, Taiwan government-funded youth program (產業新尖兵計畫)",
      location: "Taipei, Taiwan",
      period: "2026.01 - 2026.02",
      responsibilities: [
        "Taught UI/UX design and front-end implementation concepts",
        "Guided students through their capstone projects and final presentations",
      ],
    },
    {
      position: "Software Project Engineer",
      company: "Zongwei Technology Co., Ltd. (宗偉科技有限公司)",
      location: "Kaohsiung, Taiwan",
      period: "2025.11 - 2026.05",
      responsibilities: [
        "Analyzed legacy ERP code, traced issues and fixed defects",
        "Designed and developed RDLC reports for the accounting module to present and export financial data",
        "Planned the back-end architecture of a new production management module to address the tight coupling of the old one",
        "Led core feature development and process rollout for the first half of the new production management module",
        "Carried out end-to-end development and data integration from WPF to SQL Server",
      ],
    },
    {
      position: "Instructor",
      company: FRONT_END_COURSE,
      location: "Taichung, Taiwan",
      period: "2025.07 - 2025.08",
      responsibilities: [
        "Taught Bootstrap, JavaScript, jQuery, React, PHP, Git and GitHub",
        "Guided students through their capstone projects and final presentations",
      ],
    },
    {
      position: "Front-End Engineer (Remote)",
      company: "Yuanshan Chuangpin Co., Ltd. (遠山創品有限公司)",
      location: "Kaohsiung, Taiwan",
      period: "2025.05 - 2026.09",
      responsibilities: [
        "Developed front-end features for LINE Official Accounts, mainly with React and Next.js",
        "Built responsive layouts and reusable UI components",
        "Integrated back-end APIs and handled state and error scenarios",
        "Set up GA and GTM event tracking and tag management to support performance analysis",
      ],
    },
    {
      position: "Instructor",
      company: FRONT_END_COURSE,
      location: "Taichung, Taiwan",
      period: "2025.01 - 2025.03",
      responsibilities: [
        "Taught JavaScript, jQuery, PHP, MySQL, Git and GitHub",
        "Guided students through their capstone projects and final presentations",
      ],
    },
    {
      position: "Unity Engineer (Hybrid)",
      company: "Nobollel Inc.",
      location: "Kaohsiung, Taiwan",
      period: "2022.08 - 2024.01",
      responsibilities: [
        "Integrated back-end APIs with C#",
        "Implemented game menus and user flows",
        "Independently developed gameplay and features for hyper-casual games",
        "Integrated ad SDKs, then tested and released them",
        "Built internal Unity tools to speed up development",
      ],
    },
    {
      position: "Intern",
      company: "Hongyuan Digital Entertainment Co., Ltd. (弘遠數位娛樂股份有限公司)",
      location: "Kaohsiung, Taiwan",
      period: "2020.07 - 2020.12",
      responsibilities: [
        "Independently came up with gameplay ideas and core mechanics",
        "Worked with the art team to integrate game content",
        "Developed game features and helped with troubleshooting",
      ],
    },
  ],
  competitions: [
    {
      name: "Faust Game Jam 2026",
      year: "2026/10",
      result: "Participant",
      url: "https://wanderviewer.itch.io/deep-sea-gambler",
      description:
        "Theme: Breath. A 2D side-scrolling liar's dice game where oxygen is the stake. I developed every feature of the game.",
    },
    {
      name: "Global Game Jam 2026",
      year: "2026/01",
      result: "Participant",
      url: "https://wanderviewer.itch.io/whos-cat-ching-naps",
      description:
        "Theme: Mask. A 2D game. I mainly handled project management and the core programming.",
    },
    {
      name: "Global Game Jam 2025",
      year: "2025/01",
      result: "Participant",
      url: "https://wanderviewer.itch.io/babble-bubble",
      description: "Theme: Bubble. A 2D game. I mainly built all of the gameplay and led the team.",
    },
    {
      name: "Global Game Jam 2024",
      year: "2024/01",
      result: "Participant",
      url: "https://globalgamejam.org/games/2024/team3-8",
      description:
        "Theme: Make Me Laugh. A 2D game. I mainly handled feature integration and led the team.",
    },
    {
      name: "Global Game Jam 2023",
      year: "2023/02",
      result: "Participant",
      description:
        "Theme: Roots. A 2D game made with my coworkers. I mainly worked on the interface features.",
    },
    {
      name: "Bahamut ACG Creation Contest, Game Category (巴哈姆特 ACG 創作大賽)",
      year: "2022/06",
      result: "Shortlisted",
      description: "University graduation project",
    },
    {
      name: "Vision Get Wild Award, PC Game Category (放視大賞)",
      year: "2022/05",
      result: "Shortlisted",
      description: "University graduation project",
    },
    {
      name: "Global Game Jam 2022",
      year: "2022/01",
      result: "Participant",
      description:
        "Theme: Duality. A 2D game. I mainly handled the core gameplay and feature integration.",
    },
    {
      name: "National Collegiate Programming Geek Challenge (全國大專程式設計極客挑戰賽)",
      year: "2021/11",
      result: "Finalist",
      description: "Completed many small games within a short time limit",
    },
    {
      name: "Global Game Jam 2021",
      year: "2021/01",
      result: "Participant",
      description: "Theme: Lost and Found. A 2D game. I mainly worked on the monster AI.",
    },
    {
      name: "DIGI+ Talent Digital Rising Star Awards (數位新星大賞)",
      year: "2020/12",
      result: "Special Selection",
      description: "Joined with my fellow interns. I mainly worked on a boxing game.",
    },
    {
      name: "Faust Game Jam 2020",
      year: "2020/08",
      result: "Participant",
      url: "https://wanderviewer.itch.io/ctrls",
      description:
        "Theme: Save Yourself, Not the World. A 2D game. I mainly worked on the user interface and feature integration.",
    },
    {
      name: "Global Game Jam 2020",
      year: "2020/01",
      result: "Participant",
      description: "Theme: Repair. A 2D game. I mainly worked on the user interface.",
    },
  ],
  achievements: [
    {
      title: "2026 ZEPRO RUN Kaohsiung",
      period: "2026.04",
      description: "Completed the 21 km race of the national half marathon series",
      highlights: [
        "My first half marathon",
        "Pushed through fatigue to the finish line",
        "Stayed focused on my own pace",
      ],
    },
    {
      title: "Visiting Former Coworkers in Japan",
      period: "2024.10",
      description: "A 6-day trip to Tokyo to see my former coworkers",
      highlights: [
        "Kept a promise to friends",
        "Grew in independent thinking and problem solving",
        "Came to appreciate the importance of international languages",
      ],
    },
    {
      title: "Walking Around Taiwan",
      period: "2024.02",
      description: "Walked about 900 km around Taiwan in 30 days",
      highlights: [
        "In memory of my father",
        "Saw the beauty of Taiwan once again",
        "A conversation with myself",
        "Heard the stories of strangers along the way",
        "Reunited with friends",
      ],
    },
    {
      title: "41st Sun Moon Lake Swimming Carnival",
      period: "2023.09",
      description: "Swam about 3,000 m across Sun Moon Lake at the international event",
      highlights: [
        "My first open-water swim event",
        "Dared to try something I had never done",
        "Enjoyed sharing the experience with friends",
      ],
    },
    {
      title: "Cycling Around Taiwan",
      period: "2019.07",
      description: "Cycled about 1,200 km around Taiwan in 9 days",
      highlights: [
        "Kept a promise to my cousin",
        "Pushed my own limits",
        "Saw the beauty of Taiwan",
        "Met and said goodbye to fellow riders",
      ],
    },
    {
      title: "Youth Employment Pilot Program",
      period: "2017.08 - 2018.09",
      description: "Took part in the government's year-long youth employment program",
      highlights: [
        "Moved north on my own",
        "Met people from different countries",
        "Learned to work with others",
        "Became financially independent",
        "Learned on my own initiative",
      ],
    },
    {
      title: "First Trip Abroad",
      period: "2017.06",
      description: "A 5-day solo trip to Kyoto, Osaka, Kobe and Nara in Japan",
      highlights: [
        "Took a flight on my own",
        "Documented local culture and scenery along the way",
        "Grew in independent thinking and problem solving",
      ],
    },
  ],
};
