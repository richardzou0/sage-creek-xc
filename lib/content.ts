// All site text, links and data in one place.
// When the CMS is added, these become editable documents.

export const contact = {
  email: "jjacobson6000@gmail.com",
  phone: "(415) 246-1390",
  phoneHref: "tel:+14152461390",
  instagram: "@sagecreekxc",
  instagramUrl: "https://www.instagram.com/sagecreekxc/",
  summerTrainingUrl: "https://docs.google.com/spreadsheets/d/1h_EDqxbfGQsMSz0pI2eYvLY6LAu2SeoBFEpiZgQJDc8/edit?gid=386247851#gid=386247851",
  remindUrl: "https://www.remind.com/join/b44gb74",
  athleticNetUrl: "https://www.athletic.net/team/53118/cross-country",
};

export const nav = [
  { label: "Key team items", href: "/#week" },
  { label: "The system", href: "/#path" },
  { label: "Coaches", href: "/coaches" },
  { label: "Meets", href: "/meets" },
];

export const heroSlides = [
  {
    src: "/images/hero-boys-state.jpg",
    phone: "/images/hero-boys-state-phone.jpg",
    alt: "Sage Creek boys on the podium with the 2026 state champion sign",
  },
  {
    src: "/images/hero-section-titles.jpg",
    phone: "/images/hero-section-titles-phone.jpg",
    alt: "Sage Creek boys and girls holding their 2026 San Diego Section banners",
  },
  {
    src: "/images/hero-girls-state.jpg",
    phone: "/images/hero-girls-state-phone.jpg",
    alt: "Sage Creek girls on the podium with the 2026 state champion sign",
  },
];

export const ticker = [
  "2026 State Champions",
  "All In",
  "Pushing Limits",
  "Nike Cross Nationals",
  "Pack First",
  "All I Have",
  "Limitless",
  "Yichala",
];

export const pillars = [
  {
    title: "Train.",
    text: "A four-year plan built on science: mileage, workouts, strength and recovery.",
    src: "/images/train.jpg",
    alt: "A coach talking with the boys before a race",
    position: "82% 50%",
  },
  {
    title: "Race.",
    text: "Cool Breeze. Woodbridge. Rose City Invite. Mt. SAC.",
    src: "/images/race.jpg",
    alt: "The girls racing in a pack through the eucalyptus trees",
    position: "28% 60%",
  },
  {
    title: "Team.",
    text: "Boys and girls, one team. Everyone pushes the pack.",
    src: "/images/team-huddle.jpg",
    alt: "The girls in a huddle before a race",
    position: "50% 50%",
  },
  {
    title: "Win.",
    text: "State Champions.",
    src: "/images/josiah-state.jpg",
    alt: "Josiah Bowman celebrating his CIF Division IV state title",
    position: "50% 50%",
  },
];

export const wholeAthlete = [
  { title: "Mind.", src: "/images/mind.jpg", alt: "A runner alone under the lights at a night race", position: "40% 20%" },
  { title: "Body.", src: "/images/body.jpg", alt: "A boy running on grass", position: "50% 20%" },
  { title: "Strength.", src: "/images/strength.jpg", alt: "A girl at full stride past the crowd", position: "50% 30%" },
  { title: "Team.", src: "/images/team-boys.jpg", alt: "Six of the boys arm in arm after a race", position: "50% 60%" },
];

export const tenetsTitle = "Tenets of success.";

export const tenets = [
  "The little things are the big things.",
  "Brick by brick.",
  "Do hard things.",
  "Be resilient.",
  "Trust the process.",
  "Run slow to run fast.",
  "Stay humble.",
  "Pack first.",
  "If you give, you will get.",
  "Only my best.",
  "Yichala.",
];

