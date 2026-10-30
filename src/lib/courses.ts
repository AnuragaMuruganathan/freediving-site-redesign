export type Course = {
  slug: string;
  level: string;
  name: string;
  tagline: string;
  intro: string;
  duration: string;
  price: string;
  image: string;
  /** object-position for the image in short crops (drawer header), when the subject isn't centred. */
  imagePosition?: string;
  /** Short facts shown in the drawer's facts bar. */
  facts: { label: string; value: string }[];
  lists: { title: string; items: string[] }[];
  schedule?: { title: string; rows: { time: string; label: string }[] };
  featured?: boolean;
};

export const courses: Course[] = [
  {
    slug: "wave-1-beginner",
    level: "Wave 1",
    name: "Beginner Course",
    tagline: "Learn the basics",
    intro: "Connect with your breath and discover your natural ability underwater — calm, focused, on a single breath.",
    duration: "2 days",
    price: "IDR 5 million",
    image: "/images/courses/wave-1.jpg",
    imagePosition: "50% 15%",
    featured: true,
    facts: [
      { label: "Duration", value: "2 days" },
      { label: "Price", value: "IDR 5M" },
      { label: "Max depth", value: "20 m" },
      { label: "Certification", value: "Molchanovs W1" },
    ],
    lists: [
      {
        title: "What you’ll learn",
        items: [
          "Freediving history and disciplines",
          "Physics: pressure and buoyancy",
          "Equalization techniques",
          "Breathing and breath-hold lab",
          "The Mammalian Diving Response",
          "Relaxing pranayama and lung stretching",
          "Buddy system and rescue drills",
          "Skills and technique development",
        ],
      },
      {
        title: "Included",
        items: [
          "All freediving equipment",
          "Molchanovs manuals, videos and final exam",
          "Certification on completion",
          "Video memories",
        ],
      },
    ],
    schedule: {
      title: "Daily 8:30 — 17:30",
      rows: [
        { time: "Day 1", label: "Theory, pool session, first ocean session" },
        { time: "Day 2", label: "Freediver yoga, breathing, two ocean sessions" },
      ],
    },
  },
  {
    slug: "wave-2-intermediate",
    level: "Wave 2",
    name: "Intermediate Course",
    tagline: "Take your skills to the next level",
    intro: "Refine your technique, explore freefall and train for longer, deeper dives with advanced safety and rescue.",
    duration: "4 days",
    price: "IDR 7 million",
    image: "/images/courses/wave-2.jpg",
    featured: true,
    facts: [
      { label: "Duration", value: "4 days" },
      { label: "Price", value: "IDR 7M" },
      { label: "Prerequisite", value: "Wave 1" },
      { label: "Certification", value: "Molchanovs W2" },
    ],
    lists: [
      {
        title: "Part of this course",
        items: [
          "Four open water sessions on the buoy",
          "Two pool sessions",
          "Freefall and no-fins introduction",
          "Frenzel equalization and pre-dive optimization",
          "Fun dive at the USAT Liberty shipwreck",
          "Static training, buddy system and coaching",
          "Shallow water blackout safety and rescue",
          "Video analysis of your technique",
        ],
      },
      {
        title: "Before you join",
        items: [
          "Wave 1 or an equivalent certification",
          "Comfortable and relaxed in the water",
          "Familiar with basic safety procedures",
        ],
      },
    ],
  },
  {
    slug: "wave-3-advanced",
    level: "Wave 3",
    name: "Advanced Course",
    tagline: "Become an underwater mammal",
    intro: "A semi-professional certificate — dive safely to 40 m and assist instructors.",
    duration: "7 days",
    price: "IDR 10 million",
    image: "/images/courses/wave-3-alt.jpg",
    featured: true,
    facts: [
      { label: "Duration", value: "7 days" },
      { label: "Price", value: "IDR 10M" },
      { label: "Max depth", value: "40 m" },
      { label: "Certification", value: "Molchanovs W3" },
    ],
    lists: [
      {
        title: "What you’ll learn",
        items: [
          "Deep equalization — Frenzel & Mouthfill",
          "Advanced free-fall and streamlining",
          "Body position, weighting and efficiency",
          "Mental training and deep relaxation",
          "CO₂ & O₂ tolerance",
          "Deep-water rescue and safety",
          "Training independently beyond Wave 3",
        ],
      },
      {
        title: "Included",
        items: [
          "All freediving equipment",
          "Yoga and breathwork sessions",
          "Video analysis and feedback",
          "Personal training plan and coaching",
        ],
      },
      {
        title: "Requirements",
        items: [
          "Molchanovs Wave 2 or equivalent",
          "Pool: STA 3:30 · DYNB 75 m · DNF 50 m",
          "Depth: CWTB & FIM 34–40 m · CNF 25 m",
          "Rescue from 20 m · 20 m surface tow",
        ],
      },
    ],
  },
  {
    slug: "master-program",
    level: "Program",
    name: "Master Program",
    tagline: "Join the community",
    intro: "A month of full immersion — expert coaching, daily ocean sessions and a crew of like-minded freedivers.",
    duration: "4 weeks",
    price: "IDR 18 million",
    image: "/images/courses/master.jpg",
    facts: [
      { label: "Duration", value: "4 weeks" },
      { label: "Price", value: "IDR 18M" },
      { label: "Prerequisite", value: "Wave 2" },
      { label: "Certification", value: "Molchanovs W3" },
    ],
    lists: [
      {
        title: "Program",
        items: [
          "Daily ocean sessions: depth, relaxation, safety",
          "Pool training for static and dynamic",
          "Equalization workshops — Frenzel & Mouthfill",
          "Yoga, mobility and stretching",
          "Mental training and visualization",
          "Optional instructor shadowing",
          "Video analysis of technique and posture",
        ],
      },
      {
        title: "Included",
        items: [
          "All freediving equipment",
          "Molchanovs Wave 3 certification",
          "Unlimited access to our facilities",
          "Personal coaching and training plan",
        ],
      },
    ],
    schedule: {
      title: "A day in the program · 3 days on, 1 rest",
      rows: [
        { time: "08:00", label: "Stretching and breathwork" },
        { time: "09:00", label: "Ocean session" },
        { time: "14:00", label: "Equalization workshop" },
        { time: "15:00", label: "Pool static" },
      ],
    },
  },
  {
    slug: "instructor-course",
    level: "Pro",
    name: "Instructor Course",
    tagline: "Turn your passion into a career",
    intro: "Become a Molchanovs instructor and lead others safely beneath the surface.",
    duration: "10 days",
    price: "IDR 24 million",
    image: "/images/courses/instructor.jpg",
    facts: [
      { label: "Duration", value: "10 days" },
      { label: "Price", value: "IDR 24M" },
      { label: "Prerequisite", value: "Wave 3" },
      { label: "Certification", value: "Molchanovs Instructor" },
    ],
    lists: [
      {
        title: "Part of this course",
        items: [
          "Teaching methodology and advanced theory",
          "Professional safety and rescue",
          "Coaching, evaluation and feedback",
          "Pool and open water teaching practice",
          "Equalization troubleshooting",
          "Course planning and risk management",
          "Real experience assisting and leading sessions",
        ],
      },
      {
        title: "Requirements",
        items: [
          "Molchanovs W3 or equivalent",
          "CPR / First Aid (under 2 years old)",
          "40 m CWTB & FIM · 30 m CNF",
          "Rescue from 25 m + 50 m tow",
          "100 m DYN · 60 m DNF · 4 min STA",
          "Entry and final exam",
        ],
      },
    ],
  },
  {
    slug: "spearfishing",
    level: "Ocean",
    name: "Spearfishing",
    tagline: "Focused on safety, based in paradise",
    intro: "Freediving skills meet ethical, sustainable hunting — then taste the freshest fish of your life.",
    duration: "1 day",
    price: "IDR 4 million",
    image: "/images/courses/spearfishing.jpg",
    facts: [
      { label: "Duration", value: "1 day" },
      { label: "Price", value: "IDR 4M" },
      { label: "Prerequisite", value: "Wave 1" },
      { label: "Includes", value: "Day trip" },
    ],
    lists: [
      {
        title: "Spearfishing course",
        items: ["Safety first", "History and techniques", "Sustainable fishing", "Includes a day trip"],
      },
      {
        title: "Spearfishing trip",
        items: [
          "Day fishing with professional guides",
          "Small groups only",
          "Blue water (FADs), reef and drift dives",
        ],
      },
    ],
  },
  {
    slug: "surf-survival",
    level: "Surf",
    name: "Surf Survival",
    tagline: "Take your surfing to the next level",
    intro: "Stay calm under pressure — breath control tailored to your surf level, from beginner to big waves.",
    duration: "1 day",
    price: "IDR 3 million",
    image: "/images/courses/surf-survival.jpg",
    facts: [
      { label: "Duration", value: "1 day" },
      { label: "Price", value: "IDR 3M" },
      { label: "Level", value: "All surfers" },
      { label: "Format", value: "Personalised" },
    ],
    lists: [
      {
        title: "Topics",
        items: [
          "Breathing and relaxation",
          "Dry breath-hold with pulse oximeter",
          "Understanding CO₂ and O₂",
          "Stressed breath-hold",
          "Swimming pool drills",
          "Training and visualization",
        ],
      },
    ],
  },
];

export const courseBySlug = Object.fromEntries(courses.map((c) => [c.slug, c]));

/** "Wave 1 Beginner Course" for the Wave levels, otherwise just the course name. */
export function courseTitle(c: Course) {
  return c.level.startsWith("Wave") ? `${c.level} ${c.name}` : c.name;
}
