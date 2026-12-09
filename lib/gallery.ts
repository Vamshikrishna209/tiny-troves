/**
 * Gallery manifest.
 *
 * `src` points at /public/gallery. Any entry whose file is missing renders as a
 * designed illustrated tile instead of a broken image, so the section always
 * looks deliberate — see components/ui/Photo.tsx.
 *
 * These are the school's own photographs (originals from the live site,
 * converted to WebP). Replace a file in /public/gallery to swap a photo.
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
  { src: "/gallery/photo-01.webp", alt: "A toddler building the pink tower in a Montessori-style classroom", caption: "One block at a time", category: "Learning", span: "lg" },
  { src: "/gallery/photo-02.webp", alt: "A smiling boy stacking colourful wooden blocks", caption: "The tower is going up", category: "Play", span: "md" },
  { src: "/gallery/photo-03.webp", alt: "A little girl looking up from a floor full of shapes and puzzle pieces", caption: "Caught mid-discovery", category: "Play", span: "sm" },
  { src: "/gallery/photo-04.webp", alt: "A boy proudly holding up a folded paper star while a friend looks on", caption: "Folded, and very proud of it", category: "Art", span: "md" },
  { src: "/gallery/photo-05.webp", alt: "A girl pressing a sponge into orange paint on paper", caption: "Painting, with full concentration", category: "Art", span: "sm" },
  { src: "/gallery/photo-06.webp", alt: "Children sorting shapes and pegs on a low wooden board", caption: "Sorting, matching, working it out", category: "Learning", span: "lg" },
  { src: "/gallery/photo-07.webp", alt: "Two children playing together with colourful craft pieces", caption: "A friendship, decided in an afternoon", category: "Little Moments", span: "md" },
  { src: "/gallery/photo-08.webp", alt: "A boy concentrating on a small toy on the classroom floor", caption: "Quietly figuring it out", category: "Little Moments", span: "sm" },
  { src: "/gallery/photo-09.webp", alt: "A smiling boy holding up his black-and-white print", caption: "Look what I made!", category: "Art", span: "md" },
  { src: "/gallery/photo-10.webp", alt: "A girl making leaf prints on paper", caption: "Leaf prints, one by one", category: "Art", span: "lg" },
  { src: "/gallery/photo-11.webp", alt: "A group of children painting together on a yellow sheet", caption: "Painting, all together", category: "Little Moments", span: "lg" },
  { src: "/gallery/photo-12.webp", alt: "A toddler dipping a brush into a bowl of orange paint", caption: "Orange, mostly everywhere", category: "Art", span: "sm" },
  { src: "/gallery/photo-13.webp", alt: "A girl painting a flower on yellow paper while friends sit close", caption: "Spring, on paper", category: "Art", span: "md" },
  { src: "/gallery/photo-14.webp", alt: "A boy grinning as he shows off his print", caption: "Proud, and a little cheeky", category: "Little Moments", span: "sm" },
  { src: "/gallery/photo-15.webp", alt: "Two girls holding up their prints side by side", caption: "Show and tell", category: "Little Moments", span: "md" },
];

export const categories = ["Play", "Learning", "Art", "Little Moments"] as const;
