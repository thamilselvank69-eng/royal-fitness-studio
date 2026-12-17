export interface GalleryItem {
  id: string;
  title: string;
  category: "Gym Interior" | "Equipment" | "Cardio" | "Community" | "Achievements";
  image: string;
  span: string; // for asymmetric masonry grid
  caption: string;
  verifiedContext: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "hero-interior",
    title: "Spacious Training Arena",
    category: "Gym Interior",
    image: "/images/royal-gym/gym-interior-hero.jpg",
    span: "col-span-12 md:col-span-8 row-span-2",
    caption: "Wide-angle authentic gym floor featuring iconic yellow ceiling accents and balanced training stations.",
    verifiedContext: "Main workout arena showing free-weights, mirrors and functional conditioning lanes."
  },
  {
    id: "trophy-champions",
    title: "Royal Legacy Celebration",
    category: "Achievements",
    image: "/images/royal-gym/trophy-community.jpg",
    span: "col-span-12 md:col-span-4 row-span-2",
    caption: "Members and champions gathering to celebrate dedication and hard-earned competitive honors.",
    verifiedContext: "Authentic trophy celebration highlighting member dedication and community pride."
  },
  {
    id: "strength-weights",
    title: "Precision Strength & Free Weights",
    category: "Equipment",
    image: "/images/royal-gym/strength-equipment.jpg",
    span: "col-span-12 md:col-span-4 row-span-1",
    caption: "Heavy-duty dumbbells, weight racks, and Olympic barbells calibrated for progressive resistance.",
    verifiedContext: "Dumbbells and strength racks calibrated for hypertrophy and power training."
  },
  {
    id: "cardio-fleet",
    title: "Endurance & Treadmill Suite",
    category: "Cardio",
    image: "/images/royal-gym/treadmill-cardio.jpg",
    span: "col-span-12 md:col-span-4 row-span-1",
    caption: "High-grade commercial treadmills aligned along our mirror wall for optimal pacing and form tracking.",
    verifiedContext: "Cardio stations for stamina building, interval work, and calorie burning."
  },
  {
    id: "community-members",
    title: "United Member Experience",
    category: "Community",
    image: "/images/royal-gym/member-lineup.jpg",
    span: "col-span-12 md:col-span-4 row-span-1",
    caption: "Authentic members standing side-by-side representing the discipline and brotherhood of Royal Unisex Gym.",
    verifiedContext: "Real gym members sharing mutual motivation across every age and background."
  },
  {
    id: "cardio-machines-zone",
    title: "Aerobic & Cycle Equipment",
    category: "Cardio",
    image: "/images/royal-gym/cardio-machines.jpg",
    span: "col-span-12 md:col-span-6 row-span-1",
    caption: "Complementary aerobic stations engineered for low-impact conditioning and joint-friendly endurance.",
    verifiedContext: "Dedicated cardio equipment zone within the gym floor."
  },
  {
    id: "gym-team-pride",
    title: "The Royal Gym Family",
    category: "Community",
    image: "/images/royal-gym/gym-team.jpg",
    span: "col-span-12 md:col-span-6 row-span-1",
    caption: "The heart of Royal Unisex Gym — supportive coaches and members driving daily progress.",
    verifiedContext: "Gym community and coaching support."
  },
  {
    id: "exterior-brand",
    title: "Historic Signboard & Landmark",
    category: "Gym Interior",
    image: "/images/royal-gym/exterior-signboard.jpg",
    span: "col-span-12 md:col-span-4 row-span-1",
    caption: "The recognizable Royal Unisex Gym identity proudly established in Vedasandur since 2013.",
    verifiedContext: "Physical gym entrance signboard at Kalanjipatty, Vedasandur."
  },
  {
    id: "event-interior-vibe",
    title: "Atmosphere & Energy",
    category: "Gym Interior",
    image: "/images/royal-gym/gym-event-interior.jpg",
    span: "col-span-12 md:col-span-8 row-span-1",
    caption: "High ceilings, natural air ventilation, and an electric atmosphere geared toward peak performance.",
    verifiedContext: "Interior view capturing the energetic training ambience."
  }
];