export const races = [
  {
    name: "Cool Breeze",
    place: "Galway Downs, Temecula",
    src: "/images/cool-breeze.jpg",
    alt: "A Sage Creek girl racing under the lights at Cool Breeze",
    position: "65% 50%",
  },
  {
    name: "Woodbridge",
    place: "Great Park, Irvine",
    src: "/images/woodbridge.jpg",
    alt: "A Sage Creek girl racing at night at Woodbridge",
    position: "50% 50%",
  },
  {
    name: "Rose City Invite",
    place: "Portland, OR",
    src: "/images/rose-city.jpg",
    alt: "A Sage Creek girl racing past a line of fans at Rose City",
    position: "50% 45%",
  },
  {
    name: "Mt. SAC",
    place: "Walnut, CA",
    src: "/images/mt-sac-race.jpg",
    alt: "A Sage Creek boy racing on the track at Mt. SAC",
    position: "40% 40%",
  },
  {
    name: "CIF State Meet",
    place: "Woodward Park, Fresno",
    src: "/images/cif-state-race.jpg",
    alt: "Two Sage Creek girls racing around a dirt bend at Woodward Park",
    position: "60% 60%",
  },
  {
    name: "NXN",
    place: "Glendoveer, Portland, OR",
    src: "/images/nike-cross-nationals.jpg",
    alt: "Seven girls arm in arm under the Nike Cross Nationals banner",
    position: "50% 40%",
  },
];

export const planText = "From first-time runners to elite level, there is a place for everyone.";

export const teamPhotos = [
  { src: "/images/team-grass.jpg", alt: "The boys and girls relaxing on the grass after a run", size: "big", position: "50% 60%" },
  { src: "/images/finish-hug.jpg", alt: "Two girls hugging after the finish", size: "tall", position: "50% 30%" },
  { src: "/images/section-banners.jpg", alt: "Both teams holding the San Diego section banners", size: "", position: "50% 60%" },
  { src: "/images/airport.jpg", alt: "Four runners at the airport, looking back and smiling", size: "", position: "50% 50%" },
] as const;

// Weekly workouts, Team notes and Team contract still need links from Jason.
export const keyItems = [
  { label: "Weekly workouts", href: "https://docs.google.com/spreadsheets/d/16Kke23XmLcgPzaHPQ_vYWxOb8wtAlBgp2OU8zGtGjJQ/edit?usp=sharing" },
  { label: "Team notes", href: "https://docs.google.com/document/d/14hEWJsLd7g7JZeilAFDvfob2pdJOQgDJN-eIlcXvgdc/edit?usp=sharing" },
  { label: "Results", href: contact.athleticNetUrl },
  { label: "Summer training", href: contact.summerTrainingUrl },
  { label: "Team contract", href: "#week" },
  { label: "Join Remind", href: contact.remindUrl },
];

export const warmups: Record<string, [string, string][]> = {
  "Recovery day": [
    ["Easy jog", "Two laps"],
    ["Leg swings", "4 x 10"],
    ["Dynamic series", "Knee to chest, flamingos, frankensteins, scoops, open the gate, close the gate"],
    ["Calf stretch", ""],
  ],
  "Quality day": [
    ["Easy jog", "10 minutes"],
    ["Leg swings", "4 x 10"],
    ["Dynamic series", "Knee to chest, flamingos, frankensteins, scoops, open the gate, close the gate"],
    ["Drills", "High knees, butt kicks, short skips, high skips, sideways running both directions"],
    ["Calf stretch", "Then 4 strides"],
  ],
  "Race day": [
    ["60 min out", "Easy jog, 15 minutes"],
    ["40 min out", "Active stretching, 10 minutes"],
    ["30 min out", "Flats on. 5 minutes of quick running and dynamic drills"],
    ["20 min out", "Stretch for 5 minutes. Relax and picture your race"],
    ["15 min out", "6 medium strides, about 40 seconds each, easy jog between"],
    ["10 min out", "6 hard strides"],
    ["Go", "Stay relaxed. Follow the plan. Run with heart."],
  ],
};

export const join = {
  text: "Good runners come here to get great. Summer training starts in July. Reach out to Coach J to get started.",
};

export const footerWords = ["Fortitude.", "Perseverance.", "Resilience.", "All I have.", "Limitless.", "Relentless."];

// Coaches

// A bio line, or a heading with sub-lines under it
export type BioItem = string | { title: string; lines: string[] };

