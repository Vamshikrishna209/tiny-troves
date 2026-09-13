/**
 * Gallery manifest.
 *
 * `src` points at /public/gallery. Any entry whose file is missing renders as a
 * designed illustrated tile instead of a broken image, so the section always
 * looks deliberate — see components/ui/Photo.tsx.
 *
 * Run `npm run fetch:photos` to pull the school's existing photographs from the
 * live site into /public/gallery, then re-point these `src` values at them.
 * Real classroom photography should always beat the illustrated fallback.
 */

export type Shot = {
  src: string;
  alt: string;
  caption: string;
  category: "Play" | "Learning" | "Art" | "Outdoor" | "Celebrations" | "Little Moments";
  /** Relative tile weight in the rail. */
  span: "sm" | "md" | "lg";
};

export const gallery: Shot[] = [
  { src: "/gallery/play-01.jpg", alt: "Children building with wooden blocks on the classroom floor", caption: "The tower falls. They build it again.", category: "Play", span: "lg" },
  { src: "/gallery/learning-01.jpg", alt: "A teacher reading a picture book to a small group", caption: "Story time, front row", category: "Learning", span: "md" },
  { src: "/gallery/art-01.jpg", alt: "A child painting at an easel with bright colours", caption: "First painting", category: "Art", span: "sm" },
  { src: "/gallery/outdoor-01.jpg", alt: "Children running in the shaded outdoor play area", caption: "Outside, every day the weather allows", category: "Outdoor", span: "lg" },
  { src: "/gallery/little-01.jpg", alt: "Two children sitting together sharing a book", caption: "A friendship, decided in an afternoon", category: "Little Moments", span: "md" },
  { src: "/gallery/celebration-01.jpg", alt: "Children in costume at a school celebration", caption: "One line, delivered at volume", category: "Celebrations", span: "md" },
  { src: "/gallery/learning-02.jpg", alt: "A child sorting coloured counting beads at a low table", caption: "Numbers, arriving as a game", category: "Learning", span: "sm" },
  { src: "/gallery/play-02.jpg", alt: "Children playing in a sand and water tray", caption: "Water, sand, and serious research", category: "Play", span: "lg" },
  { src: "/gallery/art-02.jpg", alt: "Small hands pressing shapes into modelling clay", caption: "We hang the messy ones", category: "Art", span: "md" },
  { src: "/gallery/outdoor-02.jpg", alt: "A child climbing on outdoor play equipment", caption: "Higher than last week", category: "Outdoor", span: "sm" },
];

export const categories = [
  "Play", "Learning", "Art", "Outdoor", "Celebrations", "Little Moments",
] as const;
