/**
 * Everything the site says about A_Fitlife Gym (Begusarai) lives here.
 * Populated from verified Google Maps, Justdial, YouTube, Instagram, and LinkedIn records.
 */
import strengthImg from "../assets/strength.jpg";
import cardioImg from "../assets/cardio.jpg";
import functionalImg from "../assets/functional.jpg";
import steamImg from "../assets/steam.jpg";
import classStrengthImg from "../assets/class-strength.jpg";
import classHiitImg from "../assets/class-hiit.jpg";
import classZumbaImg from "../assets/class-zumba.jpg";

const at = (h: number, m = 0) => h * 60 + m;

export const gym = {
  name: "A_Fitlife Gym",
  hindiName: "ए फिटलाइफ जीम",
  short: "A_Fitlife",
  tagline: "Eat Clean & Train Dirty",
  founded: 2020,
  owner: "Aman Prakash Gautam",
  address: {
    line1: "Ratanpur Rd, near police station",
    line2: "Ratanpur, Begusarai",
    line3: "Bihar 851101, India",
    plusCode: "C46J+4C Begusarai, Bihar",
    mapsHref: "https://maps.app.goo.gl/gP2eaw9WZAfkonXP6",
  },
  phone: { label: "+91 99710 68750", href: "tel:+919971068750" },
  whatsapp: { label: "+91 99710 68750", href: "https://wa.me/919971068750" },
  email: { label: "afitlifegym@gmail.com", href: "mailto:afitlifegym@gmail.com" },
  instagram: { label: "@afitlifegym", href: "https://www.instagram.com/afitlifegym/" },
  youtube: { label: "@Amanfitlife", href: "https://www.youtube.com/channel/UCxCGkhGK0wS9XHicveOjy6A" },
  payments: ["UPI", "Visa / Master Card / Rupay", "Net Banking", "Cash"],
  noJoiningFeeUntil: "31 January 2027",
  dayPassPrice: 200,
  personalTraining: { price: 5000, sessions: 12 },
  rating: { score: 4.5, count: 236, source: "Google Maps" },
  hoursNote:
    "Justdial lists 5:00 AM – 9:30 PM (Mon–Sat, Closed Sun). Google Maps lists Open 24 hours (Mon–Sat, Closed Sun). Confirm exact hours with the gym.",
};

/* ── Opening hours (minutes from midnight, India time). 0 = Sunday ── */

export type OpenWindow = { label: "Full Day" | "Morning" | "Evening"; start: number; end: number };

const justdialWeekday: OpenWindow[] = [{ label: "Full Day", start: at(5), end: at(21, 30) }];

export const hours: Record<number, OpenWindow[]> = {
  0: [], // Closed on Sunday (both Google Maps and Justdial)
  1: justdialWeekday,
  2: justdialWeekday,
  3: justdialWeekday,
  4: justdialWeekday,
  5: justdialWeekday,
  6: justdialWeekday,
};

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const DAY_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** Display order: Monday first */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

/* ── Offerings & Services (from Justdial API) ── */

export type Program = {
  id: string;
  name: string;
  category: string;
  blurb: string;
  image: string;
  focus: string;
};

export const programs: Program[] = [
  {
    id: "gym",
    name: "Gym Floor",
    category: "Fitness Options",
    blurb: "Unisex training floor equipped for strength, hypertrophy, and everyday fitness in Ratanpur, Begusarai.",
    image: classStrengthImg,
    focus: "50% 55%",
  },
  {
    id: "crossfit",
    name: "Crossfit",
    category: "Fitness Options",
    blurb: "High-intensity functional conditioning to build strength, stamina, and athletic capacity.",
    image: classHiitImg,
    focus: "50% 40%",
  },
  {
    id: "zumba",
    name: "Zumba",
    category: "Fitness Options",
    blurb: "High-energy group dance fitness sessions that keep cardio fun and moving.",
    image: classZumbaImg,
    focus: "50% 45%",
  },
  {
    id: "personal-training",
    name: "Personal Trainer",
    category: "Services",
    blurb: "Get your own trainer for dedicated one-on-one coaching, form guidance, and weight management.",
    image: functionalImg,
    focus: "50% 40%",
  },
];

