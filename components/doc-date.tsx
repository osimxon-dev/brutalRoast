/** ISO sanani "7 December 2026" ko'rinishida, UTC'da, <time> ichida chiqaradi. */
export function DocDate({ iso, prefix }: { iso: string; prefix?: string }) {
  const label = new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <>
      {prefix}
      <time dateTime={iso}>{label}</time>
    </>
  );
}
