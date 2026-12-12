import { GenericSkeleton } from "@/app/components/skeletons";

/**
 * THE INSTANT FRAME, for any page without a skeleton of its own.
 *
 * Every page here is pre-built, but a click still waits for that page's data
 * (the character index is 400 KB). With nothing to show, the old page sat
 * frozen under the pointer. A loading.tsx is prefetched with the layout, so a
 * click swaps to its skeleton at once and the content fills it on arrival.
 *
 * NO SERVER TRANSLATION in any loading.tsx: `getTranslations` reads request
 * headers, which turned every path page from pre-built into rendered on
 * demand. The status line translates on the client (LoadingStatus).
 */
export default function Loading() {
  return <GenericSkeleton />;
}
