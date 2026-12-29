/* ============================================================
   THIS IS THE FILE YOU EDIT.
   Everything that changes often on the site lives here:
   jobs, projects, media appearances, photos, honors and links.

   Rules that keep it working:
   - Keep every quote mark, comma and bracket.
   - To add something, copy a whole { ... } block, paste it
     below the last one, and change the words.
   - To remove something, delete its whole { ... } block.
   - Images go in the assets folder. Write the path exactly.
   ============================================================ */

window.SITE = {

  /* ---------- Links and contact ---------- */
  contact: {
    email: "rkhan122008@gmail.com",
    resume: "assets/Rayyan-Khan-Resume.pdf",
    links: [
      { label: "LinkedIn", handle: "rayyan-f-khan", url: "https://www.linkedin.com/in/rayyan-f-khan" },
      { label: "Instagram", handle: "@rayyank.512", url: "https://www.instagram.com/rayyank.512/" }
    ]
  },

  /* ---------- Professional experience ----------
     logo: a file in assets/logos. Leave "" to show no logo.
     start / end are used by the timeline: "YYYY-MM".
     Use end: "" for a job you still have. */
  experience: [
    {
      org: "FC Dallas", short: "FC Dallas", logo: "assets/logos/fc-dallas.svg", 
      photo: "assets/photos/toyota-stadium.webp", alt: "FC Dallas playing at Toyota Stadium in Frisco under a clear sky",
      role: "Media Analytics Intern", where: "Major League Soccer, Frisco, Texas",
      dates: "January to August 2026", start: "2026-01", end: "2026-08",
      summary: "Eight months inside an MLS club while Dallas-Fort Worth got ready for the 2026 FIFA World Cup.",
      points: [
        "Analyzed digital performance and audience engagement across the club's social platforms to find ways to reach more local fans.",
        "Researched sponsorship, sports media and digital marketing strategies tied to the club's commercial goals.",
        "Contributed strategic research and operational support to World Cup preparations in the region."
      ],
      projects: []
    },
    {
      org: "Texas One Fund", short: "Texas One Fund", logo: "assets/logos/texas-one.webp",
      photo: "assets/photos/dkr-fireworks.webp", alt: "Fireworks and burnt orange smoke over a packed Texas football stadium before a game",
      role: "Event Management Intern", where: "Texas Athletics NIL membership program, Austin, Texas",
      dates: "August 2026 to present", start: "2026-08", end: "",
      summary: "Events and memberships that connect Longhorn fans with student-athletes.",
      points: [
        "Support membership acquisition and fan development for NIL memberships affiliated with Texas Athletics.",
        "Contribute to event strategy, planning and execution with student-athletes, donors, members and partners.",
        "Moving into a social media role in January 2027."
      ],
      projects: []
    },
    {
      org: "The University of Texas at Austin", short: "UT Austin", logo: "assets/logos/ut-austin.svg",
      photo: "assets/work/speedway-takes.webp", alt: "Rayyan holding a small microphone while filming Speedway Takes with a fellow student",
      role: "Texas Social Media Ambassador", where: "Austin, Texas",
      dates: "September 2026 to present", start: "2026-09", end: "",
      figure: "1 of 10", figureNote: "student ambassadors selected for UT Austin's official channels",
      summary: "Making content for a campus of more than 50,000 students, from first idea to final edit.",
      points: [
        "Take videos from script and storyboard through filming and editing for Instagram, TikTok and YouTube Shorts.",
        "Work with UT Admissions, Texas Longhorns and SEC academic initiatives on campaigns.",
        "Created recurring formats, including Speedway Takes and Day in My Life."
      ],
      projects: ["speedway-takes", "ut-wrapped", "day-in-my-life"]
    },
    {
      org: "Business of Sports Student Organization", short: "BOSSO", logo: "assets/logos/bosso.webp",
      photo: "assets/photos/chris-del-conte-interview.webp", alt: "Rayyan holding a basketball and a microphone beside Texas Athletics Director Chris Del Conte",
      role: "Media Strategy & Analytics Analyst", where: "UT Austin",
      dates: "September 2026 to present", start: "2026-09", end: "",
      figure: "2 roles", figureNote: "for spring 2027: Media Project Manager and Media Lead Analyst",
      summary: "Consulting and strategic analysis with a media focus, on the Strategy & Analytics team.",
      points: [
        "Selected for both leadership roles after one semester as an analyst.",
        "Interviewed Nike President and CEO Elliott Hill, Texas Athletics Director Chris Del Conte and Kirk Goldsberry."
      ],
      projects: ["business-of-sports-summit"]
    },
    {
      org: "DECA Inc.", short: "DECA", logo: "assets/logos/deca.svg",
      photo: "assets/photos/deca-stage.webp", alt: "Rayyan and a teammate on stage with a first-place DECA award",
      role: "International Content Creator & Media Ambassador", where: "Reston, Virginia",
      dates: "August 2025 to May 2026", start: "2025-08", end: "2026-05",
      figure: "3.8M", figureNote: "views, with 1.9M reach and 123K interactions",
      summary: "Short-form video, writing and design for an organization of more than 300,000 members.",
      points: [
        "Created Instagram and TikTok content for DECA's international audience.",
        "Designed apparel worn by 26,000 conference attendees.",
        "Discussed the economics of hosting a major conference on FOX 5 Atlanta."
      ],
      projects: ["deca-content", "deca-apparel", "deca-direct"]
    },
    {
      org: "National Invest Program", short: "National Invest", logo: "assets/logos/invest.webp",
      photo: "assets/photos/invest-challenge.webp", alt: "Rayyan and three teammates on stage holding Real World Ready Challenge awards",
      role: "Marketing Strategy Consultant", where: "Corporate challenge projects",
      dates: "March to May 2026", start: "2026-03", end: "2026-05",
      summary: "Two strategy proposals for reaching Gen Z, and a place in the program's Hall of Fame.",
      points: [
        "Built a five-channel plan and three-phase rollout for a Gen Z insurance career platform concept.",
        "Turned LIMRA and TIAA consumer research into a proposed six-week campaign with a budget and KPI targets.",
        "Placed second internationally with my team in the 2026 Real World Ready Challenge."
      ],
      projects: ["gen-z-strategy"]
    }
  ],

  /* ---------- Featured work ----------
     categories: use the exact names in the list below.
     video.type: "youtube", "youtube-short", "instagram" or "drive"
     video.id: the code from the link
       youtube.com/shorts/5oD4g73XejE      -> 5oD4g73XejE
       instagram.com/reel/DekBTzGD7As/     -> DekBTzGD7As
       drive.google.com/file/d/1DHb.../view -> 1DHb...
     wide: true makes the tile twice as wide.
     pos: moves the crop of a thumbnail, "50% 0%" shows the top. */
  categories: [
    "Content creation", "Social campaigns", "Video production", "Graphic design",
    "Interviews", "Sports marketing", "Analytics & consulting", "Events & fan engagement"
  ],

  work: [
    {
      id: "business-of-sports-summit", wide: true,
      title: "Inside the Business of Sports Summit",
      line: "Interviews with leaders from Nike and Texas Athletics",
      thumb: "assets/work/summit.webp", alt: "Rayyan with a basketball, interviewing Texas Athletics Director Chris Del Conte",
      categories: ["Interviews", "Video production", "Events & fan engagement", "Content creation"],
      video: { type: "youtube-short", id: "5oD4g73XejE" },
      about: "A student-led recap of the 2026 Business of Sports Summit at McCombs, published by UT Austin and the McCombs School of Business. The idea was to show students what it is like to be in the room with the people who run the industry.",
      did: ["Wrote the storyboard and script", "Hosted the video and ran the interviews, including Elliott Hill, Chris Del Conte and Kirk Goldsberry", "Designed the on-screen name graphics"],
      results: ["Published on the official UT Austin and McCombs YouTube channels"],
      gallery: [
        { src: "assets/photos/elliott-hill-interview.webp", alt: "Rayyan holding a microphone for Nike President and CEO Elliott Hill" },
        { src: "assets/photos/kirk-goldsberry-interview.webp", alt: "Rayyan interviewing Kirk Goldsberry, with an on-screen name graphic" }
      ]
    },
    {
      id: "mavericks-strategy", wide: true,
      title: "Dallas Mavericks franchise strategy",
      line: "Second place internationally, presenting solo",
      thumb: "assets/work/mavericks-arena.webp", alt: "A full American Airlines Center during a Dallas Mavericks game",
      categories: ["Analytics & consulting", "Sports marketing"],
      video: { type: "youtube", id: "kRDjvj-JhHk" },
      about: "A solo entry in the 2025 DECA and Knowledge Matters Digital Presentation Skills Challenge. I ran a simulated franchise, then compared those decisions with how the Dallas Mavericks operate as a business.",
      did: ["Benchmarked simulated franchise data against Mavericks business operations", "Evaluated salary cap management, ticket pricing and sponsorship valuation", "Turned the findings into revenue recommendations and presented them on video"],
      results: ["2nd place internationally, 2025"],
      link: { label: "See the winners announcement", url: "https://decadirect.org/articles/congratulations-to-the-knowledge-matters-digital-presentation-skills-challenge-winners-2025" }
    },
    {
      id: "speedway-takes", wide: true,
      title: "Speedway Takes",
      line: "A recurring series built on student hot takes",
      thumb: "assets/work/speedway-takes.webp", pos: "50% 12%", alt: "Two students on stools with small microphones, filming on Speedway at UT Austin",
      categories: ["Content creation", "Social campaigns", "Video production", "Interviews"],
      video: { type: "instagram", id: "Df3womdj0Cv" },
      about: "A short-form interview series for UT Austin that hands students a mic and lets them defend an opinion about campus life. The format is built to start arguments in the comments. This episode: which dining hall has the best food.",
      did: ["Developed the series concept", "Wrote the storyboard", "Hosted and produced the episode"],
      results: ["1,539 likes on @utaustintx, as of December 28, 2026"]
    },
    {
      id: "ut-wrapped",
      title: "2026 Longhorn Wrapped",
      line: "A year-in-review carousel for UT Admissions",
      thumb: "assets/work/ut-wrapped-1.webp", alt: "Burnt orange title slide reading 2026 Longhorn Wrapped",
      categories: ["Graphic design", "Social campaigns", "Content creation"],
      video: { type: "instagram", id: "Dgft7_zDzpK" },
      about: "A swipeable year in review for @bealonghorn, built from the details every Longhorn recognizes: the 8 a.m. alarm, the top study spots, the hundredth trip to the dining hall.",
      did: ["Created the carousel design as a Texas Social Media Ambassador"],
      results: ["2,086 likes on @bealonghorn, as of December 28, 2026"],
      gallery: [1, 2, 3, 5, 6, 7].map(function (n) {
        return { src: "assets/work/ut-wrapped-" + n + ".webp", alt: "Longhorn Wrapped slide " + n };
      })
    },
    {
      id: "day-in-my-life",
      title: "Day in My Life at McCombs",
      line: "First-year life on the Forty Acres",
      thumb: "assets/work/day-in-my-life.webp", alt: "Tree-lined campus walkway with the title Day in My Life at UT McCombs",
      categories: ["Content creation", "Video production"],
      video: { type: "instagram", id: "DekBTzGD7As" },
      about: "A day on campus from the student's point of view, shared by UT Austin and McCombs on Instagram.",
      did: ["Planned, filmed and edited the video", "Appeared on camera"],
      results: ["2,800 likes on @utaustintx, as of December 28, 2026"]
    },
    {
      id: "deca-content", wide: true,
      title: "A year of content for DECA",
      line: "3.8 million views across Instagram and TikTok",
      thumb: "assets/work/deca-content.webp", pos: "50% 25%", alt: "Rayyan and teammates waving to the crowd on the DECA stage",
      categories: ["Content creation", "Social campaigns", "Video production", "Events & fan engagement"],
      video: { type: "instagram", id: "DXjuVg0EU8f" },
      about: "Short-form video for DECA's international membership, from everyday campaigns to its largest conference. The reel here follows the trip to the 2026 International Career Development Conference in Atlanta.",
      did: ["Created Instagram and TikTok content as an International Content Creator", "Covered the conference in Atlanta as a media ambassador"],
      results: ["3.8 million views", "1.9 million reach", "123,000 interactions"]
    },
    {
      id: "deca-apparel", wide: true,
      title: "Apparel for DECA",
      line: "Designs for its conferences and my high school chapter",
      thumb: "assets/work/apparel.webp", alt: "Three DECA shirt designs side by side",
      categories: ["Graphic design"],
      about: "Shirts and outerwear concepts for DECA and for my chapter at Reedy High School in Frisco. Some of these started as chapter designs; the conference work was worn by 26,000 attendees.",
      did: ["Designed the artwork and layouts"],
      results: ["Conference apparel worn by 26,000 attendees"],
      gallery: [
        { src: "assets/work/apparel-reedy-25.webp", alt: "Navy Reedy DECA shirt with a jersey-style 25" },
        { src: "assets/work/apparel-reedy-all-in.webp", alt: "Black Reedy shirt with playing card suits" },
        { src: "assets/work/apparel-icdc-atlanta.webp", alt: "Maroon Atlanta ICDC shirt with a bottle illustration" },
        { src: "assets/work/apparel-jacket.webp", alt: "Blue and cream windbreaker concept" }
      ]
    },
    {
      id: "gen-z-strategy", wide: true,
      title: "Reaching Gen Z with a plan and a budget",
      line: "Audience strategy for the National Invest Program",
      thumb: "assets/work/invest-team.webp", pos: "50% 10%", alt: "Rayyan and three teammates holding their Real World Ready Challenge awards",
      categories: ["Analytics & consulting"],
      about: "Two corporate challenge projects. One set out how an insurance career platform concept could win a Gen Z audience. The other turned consumer research from LIMRA and TIAA into a financial literacy campaign.",
      did: ["Built a five-channel strategy with a three-phase rollout", "Set a proposed $115,000 budget with targets of 10,000+ downloads and 30%+ user retention", "Planned a six-week campaign with its own budget and KPIs"],
      results: ["Second place internationally with my team, Real World Ready Challenge, 2026", "Inducted into the National Invest Program Hall of Fame"],
      note: "The budget, download and retention figures are proposals and targets, not results."
    },
    {
      id: "longhorn-lights-recap",
      title: "Longhorn Lights, opening night",
      line: "From an empty lawn to a full one",
      thumb: "assets/work/longhorn-lights-recap.webp", alt: "The South Lawn at UT Austin before the event, with a caption asking about the vision for the room",
      categories: ["Events & fan engagement", "Video production", "Content creation"],
      video: { type: "instagram", id: "Dg0gcjAgUtD" },
      about: "Event coverage of Longhorn Lights for UT Austin, looking back at opening night on the South Lawn.",
      did: ["Created event coverage as a Texas Social Media Ambassador"],
      results: ["1,922 likes on @utaustintx, as of December 28, 2026"]
    },
    {
      id: "longhorn-lights-tonight",
      title: "See you at Longhorn Lights",
      line: "Same-day promotion for a campus event",
      thumb: "assets/work/longhorn-lights-tonight.webp", alt: "Large light-up letters decorated in burnt orange outside a UT Austin building at night",
      categories: ["Events & fan engagement", "Social campaigns"],
      video: { type: "instagram", id: "Df2PWkFDhls" },
      about: "A same-day reel to bring students out to Longhorn Lights, published on UT Austin's main Instagram account.",
      did: ["Part of the Texas Social Media Ambassador team behind the event's coverage"],
      results: ["2,050 likes on @utaustintx, as of December 28, 2026"]
    },
    {
      id: "why-mccombs",
      title: "Why I chose McCombs",
      line: "Recruiting the next class of business students",
      thumb: "assets/work/why-mccombs.webp", alt: "Rayyan speaking into a microphone with the Texas Capitol behind him",
      categories: ["Content creation", "Video production"],
      video: { type: "instagram", id: "Dg3CTRSKEmt" },
      about: "A video for prospective students, published by UT Admissions and McCombs, on what made the business school the right fit.",
      did: ["Hosted, filmed and edited the video"],
      results: []
    },
    {
      id: "busy-day",
      title: "Another busy day on campus",
      line: "The follow-up for UT Admissions",
      thumb: "assets/work/busy-day.webp", alt: "Campus walkway with the title Day in My Life, UT Austin",
      categories: ["Content creation", "Video production"],
      video: { type: "instagram", id: "DfnODceHIlS" },
      about: "A second Day in My Life, made for prospective students who follow @bealonghorn.",
      did: ["Planned, filmed and edited the video", "Appeared on camera"],
      results: []
    },
    {
      id: "deca-direct", wide: true,
      title: "Two bylines in DECA Direct",
      line: "On exhibit halls and chapter branding",
      thumb: "assets/work/deca-direct.webp", pos: "50% 30%", alt: "Rayyan and a friend outside the stadium in Atlanta during DECA's international conference",
      categories: ["Content creation"],
      about: "Two articles for DECA's member publication. One is a guide to getting real value out of a conference exhibit hall. The other explains how consistent branding helped my high school chapter grow.",
      did: ["Wrote both articles"],
      results: [],
      links: [
        { label: "How to Maximize the Exhibitor Experience at ICDC (April 2026)", url: "https://www.decadirect.org/articles/how-to-maximize-the-exhibitor-experience-at-icdc" },
        { label: "The Power of Marketing and Branding at Reedy High School (January 2025)", url: "https://www.decadirect.org/articles/the-power-of-marketing-and-branding-at-reedy-high-school" }
      ]
    }
  ],

  /* ---------- In the media ----------
     These also fill the "As featured on" strip under the top photo.
     logo must be white or light, because it sits on navy.
     To add one: put the clip (.mp4) and a still in assets/media,
     then copy a block. quote and captions can be left as "". */
  media: [
    {
      id: "abc7", outlet: "ABC7 New York", logo: "assets/logos/abc7-new-york.webp", date: "June 10, 2026",
      title: "Speaking up for Knicks fans before Game 4 of the NBA Finals",
      about: "Interviewed outside Madison Square Garden for ABC7's report on the canceled Knicks watch party. I made the case that the Finals were more than a fun time for the city.",
      quote: "An economic boom as well.",
      video: "assets/media/abc7-new-york.mp4", poster: "assets/media/abc7-new-york.webp", captions: "assets/media/abc7-new-york.vtt", length: "13 seconds",
      url: "https://abc7ny.com/post/new-york-knicks-nba-finals-game-4-street-closures-madison-square-garden-security-watch-parties-more/19270482/", linkLabel: "Read ABC7's coverage of the story"
    },
    {
      id: "fox5", outlet: "FOX 5 Atlanta", logo: "assets/logos/fox5-atlanta.svg", date: "April 28, 2026",
      title: "Future business leaders bring big economic impact to Atlanta",
      about: "Live from DECA's international conference as it brought more than 25,000 students and educators downtown. I spoke about competing, and what you take away from it.",
      quote: "Have fun and learn from the experience.",
      video: "assets/media/fox5-atlanta.mp4", poster: "assets/media/fox5-atlanta.webp", captions: "assets/media/fox5-atlanta.vtt", length: "16 seconds",
      url: "https://www.fox5atlanta.com/video/fmc-as6gwzos3jvhsrp4", linkLabel: "Watch the station's segment"
    }
  ],

  /* ---------- Beyond the Game photos ----------
     shape: "wide", "tall" or "square"
     The wall fills evenly with 3 tall, 3 wide and 4 square photos. */
  photos: [
    { src: "assets/photos/nba-att.webp", shape: "tall", pos: "50% 30%", caption: "On stage at an NBA and AT&T event, New York, June 2025", alt: "Rayyan in a Dallas jersey posing with another man in front of an NBA and AT&T backdrop" },
    { src: "assets/photos/courtside.webp", shape: "wide", caption: "Pregame, a few rows behind the broadcast table", alt: "Rayyan and two friends in Texas shirts beside a basketball court as a broadcast crew sets up" },
    { src: "assets/photos/summit-guest.webp", shape: "tall", pos: "50% 20%", caption: "Between sessions at the Business of Sports Summit, October 2026", alt: "Rayyan in a suit standing beside a taller man in a navy shirt in a UT Austin hallway" },
    { src: "assets/photos/summit-bevo.webp", shape: "square", caption: "Summit day, with a longhorn", alt: "Rayyan in a suit making the Hook 'em sign in front of a longhorn steer" },
    { src: "assets/photos/deca-awards-stadium.webp", shape: "square", pos: "50% 45%", caption: "Awards night in Atlanta", alt: "Rayyan in a cowboy hat holding awards in the stands of an Atlanta stadium" },
    { src: "assets/photos/knicks-parade.webp", shape: "wide", caption: "The Knicks championship parade, June 2026", alt: "Fans in Knicks gear lining a street as a marching band passes" },
    { src: "assets/photos/knicks-brooklyn.webp", shape: "tall", pos: "30% 40%", caption: "New York, the summer the Knicks won it all", alt: "Rayyan from behind, wrapped in a Knicks flag, looking at the Manhattan skyline" },
    { src: "assets/photos/knicks-title-night.webp", shape: "square", pos: "50% 78%", caption: "The night the Knicks won the title", alt: "Rayyan and a friend in Knicks gear with an NBA champions screen behind them" },
    { src: "assets/photos/mavericks-court.webp", shape: "wide", pos: "50% 32%", caption: "On the Mavericks' court, March 2026", alt: "Rayyan and five friends in blue Dallas shirts on the court at American Airlines Center" },
    { src: "assets/photos/deca-stadium.webp", shape: "square", caption: "DECA's international conference takes over a stadium in Atlanta", alt: "DECA branding on the ring-shaped video board of a football stadium" }
  ],

  /* ---------- Honors ---------- */
  honors: [
    { name: "Eight-time DECA International Corporate Challenge Champion", note: "Record holder" },
    { name: "Second place internationally, Digital Presentation Skills Challenge", note: "DECA and Knowledge Matters, 2025" },
    { name: "National Invest Program Hall of Fame", note: "" },
    { name: "Coca-Cola Scholars National Semifinalist", note: "" },
    { name: "Blue Ocean Entrepreneurship Competition", note: "Top 2.74%" }
  ]
};
