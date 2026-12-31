/** Clip paths with the zigzag edge left by pinking shears. */

const TOOTH = 11; // depth in px

/** Cloth falling from the top; progress 0 hides it, 1 covers the whole box. */
export function pinkedDrop(progress: number, teeth: number): string {
  const points = ["0% 0%", "100% 0%"];
  for (let i = teeth * 2; i >= 0; i--) {
    const x = ((i / (teeth * 2)) * 100).toFixed(2);
    const offset = (progress * TOOTH - (i % 2 ? 0 : TOOTH)).toFixed(2);
    points.push(`${x}% calc(${(progress * 100).toFixed(3)}% + ${offset}px)`);
  }
  return `polygon(${points.join(",")})`;
}

/** The same edge travelling upwards, used when going backwards. */
export function pinkedRise(progress: number, teeth: number): string {
  const points = ["0% 100%", "100% 100%"];
  for (let i = teeth * 2; i >= 0; i--) {
    const x = ((i / (teeth * 2)) * 100).toFixed(2);
    const offset = ((i % 2 ? 0 : TOOTH) - progress * TOOTH).toFixed(2);
    points.push(`${x}% calc(${((1 - progress) * 100).toFixed(3)}% + ${offset}px)`);
  }
  return `polygon(${points.join(",")})`;
}

/** A swatch cut on all four sides. */
export function pinkedSwatch(across: number, down: number, depth = 6): string {
  const points: string[] = [];
  const near = (i: number) => (i % 2 ? `${depth}px` : "0px");
  const far = (i: number) => (i % 2 ? `calc(100% - ${depth}px)` : "100%");
  for (let i = 0; i < across * 2; i++) points.push(`${(i / (across * 2)) * 100}% ${near(i)}`);
  for (let i = 0; i < down * 2; i++) points.push(`${far(i)} ${(i / (down * 2)) * 100}%`);
  for (let i = across * 2; i > 0; i--) points.push(`${(i / (across * 2)) * 100}% ${far(i)}`);
  for (let i = down * 2; i > 0; i--) points.push(`${near(i)} ${(i / (down * 2)) * 100}%`);
  return `polygon(${points.join(",")})`;
}
