export type Photo = { src: string; alt: string; width: number; height: number };

const g = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

// Photos already shown elsewhere on the page are left out of the strip.
export const gallery: Photo[] = [
  g("/images/gallery/04-buoy-agung.jpg", "A freediving buoy with Mount Agung above the water", 1350, 2400),
  g("/images/gallery/08-yoga-puppy.jpg", "A yoga back bend with a puppy", 2400, 1600),
  g("/images/gallery/06-buoys-aerial.jpg", "Freedivers with buoys pictured from above", 881, 661),
  g("/images/gallery/14-center-doors.jpg", "Our freediving centre with buoys and carved doors", 1200, 1600),
  g("/images/gallery/24-vortex.jpg", "A freediver surrendering into the vortex", 1028, 1280),
  g("/images/gallery/09-balinese-sculpture.jpg", "Balinese sculpture in our school", 2400, 1600),
  g("/images/gallery/18-beach-buoy.jpg", "Freedivers by the beach with a buoy", 1830, 1220),
  g("/images/gallery/05-yoga-shala-beach.jpg", "Wooden yoga shala right by the beach", 1536, 2048),
  g("/images/gallery/23-class-underwater.jpg", "A freediving class pictured from underwater", 733, 661),
  g("/images/gallery/10-facilities.jpg", "Freediving Amed facilities", 1536, 2048),
  g("/images/gallery/22-pier-sunset.jpg", "Freedivers walking on the pier at sunset", 991, 661),
  g("/images/gallery/16-seahorse-sculptures.jpg", "Wooden seahorse sculptures", 1200, 1600),
  g("/images/gallery/25-boat.jpg", "Freedivers preparing for a boat excursion", 2400, 1800),
  g("/images/gallery/12-facilities.jpg", "Freediving Amed building among the palms", 1200, 1600),
  g("/images/gallery/19-school.jpg", "School of fish sculpture", 2400, 1600),
];

export const facilities = [
  {
    title: "Beachfront & new structure",
    line: "Walk in from the beach — moorings within swimming distance.",
    src: "/images/facilities/beachfront.jpg",
  },
  {
    title: "Infinity view rooftop",
    line: "Workshops, weekly community events, stretching and yoga.",
    src: "/images/facilities/rooftop.jpg",
  },
  {
    title: "Yoga shala",
    line: "Pre-dive stretching and pranayama facing the sea.",
    src: "/images/gallery/01-yoga-class.jpg",
  },
  {
    title: "Delicious restaurant",
    line: "Local “granma” meals that feel like home.",
    src: "/images/facilities/restaurant.jpg",
  },
];
