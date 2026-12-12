import { LoadingStatus } from "@/app/components/loading-status";

/**
 * LOADING SKELETONS, one per page type.
 *
 * Each is the real page's outline at the real sizes: the same head, the same
 * grid, the same thread geometry. When the content lands it fills the shapes
 * it was promised instead of pushing the page around, so the swap reads as
 * the page arriving, not as a second page replacing a placeholder.
 *
 * Pure markup (no data, no server translation), so each loading.tsx stays
 * prerendered and is prefetched with its layout: a click shows it at once.
 * Shapes are aria-hidden; LoadingStatus speaks one line to screen readers.
 */

const n = (count: number) => Array.from({ length: count }, (_, i) => i);

function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <main id="main" tabIndex={-1} className={`page-skeleton ${className ?? ""}`} aria-busy="true">
      <LoadingStatus />
      <div aria-hidden="true">{children}</div>
    </main>
  );
}

function Head({ lines = 2 }: { lines?: number }) {
  return (
    <div className="page-head">
      <span className="sk sk-title" />
      {n(lines).map((i) => (
        <span key={i} className={`sk sk-line${i === lines - 1 ? " sk-short" : ""}`} />
      ))}
    </div>
  );
}

function PosterGrid({ count = 12, captions = false }: { count?: number; captions?: boolean }) {
  return (
    <div className="sk-grid">
      {n(count).map((i) => (
        <span key={i} className="sk-card">
          <span className="sk sk-poster" />
          {captions && (
            <>
              <span className="sk sk-caption" />
              <span className="sk sk-caption sk-caption-short" />
            </>
          )}
        </span>
      ))}
    </div>
  );
}

function Stations({ count = 5 }: { count?: number }) {
  return (
    <div className="sk-thread">
      <span className="sk-rail" />
      {n(count).map((i) => (
        <span key={i} className="sk-station">
          <span className="sk-ring" />
          <span className="sk sk-thumb" />
          <span className="sk-station-text">
            <span className="sk sk-caption sk-caption-short" />
            <span className="sk sk-station-title" />
            <span className="sk sk-caption" />
          </span>
        </span>
      ))}
    </div>
  );
}

/** Any page: a head and a poster row. */
export function GenericSkeleton() {
  return (
    <Frame>
      <Head />
      <PosterGrid />
    </Frame>
  );
}

/** A path page: poster and verdict in the hero, then the line. */
export function PathSkeleton() {
  return (
    <Frame className="sk-path">
      <div className="sk-hero">
        <span className="sk sk-hero-poster" />
        <span className="sk-hero-text">
          <span className="sk sk-title" />
          <span className="sk sk-title sk-title-2" />
          <span className="sk sk-line sk-short" />
          <span className="sk sk-verdict" />
          <span className="sk sk-line" />
        </span>
      </div>
      <span className="sk sk-section" />
      <Stations count={6} />
    </Frame>
  );
}

/** Projects: head, the filter row, the chip row, captioned posters. */
export function ProjectsSkeleton() {
  return (
    <Frame>
      <Head />
      <span className="sk sk-button" />
      <div className="sk-filters">
        {n(6).map((i) => (
          <span key={i} className="sk sk-field" />
        ))}
      </div>
      <div className="sk-chips">
        {n(8).map((i) => (
          <span key={i} className="sk sk-chip" />
        ))}
      </div>
      <PosterGrid count={14} captions />
    </Frame>
  );
}

/** Characters: head, search, three chip bands, portrait grid. */
export function CharactersSkeleton() {
  return (
    <Frame>
      <Head />
      <span className="sk sk-search" />
      {n(3).map((band) => (
        <div key={band} className="sk-chips">
          {n(band === 0 ? 5 : 9).map((i) => (
            <span key={i} className="sk sk-chip" />
          ))}
        </div>
      ))}
      <PosterGrid count={12} captions />
    </Frame>
  );
}

/** One character: back link, portrait beside name and facts. */
export function CharacterSkeleton() {
  return (
    <Frame>
      <span className="sk sk-back" />
      <div className="sk-hero">
        <span className="sk sk-hero-poster" />
        <span className="sk-hero-text">
          <span className="sk sk-title" />
          <span className="sk sk-line sk-short" />
          {n(4).map((i) => (
            <span key={i} className="sk-fact">
              <span className="sk sk-caption sk-caption-short" />
              <span className="sk sk-line" />
            </span>
          ))}
        </span>
      </div>
    </Frame>
  );
}

/** A universe or saga order: head, view switch, the line. */
export function UniverseSkeleton() {
  return (
    <Frame>
      <Head />
      <span className="sk sk-seg" />
      <Stations count={6} />
    </Frame>
  );
}

/** The universes index: head and wide tiles. */
export function UniversesSkeleton() {
  return (
    <Frame>
      <Head />
      <div className="sk-tiles">
        {n(6).map((i) => (
          <span key={i} className="sk sk-tile" />
        ))}
      </div>
    </Frame>
  );
}
