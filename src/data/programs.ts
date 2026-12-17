export interface ProgramItem {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
}

export const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: "bodybuilding",
    number: "01",
    title: "BODYBUILDING",
    category: "Hypertrophy & Form",
    tagline: "Sculpt Precision Muscle & Strength",
    description: "Structured progressive overload resistance routines emphasizing strict biomechanical execution, targeted muscle engagement, and disciplined consistency.",
    image: "/images/royal-gym/strength-equipment.jpg",
    features: [
      "Targeted split workout architectures",
      "Free weight & barbell compound lifts",
      "Isolation & cable movement mechanics",
      "Proper form & safety coaching"
    ]
  },
  {
    id: "fitness",
    number: "02",
    title: "FITNESS",
    category: "General Health & Tone",
    tagline: "Total Body Vitality & Daily Energy",
    description: "Balanced fitness conditioning designed for men and women wanting sustainable strength, core stability, improved flexibility, and elevated daily wellness.",
    image: "/images/royal-gym/gym-interior-hero.jpg",
    features: [
      "Full-body conditioning circuits",
      "Core stabilization & posture focus",
      "Adaptable routines for all fitness levels",
      "Sustainable lifestyle integration"
    ]
  },
  {
    id: "cardio",
    number: "03",
    title: "CARDIO",
    category: "Endurance & Stamina",
    tagline: "Elevate Aerobic Capacity & Health",
    description: "Modern cardio conditioning utilizing premium motorized treadmills, stationary cycles, and interval training to reinforce heart health and aerobic endurance.",
    image: "/images/royal-gym/treadmill-cardio.jpg",
    features: [
      "High-performance motorized treadmills",
      "Dedicated stationary cycle stations",
      "Low-impact and high-intensity options",
      "Cardiovascular stamina progression"
    ]
  },
  {
    id: "weight-gain",
    number: "04",
    title: "WEIGHT GAIN",
    category: "Mass & Lean Bulk",
    tagline: "Structured Muscle Building & Strength",
    description: "Targeted resistance programming paired with guidance on training volume and progressive overload to support healthy muscle mass and overall physical development.",
    image: "/images/royal-gym/cardio-machines.jpg",
    features: [
      "Compound heavy lifting focus",
      "Progressive volume tracking",
      "Recovery & consistency orientation",
      "Structured mass progression"
    ]
  },
  {
    id: "weight-loss",
    number: "05",
    title: "WEIGHT LOSS",
    category: "Fat Burn & Conditioning",
    tagline: "High-Energy Caloric Expenditure",
    description: "Dynamic training combinations merging metabolic conditioning with resistance exercises to promote active fat loss, stamina, and lean body definition.",
    image: "/images/royal-gym/gym-event-interior.jpg",
    features: [
      "Metabolic conditioning intervals",
      "Caloric-burn resistance circuits",
      "Female & male friendly coaching",
      "Consistent routine adherence"
    ]
  },
  {
    id: "cross-fit",
    number: "06",
    title: "CROSS FIT",
    category: "Functional Athleticism",
    tagline: "Explosive Functional Performance",
    description: "High-demand functional movement sessions blending multi-joint exercises, explosive conditioning, and agility training to develop complete physical readiness.",
    image: "/images/royal-gym/trophy-community.jpg",
    features: [
      "Dynamic functional multi-joint sets",
      "Speed, agility & endurance conditioning",
      "High-energy community camaraderie",
      "Challenging functional routines"
    ]
  }
];