export type BioSection = {
  title: string;
  note?: string;
  items: BioItem[];
  // "rows" shows each item on its own ruled line; "lines" is a plain list
  style?: "rows" | "lines";
  boldFirst?: number; // how many of the first items are bold
};

export type Coach = {
  id: string;
  name: string;
  role: string;
  summary: string;
  photo?: { src: string; alt: string; position?: string };
  bio: {
    mantra?: string;
    intro: string[];
    stats?: { value: string; label: string }[];
    sections: BioSection[];
    depth?: { event: string; boys: string; girls: string }[];
    depthAfter?: number; // sections index the depth table follows
    link?: { label: string; href: string };
  };
};

export const coaches: Coach[] = [
  {
    id: "j",
    name: "Coach J",
    role: "Head coach",
    summary: "Head coach since 2021. Coaching high school runners since 1999.",
    photo: { src: "/images/coach-j.jpg", alt: "Coach J on the field with stopwatches around his neck" },
    bio: {
      mantra: "Mantra: Yichala. It is possible.",
      intro: [
        "Coach J builds young athletes into high-performing men and women, in sports and in life. His long-term development approach prepares them to compete in college.",
        "He began coaching in 1992 with youth sports camps and soccer, and has coached high school cross country and track and field since 1999 in California (San Rafael HS, Sage Creek HS), Oregon (Blanchet HS, Scio HS) and Utah (Summit Academy HS).",
      ],
      stats: [
        { value: "1999", label: "Coaching high school XC and track" },
        { value: "25", label: "Years sending athletes and teams to CIF State" },
        { value: "Level II", label: "USATF: Endurance and Sprints/Hurdles" },
      ],
      sections: [
        {
          title: "2026 Season, Sage Creek",
          style: "rows",
          boldFirst: 2,
          items: [
            "CIF State Champions, Boys D-IV",
            "CIF State Champions, Girls D-IV",
            "Nike Cross Nationals, Girls, 18th in the nation",
          ],
        },
        {
          title: "Cross Country Highlights",
          style: "rows",
          items: [
            "2010 CIF State Champions, Boys D-IV",
            "2025 CIF State Runner-Up, Boys D-IV",
            "CIF State 3rd Place, Girls D-IV, 2021 and 2025",
            "2022 CIF State 5th Place, Boys D-III",
            "2025 Individual CIF State Champion, D-IV",
            {
              title: "#1 in San Diego history",
              lines: ["3 Mile: Boys and Girls", "5K: Boys and Girls", "Woodward Park (CIF State course): Boys and Girls"],
            },
            { title: "#2 in CIF Division IV history", lines: ["Woodward Park: Boys and Girls"] },
            "12 top-10 team finishes at the CIF State Meet",
            "7 top-10 individual finishes at the CIF State Meet",
            "25 years advancing athletes and teams to the CIF State Meet",
            "11 section team titles (NCS and SDS)",
            "8 individual cross country section champions",
            "5 MCAL league titles",
          ],
        },
        {
          title: "Track & Field Highlights",
          style: "rows",
          items: [
            "3 CIF State Meet medalists: 3rd and 8th in the 800m, 8th in the 1600m",
            "12 individuals and one 4x800m relay advanced to the CIF State Meet",
            "#1 all-time boy in San Diego history, 800m",
            "#2 all-time boy and #6 all-time girl in MCAL history, 800m",
            "#1 all-time boys 4x1 mile in MCAL history",
            "#9 all-time boy in MCAL history, 3200m",
            "2021 Utah State Champion, 200m",
            "School records in the 100m, 200m, 400m, 800m, 1600m, 3200m, 4x400m, 4x800m, 4x1 mile and DMR",
          ],
        },
        {
          title: "As an Athlete",
          style: "rows",
          items: [
            "Southern Oregon University, two-time Academic All-American",
            "Ran at Mills High School under coach Ed Parker",
            "28 marathons completed",
          ],
        },
      ],
      depthAfter: 2,
      depth: [
        { event: "100m", boys: "4 under 11.0", girls: "12 under 14.0" },
        { event: "200m", boys: "8 under 23.0", girls: "6 under 28.0" },
        { event: "400m", boys: "12 under 52.0", girls: "5 under 60.0" },
        { event: "800m", boys: "13 under 2:00 · best 1:49", girls: "9 under 2:20 · best 2:11" },
        { event: "1600m", boys: "6 under 4:20 · best 4:06", girls: "3 under 5:00 · best 4:51" },
        { event: "3200m", boys: "9 under 9:30 · best 8:53", girls: "3 under 11:00 · best 10:40" },
      ],
    },
  },
  {
    id: "leigh-ann",
    name: "Coach Leigh Ann",
    role: "Assistant coach",
    summary: "NCAA Division I runner at Bucknell. Still racing for San Diego Track Club.",
    bio: {
      intro: [
        "Leigh Ann has been running for more than 15 years. She moved from New York to San Diego in November 2021 and joined the Sage Creek staff in the fall of 2022.",
      ],
      sections: [
        {
          title: "As an athlete",
          items: [
            "Bucknell University, class of 2016",
            "NCAA Division I cross country, indoor and outdoor track",
            "Races for San Diego Track Club",
          ],
        },
        { title: "Off the course", items: ["Works in corporate development at Scripps Health"] },
      ],
    },
  },
  {
    id: "nic",
    name: "Coach Nic",
    role: "Assistant coach",
    summary: "Math teacher at Sage Creek. Raced at Cerritos College and UCLA.",
    bio: {
      intro: [
        "Lynette Nicolas, known as Coach Nic, teaches math at Sage Creek. In her first season on the coaching staff, the boys and girls both won 2026 state titles. She also coaches recreational soccer, and loves helping athletes work hard, support their teammates and discover what they’re capable of.",
      ],
      sections: [
        {
          title: "As an Athlete",
          items: [
            "Bellflower High School: cross country captain for two years, two league titles",
            "Cerritos College: school steeplechase record of 11:48, eighth at the state meet",
            "UCLA: undefeated with the UCLA Triathlon team, 2007 varsity letter in rowing",
          ],
        },
        { title: "Education", items: ["Studied applied mathematics at UCLA"] },
      ],
    },
  },
  {
    id: "joel",
    name: "Coach Joel",
    role: "Coach",
    summary: "Navy pilot and ultrarunner, from 50K to 100 miles. USATF Level I certified.",
    photo: { src: "/images/coach-joel.jpg", alt: "Coach Joel in a Sage Creek XC shirt and cap" },
    bio: {
      intro: [
        "Coach Joel joined Sage Creek in the spring of 2026 after two years coaching cross country and track and field at High Tech High North County. Originally from Massachusetts, he moved to San Diego in 2003 to begin his career as a Navy pilot.",
        "A runner for more than 30 years, he has finished ultramarathons from 50K to 100 miles. He coaches as a volunteer, to give back to the sport and to the coaches and mentors who shaped his own running.",
      ],
      sections: [
        {
          title: "As an athlete",
          items: [
            "Massachusetts Maritime Academy, class of 2002",
            "Captain of the cross country team",
            "Ultramarathons from 50K to 100 miles",
          ],
        },
        {
          title: "Coaching",
          items: [
            "USATF Level I certified",
            "USATF Cross Country Specialist course",
            "High Tech High North County, two seasons",
          ],
        },
        { title: "Off the course", items: ["U.S. Navy pilot", "MBA, San Diego State University, 2015"] },
      ],
    },
  },
  {
    id: "lindsay",
    name: "Coach Lindsay",
    role: "Strength & conditioning",
    summary: "Doctor of Physical Therapy. Ran and coached at UC San Diego.",
    bio: {
      intro: [
        "Lindsay leads strength, conditioning and dynamic agility. She brings more than 15 years as a Doctor of Physical Therapy and exercise physiologist and runs a private physical therapy and wellness practice.",
      ],
      sections: [
        {
          title: "As an athlete",
          items: ["UC San Diego cross country and track, 2001 to 2005", "Raced at the NCAA Division II championship level"],
        },
        {
          title: "Coaching",
          items: ["UC San Diego distance runners, 2006 to 2010", "San Diego Waves youth team, since 2021"],
        },
      ],
    },
  },
  {
    id: "ali",
    name: "Doc Ali",
    role: "Sports psychology",
    summary: "Mental training for confidence, focus and resilience. PhD in clinical psychology.",
    photo: { src: "/images/coach-ali.jpg", alt: "Doc Ali", position: "50% 0" },
    bio: {
      intro: [
        "Dr. Alison Arnold, known as Doc Ali, has spent about 30 years teaching athletes the mental side of performance: confidence, focus, resilience and courage. She pioneered mental training in gymnastics and has worked with athletes in most sports, at nearly every level.",
      ],
      sections: [
        {
          title: "Credentials",
          items: [
            "PhD in Clinical Psychology",
            "Master's in Counseling Psychology",
            "Certificate in Neuroscience and Leadership, MIT",
          ],
        },
        {
          title: "Experience",
          items: [
            "Olympians, world champions, national champions and NCAA teams, including back-to-back NCAA national champions",
          ],
        },
      ],
      link: {
        label: "More about Doc Ali at Head Games ↗",
        href: "https://headgamesworld.com/about-us/alison-arnold-doc-ali-phd/",
      },
    },
  },
];

