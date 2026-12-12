/**
 * Photo manifest: every photograph on the site, with its alt text.
 *
 * Files live in /public/gallery and are produced from the school's camera
 * originals by `npm run optimise:photos` (see scripts/optimise-photos.mjs).
 * Wherever no photo is listed, components/ui/Photo.tsx draws an illustrated
 * scene instead, so a gap never shows as a broken image.
 */

export type PhotoRef = {
  src: string;
  /** Describes what is happening, for screen readers and image search. */
  alt: string;
  /** CSS object-position, when a centre crop would cut off the subject. */
  position?: string;
};

export type Shot = PhotoRef & {
  caption: string;
  category: "Play" | "Learning" | "Art" | "Outdoor" | "Celebrations" | "Little Moments";
  /** Relative tile weight in the rail. */
  span: "sm" | "md" | "lg";
};

export const gallery: Shot[] = [
  { src: "/gallery/big-smile.webp", alt: "A child in the Tiny Troves uniform grinning, chin resting on both hands", caption: "That grin, most mornings", category: "Little Moments", span: "lg" },
  { src: "/gallery/counting-with-teacher.webp", alt: "A teacher sitting on the classroom floor with a girl, working through a hands-on number activity", caption: "One-to-one, at her level", category: "Learning", span: "md", position: "28% 50%" },
  { src: "/gallery/sports-day-yoga-pyramid.webp", alt: "Children in sports uniforms holding a yoga pyramid on mats at the school sports carnival", caption: "Sports day: a pyramid, held", category: "Celebrations", span: "lg" },
  { src: "/gallery/shape-puzzle-friends.webp", alt: "Two boys sitting on the floor with a wooden shape puzzle between them", caption: "Whose turn is it?", category: "Play", span: "sm" },
  { src: "/gallery/sports-day-mic.webp", alt: "A teacher holding a microphone for a girl speaking at the sports carnival", caption: "First time on the mic", category: "Celebrations", span: "sm" },
  { src: "/gallery/peace-sign.webp", alt: "A boy in the school uniform sitting cross-legged and holding up a peace sign", caption: "Peace, and a very steady gaze", category: "Little Moments", span: "md" },
  { src: "/gallery/circle-of-friends.webp", alt: "Children lying on the floor in a circle, holding hands, seen from above", caption: "Everyone in the circle", category: "Play", span: "md" },
  { src: "/gallery/sports-day-yoga-circle.webp", alt: "Children lying on coloured mats in a star-shaped yoga formation, seen from above", caption: "A star, made of children", category: "Celebrations", span: "lg" },
  { src: "/gallery/annual-day-dance-denim.webp", alt: "Children in matching denim outfits dancing on the school stage", caption: "On stage, in matching denim", category: "Celebrations", span: "lg" },
];

export const categories = ["Little Moments", "Learning", "Play", "Celebrations"] as const;

/** One photo per Little Moment, in the same order as `littleMoments` in lib/content.ts. */
export const momentPhotos: (PhotoRef | null)[] = [
  null, // First painting
  { src: "/gallery/friends-on-the-lawn.webp", alt: "Two toddlers playing together on the school lawn" },
  null, // First story
  { src: "/gallery/annual-day-dance.webp", alt: "Children in colourful outfits dancing together on the school stage" },
  { src: "/gallery/building-blocks.webp", alt: "A boy sitting on the classroom floor, absorbed in fitting coloured blocks together" },
  { src: "/gallery/high-five.webp", alt: "A boy high-fiving his teacher after building a rainbow block tower" },
];

/** Keyed by facility id from `facilities` in lib/content.ts. */
export const facilityPhotos: Partial<Record<string, PhotoRef>> = {
  learning: { src: "/gallery/group-activity-with-teacher.webp", alt: "A teacher sitting with a small group of children on a hands-on activity in the classroom" },
  creative: { src: "/gallery/stencil-shapes.webp", alt: "A little girl in a Tiny Troves T-shirt holding up two cut-out shape stencils", position: "40% 40%" },
  outdoor: { src: "/gallery/running-on-the-lawn.webp", alt: "A smiling boy running barefoot across the school lawn" },
};
