/** Puts schema.org data on a page, invisible to visitors. */
export function StructuredData({ items }: { items: readonly object[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": items,
  });
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so no text can close the script element.
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}
