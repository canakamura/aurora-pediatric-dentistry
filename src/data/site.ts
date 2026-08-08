import { Baby, HeartPulse, ShieldCheck, Sparkles } from "lucide-astro";

export const site = {
  name: "Aurora Pediatric Dentistry",
  phone: "(720) 886-0808",
  fax: "(720) 886-0994",
  email: "office@aurorapedsdentistry.com",
  address: "5657 S Himalaya St #200",
  cityStateZip: "Aurora, CO 80015",
  url: "https://aurorapedsdentistry.com",
};

export const officeHours = [
  ["Monday", "8:00am-3:30pm"],
  ["Tuesday", "7:30am-3:30pm"],
  ["Wednesday", "Closed"],
  ["Thursday", "8:00am-3:30pm"],
  ["Friday", "7:30am-3:30pm"],
  ["Saturday", "By Appointment"],
  ["Sunday", "Closed"],
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/new-patients", label: "New Patients" },
  { href: "/contact", label: "Contact" },
];
export const services = [
  {
    title: "Happy Checkups",
    text: "Gentle cleanings and exams that help little smiles stay bright.",
    icon: Sparkles,
  },
  {
    title: "Growing Smiles",
    text: "Preventive care and guidance for every stage of childhood.",
    icon: Baby,
  },
  {
    title: "Tooth Troubles",
    text: "Calm, caring help for toothaches, cavities, and dental injuries.",
    icon: HeartPulse,
  },
  {
    title: "Smile Protection",
    text: "Sealants, fluoride, and custom sports guards for confident play.",
    icon: ShieldCheck,
  },
];
export const faqs = [
  {
    q: "When should my child first visit the dentist?",
    a: "We recommend a first visit by their first birthday, or within six months of their first tooth arriving.",
  },
  {
    q: "How often should children see the dentist?",
    a: "Most children benefit from a checkup and cleaning every six months. We will always tailor recommendations to your child.",
  },
  {
    q: "Do you accept insurance?",
    a: "Please contact our office and our team will be happy to help with your coverage questions.",
  },
  {
    q: "What if my child is nervous?",
    a: "That is completely normal. Our team uses child-friendly language, a patient pace, and plenty of encouragement.",
  },
];
export const testimonials = [
  {
    quote:
      "My daughter actually asks when she gets to go back. The team made her feel so brave!",
    name: "Maya R.",
  },
  {
    quote:
      "Warm, patient, and wonderfully organized. We could not ask for a better dental home.",
    name: "Jordan T.",
  },
  {
    quote:
      "They turned a stressful toothache into a calm, reassuring visit for our whole family.",
    name: "Chris L.",
  },
];
