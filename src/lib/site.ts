export const site = {
  name: "Freediving Amed",
  tagline: "Freediving & Yoga in Amed, Bali",
  url: "https://www.freedivingamed.com",
  email: "info@freedivingamed.com",
  phone: "+62 853 3700 3870",
  whatsapp: "https://wa.me/6285337003870",
  telegram: "https://t.me/Juajuancho",
  instagram: "https://www.instagram.com/freedivingamed",
  instagramHandle: "@freedivingamed",
  maps: "https://maps.app.goo.gl/7ruLtaucmNkG4b2J9",
  blog: "https://www.freedivingamed.com/blog",
};

export function whatsappLink(message?: string) {
  return message ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : site.whatsapp;
}

export const nav = [
  { id: "why", label: "Why us" },
  { id: "safety", label: "Safety" },
  { id: "school", label: "Our school" },
  { id: "community", label: "Community" },
  { id: "journal", label: "Journal" },
  { id: "contact", label: "Contact" },
] as const;

export const features = [
  { label: "Experience", icon: "award" },
  { label: "Beachfront", icon: "waves" },
  { label: "Small Groups", icon: "users" },
  { label: "Video", icon: "video" },
  { label: "Safety", icon: "shield" },
  { label: "New Gear", icon: "sparkles" },
  { label: "Best Spot", icon: "pin" },
  { label: "Chill Vibes", icon: "palm" },
] as const;

export const partners = [
  { name: "Molchanovs", href: "https://us.molchanovs.com/" },
  { name: "AIDA International", href: "https://www.aidainternational.org/" },
];

export const testimonials = [
  {
    name: "Markus",
    course: "Wave 2 & training",
    quote:
      "Freediving Amed is the best place in town! I did my level 2 course with my great instructor Mayo and improved a lot! After that I changed my plans and stayed for another two weeks of training.",
  },
  {
    name: "Jonathan",
    course: "1 on 1 coaching",
    quote:
      "The community of people here is so welcoming for all levels. My diving instructor has truly enhanced my skills and inspired me to safely dive deeper with confidence.",
  },
  {
    name: "Helen",
    course: "Shipwreck fun dives",
    quote:
      "I felt super safe in Juancho’s hands the whole time. He is also a fantastic videographer and captured some great shots of us all. Would absolutely recommend!",
  },
];

export const posts = [
  {
    title: "The Best Pranayama & Breathwork Exercises for Yoga and Freediving",
    href: `${site.url}/post/the-best-pranayama-breathwork-exercises-for-yoga-and-freediving`,
    image: "/images/blog/pranayama.jpg",
    meta: "Breathwork · 3 min read",
  },
  {
    title: "Yoga in Amed, Bali: Why This Serene Town Will Be the Next Yoga Destination",
    href: `${site.url}/post/amedyogadestination`,
    image: "/images/blog/yoga-amed.jpg",
    meta: "Yoga · 2 min read",
  },
  {
    title: "Freediving and Balinese Culture: A Profound Connection",
    href: `${site.url}/post/freediving-and-balinese-culture-a-profound-connection`,
    image: "/images/blog/balinese-culture.jpg",
    meta: "Culture · 2 min read",
  },
];