export const coachQuote = { text: "“Capable of far more than you ever imagined.”", by: "Coach J" };

export const colleges = [
  { name: "UCLA", src: "/images/logos/ucla.png", w: 735, h: 351, width: "60%" },
  { name: "Brown", src: "/images/logos/brown.png", w: 741, h: 130, width: "73%" },
  { name: "UC Berkeley", src: "/images/logos/berkeley.png", w: 748, h: 204, width: "73%" },
  { name: "UC Davis", src: "/images/logos/uc-davis.png", w: 742, h: 124, width: "73%" },
  { name: "Wake Forest", src: "/images/logos/wake-forest.png", w: 748, h: 148, width: "73%" },
  { name: "Williams", src: "/images/logos/williams.png", w: 748, h: 123, width: "73%" },
  { name: "Colorado School of Mines", src: "/images/logos/colorado-mines.png", w: 748, h: 36, width: "90%" },
  { name: "Oberlin", src: "/images/logos/oberlin.png", w: 748, h: 258, width: "71%" },
  { name: "Chico State", src: "/images/logos/chico-state.png", w: 566, h: 355, width: "52%" },
  { name: "Seattle Pacific", src: "/images/logos/seattle-pacific.png", w: 682, h: 352, width: "58%" },
  { name: "Southern Oregon", src: "/images/logos/southern-oregon.png", w: 745, h: 165, width: "73%" },
  { name: "Lewis & Clark", src: "/images/logos/lewis-clark.png", w: 502, h: 329, width: "51%" },
];

