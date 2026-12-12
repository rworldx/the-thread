import { CharactersSkeleton } from "@/app/components/skeletons";

/** Shown at once on navigation, until this page's data arrives. Shapes in
 *  app/components/skeletons.tsx. */
export default function Loading() {
  return <CharactersSkeleton />;
}
