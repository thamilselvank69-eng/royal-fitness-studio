export interface BusinessInfo {
  name: string;
  subName: string;
  badgeTag: string;
  logoUrl: string;
  signboardUrl: string;
  founder: {
    name: string;
    role: string;
    experience: string;
    title: string;
    message: string;
  };
  tagline: string;
  subTagline: string;
  address: {
    line1: string;
    line2: string;
    landmark: string;
    city: string;
    state: string;
    pincode: string;
    country: string;
    fullFormatted: string;
  };
  contact: {
    phone: string;
    phoneFormatted: string;
    phoneInternational: string;
    whatsappNumber: string;
    whatsappLink: string;
    mapsUrl: string;
    directionsUrl: string;
  };
  rating: {
    score: number;
    maxScore: number;
    platform: string;
  };
  establishedYear: number;
  experienceYears: number;
  facilitySize: string;
  features: string[];
  hours: {
    general: string;
    menMorning: string;
    menEvening: string;
    womenExclusive: string;
    sunday: string;
  };
  openingSchedule: {
    day: string;
    hours: string;
  }[];
}

export const BUSINESS_CONFIG: BusinessInfo = {
  name: "ROYAL FITNESS STUDIO",
  subName: "MALE & FEMALE AC GYM",
  badgeTag: "ESTD 2012 • UNISEX GYM",
  logoUrl: "/images/royal-gym/royal-crest-logo.png",
  signboardUrl: "/images/royal-gym/royal-fitness-studio-sign.png",
  founder: {
    name: "D. Parthasarathy",
    role: "Founder & Managing Director",
    experience: "14+ Years Fitness Master & Biomechanics Specialist",
    title: "Chief Fitness Architect",
    message: "Since 2012, our mission has been simple: provide Vedasandur with world-class biomechanics, 100% safe AC training environment, and personalized nutrition science. We treat every member as royal family."
  },
  tagline: "BUILD YOUR STRENGTH. OWN YOUR ROYAL TRANSFORMATION.",
  subTagline: "NO. 1 PREMIUM FITNESS STUDIO IN VEDASANDUR SINCE 2012 • 2,500 SQ FT FULLY AIR-CONDITIONED",
  address: {
    line1: "Opposite Vadamadurai Road",
    line2: "Kalanjipatty",
    landmark: "Government Boys School",
    city: "Vedasandur",
    state: "Tamil Nadu",
    pincode: "624710",
    country: "India",
    fullFormatted: "Government Boys School, opposite Vadamadurai Road, Kalanjipatty, Vedasandur, Tamil Nadu 624710, India.",
  },
  contact: {
    phone: "09363945559",
    phoneFormatted: "+91 93639 45559",
    phoneInternational: "+919363945559",
    whatsappNumber: "919363945559",
    whatsappLink: "https://wa.me/919363945559",
    mapsUrl: "https://maps.app.goo.gl/Gue77f4XA6gkE6ZLA",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Govt+Boys+School,+Kalanjipatty,+Vedasandur,+Tamil+Nadu+624710",
  },
  rating: {
    score: 4.6,
    maxScore: 5.0,
    platform: "Google Reviews",
  },
  establishedYear: 2012,
  experienceYears: 14,
  facilitySize: "2,500 Sq Ft Fully Air-Conditioned",
  features: [
    "2,500 Sq Ft Luxury Fully Air-Conditioned Arena",
    "Alpine & Latest Version Biomechanics Imported Machines",
    "Dedicated Cardiac Centering & Endurance Zone",
    "CrossFit Mechanics & Heavy Strength Conditioning Zone",
    "Rest & Separate Dressing Rooms for Men and Women",
    "Dedicated Restrooms for Men and Women",
    "80-Point Full Body Zero-Gravity Recovery Massage Chairs",
    "Biometric Access & 24/7 Security Surveillance",
    "Certified Personal Trainers & Biomechanical Form Coaches",
    "Custom Diet & Nutrition (Weight Loss, Muscle Gain, PCOD/PCOS)",
    "Exclusive Women-Friendly Shift (10:00 AM – 4:00 PM)",
    "Open 24/7 Round-the-Clock Fitness Freedom"
  ],
  hours: {
    general: "Open 24/7 (365 Days Uninterrupted)",
    menMorning: "4:00 AM – 10:00 AM",
    womenExclusive: "10:00 AM – 4:00 PM (100% Women Exclusive & Safe Privacy)",
    menEvening: "4:00 PM – 11:00 PM",
    sunday: "Open 24/7"
  },
  openingSchedule: [
    { day: "Monday", hours: "Open 24/7" },
    { day: "Tuesday", hours: "Open 24/7" },
    { day: "Wednesday", hours: "Open 24/7" },
    { day: "Thursday", hours: "Open 24/7" },
    { day: "Friday", hours: "Open 24/7" },
    { day: "Saturday", hours: "Open 24/7" },
    { day: "Sunday", hours: "Open 24/7" },
  ],
};

export const createWhatsAppUrl = (message: string) => {
  return `https://wa.me/${BUSINESS_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
};

export const WHATSAPP_INTENTS = {
  joinNow: "Hello D. Parthasarathy Sir (Royal Unisex Gym Vedasandur), I am interested in joining your gym. Please share membership details.",
  freeTrial: "Hello Royal Unisex Gym, I would like to book my FREE 1-Day Trial Session & Body Analysis at Vedasandur.",
  callOwner: "Hello D. Parthasarathy Sir, I have a doubt regarding gym membership, timing, and personal training. Please assist.",
  membershipEnquiry: "Hello, I want to know about the 1-Month, 6-Month, and 1-Year (Buy 1 Year Get 1 Year Free) Membership Offer!",
  buy1Get1Offer: "Hello Royal Gym! I want to claim the Special 1-Year + 1-Year Free BOGO Membership Offer. Please reserve my spot!",
  generalEnquiry: "Hello Royal Unisex Gym Vedasandur, I would like to enquire about your 2,500 sq ft AC facilities and certified coaching.",
  dietPlanEnquiry: (goal: string) => `Hello D. Parthasarathy Sir, I used your website BMI Calculator for ${goal}. I would like my 1-Month Personalized Diet & Workout Chart!`,
  programEnquiry: (programName: string) => `Hello Royal Unisex Gym Vedasandur, I am interested in your ${programName} program. Could you share more information?`,
  womenShiftEnquiry: "Hello Royal Gym, I would like to know more about the 10:00 AM to 4:00 PM Women's Safe Exclusive Training Shift.",
  massageEnquiry: "Hello, please provide details on your 80-Point Zero-Gravity Calf & Full Body Blood Circulation Massage Facility.",
  googleReviewDirect: "https://maps.app.goo.gl/Gue77f4XA6gkE6ZLA",
};