export const press = [
  {
    source: "San Diego Union-Tribune · Nov 2026",
    title: "Sage Creek boys rally without their No. 3 runner to win the state cross country championship",
    href: "https://www.sandiegouniontribune.com/2026/11/28/sage-creek-boys-rally-without-no-3-runner-wins-state-cross-country-championship/",
  },
  {
    source: "San Diego Union-Tribune · Nov 2026",
    title: "San Diego's best ever: Sage Creek arrives at state looking to secure its place in history",
    href: "https://www.sandiegouniontribune.com/2026/11/26/san-diegos-best-ever-sage-creek-arrives-at-state-cross-country-championships-looking-to-secure-place-in-history/",
  },
  {
    source: "Marin Independent Journal · Apr 2017",
    title: "San Rafael cross country and track coach Jason Jacobson steps down after 18 years",
    href: "https://www.marinij.com/2017/04/16/san-rafael-cross-country-track-coach-jason-jacobson-steps-down-after-18-years/",
  },
  {
    source: "Marin Independent Journal · Nov 2013",
    title: "San Rafael boys coach has helped create a perennial state contender",
    href: "https://www.marinij.com/2013/11/28/prep-cross-country-san-rafael-boys-coach-has-helped-create-a-perennial-state-contender/",
  },
  {
    source: "Cross Country Express · Dec 2010",
    title: "Catching up with San Rafael coach Jason Jacobson after the state title",
    href: "https://www.crosscountryexpress.com/2010/12/catching-up-with-san-rafael-coach-jason.html?m=0",
  },
];

