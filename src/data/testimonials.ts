export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  rating: number;
  highlight: string;
  reviewText: string;
  badge?: string;
  source: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "bala-kumar",
    name: "Bala Kumar",
    role: "Regular Member",
    rating: 5,
    highlight: "The environment keeps me consistent with my fitness journey",
    reviewText: "I’ve been working out at Royal Gym regularly, and I’m really enjoying the experience. The atmosphere is motivating, the equipment is good, and the overall environment keeps me consistent with my fitness journey.",
    badge: "Verified Member",
    source: "Google Review"
  },
  {
    id: "clement-antony",
    name: "Clement Antony",
    role: "Dedicated Gym Member",
    rating: 5,
    highlight: "Knowledgeable trainer who gives proper guidance on technique",
    reviewText: "Great gym with a clean environment and good equipment. Vijay Sarathi is an excellent, knowledgeable, and supportive trainer who gives proper guidance and focuses on technique.",
    badge: "Verified Member",
    source: "Google Review"
  },
  {
    id: "rakavi-karupusami",
    name: "Rakavi Karupusami",
    role: "Unisex Fitness Member",
    rating: 5,
    highlight: "Safe and secure environment for women with friendly trainers",
    reviewText: "Praised the safe and secure environment for women and the friendly trainers who support weight-loss goals and personal fitness journeys with genuine encouragement.",
    badge: "Unisex Community",
    source: "Google Review"
  },
  {
    id: "k-rithish",
    name: "K. Rithish",
    role: "Fitness Enthusiast",
    rating: 5,
    highlight: "Friendly people, supportive coaches and a family-like atmosphere",
    reviewText: "Praised the gym's friendly people, supportive coaches and family-like atmosphere that keeps everyone inspired to show up every single day.",
    badge: "Verified Member",
    source: "Google Review"
  },
  {
    id: "guru-prasath",
    name: "Guru Prasath",
    role: "Strength & Conditioning Member",
    rating: 5,
    highlight: "A place to build strength, discipline, and authentic habits",
    reviewText: "Described it as a good gym with a friendly coach, good equipment and a place to build strength and discipline through consistency and hard work.",
    badge: "Verified Member",
    source: "Google Review"
  }
];