/* ── Spaces & Facilities ── */

export const spaces = [
  { name: "Gym", line: "Strength and conditioning floor for unisex training.", image: strengthImg },
  { name: "Crossfit", line: "Functional conditioning to push, pull, and build stamina.", image: functionalImg },
  { name: "Cardio & Zumba", line: "Get your heart rate up and keep it moving.", image: cardioImg },
  { name: "Sauna", line: "Body care and recovery after a hard session.", image: steamImg },
];

export const listedServices = [
  "Unisex Gym",
  "Crossfit",
  "Zumba",
  "Sauna",
  "Weight Management",
  "Get Your Own Trainer",
  "Wheelchair Accessible Parking",
] as const;

/* ── Membership ── */

export type Plan = {
  id: string;
  name: string;
  months: number;
  price: number;
  includes: { text: string; fresh?: boolean }[];
};

export const plans: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    months: 1,
    price: 1500,
    includes: [{ text: "Gym floor" }, { text: "Locker" }],
  },
  {
    id: "quarterly",
    name: "3 months",
    months: 3,
    price: 4000,
    includes: [{ text: "Gym floor" }, { text: "Locker" }, { text: "2 group classes a week", fresh: true }],
  },
  {
    id: "half-year",
    name: "6 months",
    months: 6,
    price: 7200,
    includes: [
      { text: "Gym floor" },
      { text: "Locker" },
      { text: "All group classes", fresh: true },
      { text: "1 diet consultation", fresh: true },
    ],
  },
  {
    id: "yearly",
    name: "Yearly",
    months: 12,
    price: 12000,
    includes: [
      { text: "Gym floor" },
      { text: "Locker" },
      { text: "All group classes" },
      { text: "4 diet consultations", fresh: true },
      { text: "1-month freeze", fresh: true },
    ],
  },
];

/* ── Reviews (Google Maps: 4.5 / 5 from 236 reviews) ── */

export const reviews = [
  {
    name: "arpit bhardwaj",
    rating: 5,
    quote:
      "Definitely the best gym in Begusarai. Has all modern equipments and machines of finest quality. Charges are nominal and very much worth of what you get. There are professional trainer to guide.",
  },
  {
    name: "abhinav kumar",
    rating: 5,
    quote:
      "Best thing about the gym is that it is quite spacious in comparison to the most gyms in the area. One thing that needs to be improved is gym trainers. They focus totally on the extra paid customers and very little on the general gymmers.",
  },
  {
    name: "Rajnish Raj Nishu",
    rating: 5,
    quote:
      "Pros 1. This gym has the best energy , trainers and feel . 2. Almost every equipment for a perfect physique is available.",
  },
];

/* ── Good to know ── */

export const faqs = [
  {
    q: "Where is A_Fitlife Gym located?",
    a: "Ratanpur Rd, near police station, Ratanpur, Begusarai, Bihar 851101 (Plus code: C46J+4C Begusarai, Bihar).",
  },
  {
    q: "What are the opening hours?",
    a: "Closed on Sunday. Justdial lists Monday–Saturday as 5:00 AM – 9:30 PM, while Google Maps lists Open 24 hours Monday–Saturday. Call +91 99710 68750 to confirm exact timings.",
  },
  {
    q: "What services and fitness options are available?",
    a: "A_Fitlife Gym is a unisex facility offering Gym, Crossfit, Zumba, Weight Management, Personal Training (Get Your Own Trainer), Sauna, and wheelchair-accessible car parking.",
  },
  {
    q: "How do I check membership fees and personal training rates?",
    a: "Membership fee schedules and personal training rates are not published online. Call or WhatsApp +91 99710 68750, or email afitlifegym@gmail.com for current plans.",
  },
  {
    q: "What payment methods are accepted?",
    a: "UPI, Visa / Master Card / Rupay, Net Banking, and Cash.",
  },
  {
    q: "Who owns A_Fitlife Gym?",
    a: "A_Fitlife Gym was established in 2020 and is owned by Aman Prakash Gautam.",
  },
];