// Meets

const meetPhotos = {
  pack: "/images/girls-pack.jpg",
  night: "/images/mind.jpg",
  state: "/images/cif-state.jpg",
  section: "/images/section-banners.jpg",
  boy: "/images/boy-racing.jpg",
};

export type Meet = {
  date: string; // YYYY-MM-DD
  name: string;
  location: string;
  start?: string;
  who?: string;
  standards?: { label?: string; boys: string; girls: string };
  photo: string;
  position: string;
  url: string;
};

const AN = "https://www.athletic.net/CrossCountry/meet/";

const meets2026: Meet[] = [
  { date: "2026-09-05", name: "Cool Breeze Invitational", location: "Galway Downs, Temecula", who: "Varsity, select JV", photo: meetPhotos.boy, position: "70% 40%", url: AN + "264385" },
  { date: "2026-09-12", name: "Cluster 1", location: "San Dieguito Sports Complex, Carlsbad", start: "9:10 AM", who: "Whole team", photo: meetPhotos.pack, position: "45% 50%", url: AN + "275886" },
  { date: "2026-09-19", name: "Woodbridge Invitational", location: "Great Park, Irvine", who: "Varsity, select JV", standards: { label: "JV", boys: "21:00", girls: "23:00" }, photo: meetPhotos.night, position: "42% 20%", url: AN + "273870" },
  { date: "2026-09-26", name: "Grit & Grind Invitational", location: "Cal State San Marcos", start: "8:00 AM", who: "Whole team helps", photo: meetPhotos.pack, position: "45% 50%", url: AN + "274059" },
  { date: "2026-10-03", name: "Central Park Invitational", location: "Central Park, Huntington Beach", who: "Varsity, select JV", standards: { label: "JV", boys: "22:00", girls: "24:00" }, photo: meetPhotos.boy, position: "70% 40%", url: AN + "273015" },
  { date: "2026-10-09", name: "Rose City Invitational", location: "Rose City Golf Course, Portland", start: "2:30 PM", who: "Varsity", standards: { boys: "16:30", girls: "19:00" }, photo: meetPhotos.night, position: "42% 20%", url: AN + "271447" },
  { date: "2026-10-17", name: "Cluster 2", location: "Del Norte High School, San Diego", start: "5:15 PM", who: "Whole team", photo: meetPhotos.pack, position: "45% 50%", url: AN + "274063" },
  { date: "2026-10-23", name: "Mt. SAC Invitational", location: "Mt. San Antonio College, Walnut", who: "Varsity, select JV", standards: { label: "JV", boys: "20:00", girls: "22:00" }, photo: meetPhotos.boy, position: "70% 40%", url: AN + "273894" },
  { date: "2026-10-30", name: "JV Championship", location: "Guajome Park Academy, Vista", start: "3:30 PM", photo: meetPhotos.pack, position: "45% 50%", url: AN + "275445" },
  { date: "2026-11-07", name: "NCC League Championships", location: "Kit Carson Park, Escondido", start: "8:25 AM", who: "Top 12", photo: meetPhotos.night, position: "42% 20%", url: AN + "275449" },
  { date: "2026-11-14", name: "CIF San Diego Section Championships", location: "Morley Field, San Diego", start: "9:00 AM", who: "Top 7", photo: meetPhotos.section, position: "50% 60%", url: AN + "275452" },
  { date: "2026-11-28", name: "CIF State Championships", location: "Woodward Park, Fresno", who: "Qualifiers", photo: meetPhotos.state, position: "50% 45%", url: AN + "273403" },
];

const meets2027: Meet[] = [
  { date: "2027-10-08", name: "Rose City Championship Invite", location: "Rose City Golf Course, Portland", who: "Varsity", photo: meetPhotos.night, position: "42% 20%", url: "https://www.athletic.net/team/53118/cross-country/2027" },
];

// Newest season first. As 2027 fills in, remove 2026 meets one by one.
export const seasons = [
  { year: 2027, meets: meets2027 },
  { year: 2026, meets: meets2026 },
];
