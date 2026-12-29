// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "Conference papers and preprints, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-awards-and-achievements",
          title: "Awards and Achievements",
          description: "Awards, achievements, and travel grants I have received.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/awards/";
          },
        },{id: "news-started-a-research-internship-at-the-robotics-amp-amp-mobility-lab",
          title: 'Started a research internship at the Robotics &amp;amp;amp; Mobility Lab',
          description: "",
          section: "News",},{id: "news-undergraduate-research-award-top-5-of-all-graduating-students-for-autonomous-driving-waypoint-generation",
          title: '🎉 Undergraduate Research Award (top 5 of all graduating students) for autonomous driving...',
          description: "",
          section: "News",},{id: "news-graduated-from-unist-one-year-early",
          title: 'Graduated from UNIST one year early',
          description: "",
          section: "News",},{id: "news-admitted-to-the-graduate-school-of-artificial-intelligence-at-unist",
          title: 'Admitted to the Graduate School of Artificial Intelligence at UNIST',
          description: "",
          section: "News",},{id: "news-started-an-internship-at-ai-innovation-park-developing-a-time-series-ai-model-for-power-prediction",
          title: 'Started an internship at AI Innovation Park, developing a time-series AI model for...',
          description: "",
          section: "News",},{id: "news-passed-the-first-round-of-the-2025-hyundai-motor-group-autonomous-driving-challenge",
          title: '🎉 Passed the first round of the 2025 Hyundai Motor Group Autonomous Driving...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/hyun_1_1/";
            },},{id: "news-passed-the-second-round-of-the-2025-hyundai-motor-group-autonomous-driving-challenge",
          title: '🎉 Passed the second round of the 2025 Hyundai Motor Group Autonomous Driving...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/hyun_1_1_2/";
            },},{id: "news-3rd-place-in-the-preliminary-round-of-the-2025-hyundai-motor-group-autonomous-driving-challenge",
          title: '🎉 3rd place in the preliminary round of the 2025 Hyundai Motor Group...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/hyun_1_2/";
            },},{id: "news-first-paper-accepted-to-ieee-iv-2025-the-flagship-conference-of-ieee-itss",
          title: '🎉 First paper accepted to IEEE IV 2025, the flagship conference of IEEE...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025_IV/";
            },},{id: "news-attended-the-36th-ieee-intelligent-vehicles-symposium-ieee-iv-2025",
          title: 'Attended the 36th IEEE Intelligent Vehicles Symposium (IEEE IV 2025)',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2025_IV_attend/";
            },},{id: "news-1st-place-in-the-2025-hyundai-motor-group-autonomous-driving-challenge",
          title: '🎉 1st place in the 2025 Hyundai Motor Group Autonomous Driving Challenge',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/hyun_2/";
            },},{id: "news-grand-prize-at-brain-to-society-u-challenge-festival-1st-of-96-teams",
          title: '🎉 Grand Prize at Brain To Society, U-Challenge Festival (1st of 96 teams)...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/bts_final/";
            },},{id: "news-second-paper-accepted-to-ieee-iv-2026-the-flagship-conference-of-ieee-itss",
          title: '🎉 Second paper accepted to IEEE IV 2026, the flagship conference of IEEE...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_IV/";
            },},{id: "news-second-paper-selected-for-an-oral-presentation-at-ieee-iv-2026-top-8-5-of-accepted-papers",
          title: '🎉 Second paper selected for an Oral Presentation at IEEE IV 2026 (top...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_IV_Oral/";
            },},{id: "news-third-paper-accepted-to-ieee-rsj-iros-2026-a-major-conference-of-ieee-ras",
          title: '🎉 Third paper accepted to IEEE/RSJ IROS 2026, a major conference of IEEE...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_IROS_accept/";
            },},{id: "news-4th-and-5th-papers-accepted-to-ieee-smc-2026-the-flagship-conference-of-the-ieee-smc-society",
          title: '🎉 4th and 5th papers accepted to IEEE SMC 2026, the flagship conference...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_SMC_accept/";
            },},{id: "news-received-the-ieee-smc-2026-student-and-young-professional-travel-grant",
          title: '🎉 Received the IEEE SMC 2026 Student and Young Professional Travel Grant',
          description: "",
          section: "News",},{id: "news-first-prize-at-the-2026-ai-technology-open-workshop",
          title: '🎉 First Prize at the 2026 AI Technology Open Workshop',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026-ai-technology-open-workshop/";
            },},{id: "news-first-prize-at-brain-to-society-u-challenge-festival-2nd-of-80-teams",
          title: '🎉 First Prize at Brain To Society, U-Challenge Festival (2nd of 80 teams)...',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/2026_bts_final/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/example_pdf.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%79%6F%75@%65%78%61%6D%70%6C%65.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-inspire',
        title: 'Inspire HEP',
        section: 'Socials',
        handler: () => {
          window.open("https://inspirehep.net/authors/1010907", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://www.alberteinstein.com/", "_blank");
        },
      },];
