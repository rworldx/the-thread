/**
 * STRUCTURED DATA for search engines, as the Next docs recommend: a
 * `<script type="application/ld+json">` in the page. It is a data block, not
 * a script, so the CSP never runs it. `<` is escaped so a title can never
 * close the tag early.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
