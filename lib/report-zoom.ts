/**
 * Bosh sahifadagi "hisobotga yaqinlashish" lahzasining vaqt chizig'i (spec 8-bo'lim).
 * Scroll progressi p (0..1) dan har bir qism uchun qiymat beradi. Toza funksiya: DOM bilan ishlamaydi.
 *
 *   0    – 0.35  karta kattalashadi, hero matni yo'qoladi
 *   0.35 – 0.55  baho 0 dan haqiqiy qiymatgacha sanaladi
 *   0.55 – 0.80  3 ta bepul xato birin-ketin chiqadi
 *   0.80 – 1     qulflangan qism ko'rinadi
 */
export type ZoomFrame = {
  /** Kattalashish bosqichi, 0..1 (easing bilan). */
  grow: number;
  heroOpacity: number;
  /** Hero matnining vertikal siljishi, px (manfiy = yuqoriga). */
  heroY: number;
  cardScale: number;
  scoreOpacity: number;
  /** Ko'rsatiladigan baho: 0 dan score gacha, bitta kasr bilan. */
  scoreValue: number;
  points: [number, number, number];
  lockedOpacity: number;
  /** Karta ekranga sig'masa, ichidagi kontent qancha yuqoriga surilgan (0..1). */
  contentShift: number;
};

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ramp = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const round1 = (x: number) => Math.round(x * 10) / 10;

export function zoomFrame(p: number, o: { minScale: number; score: number }): ZoomFrame {
  const t = clamp01(p);
  const grow = easeOut(ramp(t, 0, 0.35));
  const point = (i: number) => ramp(t, 0.55 + 0.08 * i, 0.64 + 0.08 * i);

  return {
    grow,
    heroOpacity: 1 - ramp(t, 0, 0.25),
    heroY: -64 * grow,
    cardScale: o.minScale + (1 - o.minScale) * grow,
    scoreOpacity: ramp(t, 0.35, 0.45),
    scoreValue: round1(o.score * easeOut(ramp(t, 0.35, 0.55))),
    points: [point(0), point(1), point(2)],
    lockedOpacity: ramp(t, 0.8, 0.92),
    contentShift: ramp(t, 0.45, 1),
  };
}
