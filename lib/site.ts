// One place for the facts the site states. The page, the structured data
// (JSON-LD) and /llms.txt all read from here, so they never disagree.

export const site = {
  name: "Habinaut",
  url: "https://habinaut.app",
  title: "Habinaut: Habit Tracker Game & AI Daily Planner for iPhone",
  description:
    "Plan your day, tick off your habits and launch a rocket every evening. Habinaut turns your daily score into fuel and your streak into a space journey, with an AI day planner, Apple Health tracking and alarms that ring on Silent.",
  tagline: "The habit tracker that flies you to the stars.",
  mascot: "Vega",
  maker: "Kanishk Bharti",
  email: "support@habinaut.app",
  // Set NEXT_PUBLIC_APP_STORE_URL once the app is live. Until then the
  // download buttons say "Coming soon to the App Store".
  appStoreUrl: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "",
  // The numeric App Store ID (from the App Store link, after "id"). Adds the
  // Smart App Banner in Safari on iPhone.
  appStoreId: process.env.NEXT_PUBLIC_APP_STORE_ID ?? "",
  pricing: {
    yearly: "$34.99",
    monthly: "$5.99",
    trialDays: 7,
    note: "US prices. The App Store shows the price for your country.",
  },
  keywords: [
    "habit tracker",
    "habit tracker game",
    "gamified habit tracker",
    "AI daily planner",
    "day planner",
    "streak tracker",
    "to-do list",
    "routine planner",
    "habit tracker for iPhone",
    "Apple Health habit tracker",
  ],
} as const;

export type Row = { label: string; free: string | boolean; pro: string | boolean };

export const compare: { group: string; rows: Row[] }[] = [
  {
    group: "Your day",
    rows: [
      { label: "Vega builds your timed plan", free: false, pro: true },
      { label: "Plan out loud, hands-free", free: false, pro: true },
      { label: "Your to-do list", free: true, pro: true },
    ],
  },
  {
    group: "Your habits",
    rows: [
      { label: "Habits you can keep", free: "5", pro: "Unlimited" },
      { label: "Ticked for you by Apple Health", free: false, pro: true },
      { label: "Alarms that ring on Silent", free: false, pro: true },
      { label: "What lifts your score", free: "7 days", pro: "All time" },
    ],
  },
  {
    group: "Your journey",
    rows: [
      { label: "Planets to land on", free: "7", pro: "14" },
      { label: "Breaks that save your streak", free: "2 a year", pro: "Monthly" },
      { label: "Pro ships, rooms and app icons", free: false, pro: true },
      { label: "Live launch countdown", free: false, pro: true },
    ],
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What is Habinaut?",
    a: "Habinaut is a habit tracker and day planner for iPhone that plays like a small space game. You plan your day, tick off tasks and habits, and launch a rocket every evening. Your score out of 10 becomes fuel, and your streak flies Vega's ship from planet to planet.",
  },
  {
    q: "Is Habinaut free?",
    a: "Yes. The free version includes your to-do list, up to 5 habits, the daily launch and score, streaks, Vega's cabin and the first star system of 7 planets. Habinaut Pro is optional.",
  },
  {
    q: "What does Habinaut Pro include?",
    a: "Pro adds the AI day planner, planning by voice, unlimited habits, goals that tick themselves from Apple Health, alarms that ring on Silent, all-time insights, a second star system with 7 more planets, a break every month, Pro ships, rooms and app icons, and a launch countdown on the Lock Screen and in the Dynamic Island.",
  },
  {
    q: "How much does Habinaut Pro cost?",
    a: "Habinaut Pro is $34.99 a year with a 7-day free trial, or $5.99 a month, in the US. The App Store shows the price for your country before you buy. You can cancel any time in iPhone Settings.",
  },
  {
    q: "How does the AI day planner work?",
    a: "Write or say your day the way you'd tell a friend, for example \"gym 7 to 8, call mum after lunch, finish the report\". Vega turns it into a timed plan with steps, around your goals and habits. You can ask for changes such as a lighter day or a later start. It's part of Habinaut Pro.",
  },
  {
    q: "Does Habinaut work with Apple Health?",
    a: "Yes, with Pro. Habinaut can read steps, water, workouts, sleep and mindful minutes so those habits fill in by themselves. It only reads from Apple Health and never writes to it, and Health data is never used for ads or sold.",
  },
  {
    q: "What happens if I miss a day?",
    a: "Your streak doesn't have to break. You get off days for planned rest, streak freezes that cover a missed day automatically, and breaks that park the ship for a trip or a busy week. If a streak does break, you can repair it.",
  },
  {
    q: "How is the daily score worked out?",
    a: "The score out of 10 is based only on the tasks you planned and the daily target you set. It measures how much of your own plan you finished, not how productive or good a person you are.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can use Habinaut without signing in, and everything stays on your phone. Signing in with Apple backs up your data so you can restore it on a new phone. The AI planner needs you to sign in.",
  },
  {
    q: "Is my data private?",
    a: "Habinaut has no ads, no tracking across other apps, no analytics SDKs, and never sells your data. You can delete your account and all your data from inside the app at any time.",
  },
  {
    q: "Which devices does Habinaut work on?",
    a: "Habinaut is made for iPhone. Some features, like the Lock Screen countdown and alarms that ring on Silent, need a recent version of iOS.",
  },
];

export const features = [
  {
    img: "/img/features/feature-1.webp",
    title: "Vega plans your day",
    body: "Write or say what's on. Vega turns it into a timed plan around your goals, with steps for the bigger tasks.",
    pro: true,
  },
  {
    img: "/img/features/feature-2.webp",
    title: "Habits that fit your life",
    body: "Water, steps, reading, focus sessions, workouts. Count them, check them off, or break them into steps.",
    pro: false,
  },
  {
    img: "/img/features/feature-3.webp",
    title: "Goals that tick themselves",
    body: "Steps, sleep, workouts and mindful minutes fill in from Apple Health. Read-only, and it stays private.",
    pro: true,
  },
  {
    img: "/img/features/feature-4.webp",
    title: "Alarms that ring on Silent",
    body: "Set an important goal to Alarm and it rings like a clock alarm, even when your phone is on Silent.",
    pro: true,
  },
  {
    img: "/img/features/feature-5.webp",
    title: "Launch countdown",
    body: "Your rocket counts down to the evening launch on the Lock Screen and in the Dynamic Island.",
    pro: true,
  },
  {
    img: "/img/features/feature-6.webp",
    title: "A cabin that's yours",
    body: "Spend Stardust on furniture, ships and rooms, and decorate the cabin Vega lives in.",
    pro: false,
  },
] as const;

export const planets = [
  { id: "moon", name: "Moon" },
  { id: "mira", name: "Mira" },
  { id: "kepler", name: "Kepler" },
  { id: "nimbus", name: "Nimbus" },
  { id: "bloom", name: "Bloom" },
  { id: "halo", name: "Halo" },
  { id: "ember", name: "Ember" },
  { id: "lumen", name: "Lumen" },
  { id: "prism", name: "Prism" },
  { id: "nova", name: "Nova" },
] as const;
