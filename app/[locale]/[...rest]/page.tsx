import { notFound } from "next/navigation";

/**
 * Any URL under a locale that matches no route lands here and throws, so the
 * locale's own `not-found.tsx` renders instead of Next's stock page.
 */
export default function CatchAll() {
  notFound();
}
