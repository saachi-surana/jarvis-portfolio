// All copy for /arhan (Saachi's brother). Facts came from Saachi on Dec 23,
// 2026: don't add claims, awards, contact details, a major or a career.

// Total community service hours. Update this one number; the page adds the "+".
export const SERVICE_HOURS = 1100;

export const ARHAN = {
  name: "Arhan Surana",
  school: "Interlake High School",
  classOf: "Class of 2028",
  tagline: "Curious about how things work, from cells to machines to markets.",
  path: "/arhan",
};

// `photo` = filename (without extension) in public/arhan/<folder>/.
export interface Build { title: string; tag?: string; text?: string; photos: string[] }
export const BUILDS: Build[] = [
  { title: "Mini cello and mini piano", tag: "WIND-UP, WOODEN",
    text: "Both play music.", photos: ["builds/cello", "builds/piano"] },
  { title: "FIRST Robotics Competition", tag: "TEAM 1899 // SAINTS ROBOTICS",
    text: "Mechanical subteam. Designed and built across every part of the robot, with a focus on the drivetrain.", photos: [] },
  { title: "FIRST LEGO League", tag: "GRADES 2–4 AND 6", photos: ["builds/fll"] },
  { title: "Build-your-own bookends", photos: ["builds/bookends"] },
];

export const LEGOS: { name: string; line: string; photo: string }[] = [
  { name: "Titanic",                      line: "LEGO",         photo: "legos/titanic" },
  { name: "Lamborghini Sián",             line: "LEGO Technic", photo: "legos/lamborghini-sian" },
  { name: "Ferrari Daytona SP3",          line: "LEGO Technic", photo: "legos/ferrari-daytona-sp3" },
  { name: "Bugatti Chiron",               line: "LEGO Technic", photo: "legos/bugatti-chiron" },
  { name: "Koenigsegg Sadair’s Spear",    line: "LEGO Technic", photo: "legos/koenigsegg-sadairs-spear" },
  { name: "Red Bull F1",                  line: "LEGO",         photo: "legos/red-bull-f1" },
];

export const INTERNSHIP = {
  role: "Marketing and Engineering Intern",
  company: "C2S Technologies",
  when: "Summer 2026",
  summary: "Worked on an AI inventory helper for small businesses, meant to reduce wasted orders and purchases.",
  parts: [
    { label: "Market research", text: "Target users and projected growth." },
    { label: "Engineering idea generation", text: "How it would be built and what set it apart." },
  ],
};

export const ACTIVITIES: { name: string; role?: string }[] = [
  { name: "Aviation Club", role: "Social Media Manager (officer)" },
  { name: "Yearbook", role: "Lead photographer, all of high school" },
  { name: "Girls’ Badminton", role: "Team manager" },
  { name: "Soccer", role: "Goalie" },
  { name: "DECA" },
  { name: "Neuroscience Club" },
  { name: "Medical club", role: "Formerly HOSA" },
  { name: "Red Cross Club" },
];

export interface AwardGroup { source: string; kind: string; items: { name: string; detail?: string }[] }
export const AWARDS: AwardGroup[] = [
  { source: "FIRST Robotics Competition, Team 1899", kind: "TEAM AWARDS", items: [
    { name: "Pacific Northwest District Championship Finalist", detail: "2024" },
    { name: "Team Sustainability Award", detail: "PNW District Auburn, 2024" },
    { name: "Team Sustainability Award", detail: "PNW District Sammamish, 2025" },
  ] },
  { source: "FIRST LEGO League", kind: "TEAM AWARDS", items: [
    { name: "Champion’s Award" }, { name: "Innovation Award" }, { name: "Robot Design Award" },
  ] },
  { source: "Interlake Yearbook, as lead photographer", kind: "PUBLICATION AWARDS", items: [
    { name: "American Scholastic Press Association award", detail: "2024 yearbook, Spirit" },
    { name: "Faire National Literary Award, 1st place", detail: "2024–25" },
    { name: "Faire National Literary Award, 1st place", detail: "2025–26" },
  ] },
];

export const SERVICE = {
  org: "Indian American Community Services",
  steps: [
    { grade: "8th grade", role: "Youth Outreach" },
    { grade: "9th grade", role: "Youth Council" },
    { grade: "10th grade", role: "Youth Board" },
  ],
};

export const OFF_DUTY = [
  "Soccer goalie since age 7", "Skiing", "Running", "Hiking", "Guitar", "Drawing",
  "Baking and molecular gastronomy", "Fortnite", "Satisfactory",
];
