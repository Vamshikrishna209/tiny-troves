"use client";

import { createContext, useContext } from "react";

/**
 * The hero picture plays back: nine things in it respond when poked, and the
 * hunt under the headline keeps count. This file is the list of them.
 *
 * `anchor` is where the toy sits in the scene's 1600×900 viewBox. The scene is
 * cropped differently on every screen, so HeroScene checks each anchor against
 * the visible area and only counts the toys a visitor can actually reach.
 * `sky` toys sit behind the legibility wash on phones and are skipped there.
 */
export type TroveId =
  | "sun" | "cloud" | "door" | "swing" | "tree"
  | "book" | "blocks" | "ball" | "friends";

export const TROVES: {
  id: TroveId;
  anchor: [number, number];
  sky?: boolean;
  /** Shown under the headline the moment this one is found. */
  note: string;
}[] = [
  { id: "sun",     anchor: [1290, 170], sky: true, note: "You woke the sun." },
  { id: "cloud",   anchor: [800, 160],  sky: true, note: "A little rain, then a rainbow." },
  { id: "door",    anchor: [955, 715],  note: "Someone's home." },
  { id: "swing",   anchor: [1358, 715], note: "Higher! Give it another push." },
  { id: "tree",    anchor: [1270, 520], note: "Leaves everywhere." },
  { id: "book",    anchor: [1175, 820],  note: "A, B, C, off they go." },
  { id: "blocks",  anchor: [625, 820], note: "Down they come, up they go." },
  { id: "ball",    anchor: [808, 850],  note: "Good throw. Try a harder one." },
  { id: "friends", anchor: [722, 800],  note: "They're happy to see you." },
];

type Troves = {
  /** Mark a toy as found. Safe to call on every poke. */
  find: (id: TroveId) => void;
  /** Toys reachable at the current screen size. */
  available: ReadonlySet<TroveId>;
};

const Ctx = createContext<Troves>({ find: () => {}, available: new Set() });

export const TroveProvider = Ctx.Provider;
export const useTroves = () => useContext(Ctx);
