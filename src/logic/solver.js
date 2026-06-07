/**
 * solver.js — Linear Programming solver (Branch & Bound integer scan)
 *
 * Maximize:  Lucro = 20x + 25y
 * Subject to:
 *   0.5x + 0.5y  ≤ M   (massa)
 *   0.3x + 0.2y  ≤ Q   (queijo)
 *   0.2x + 0.2y  ≤ Mo  (molho)
 *          0.15y ≤ C   (calabresa)
 *   x ≥ 0, y ≥ 0, x ∈ ℤ, y ∈ ℤ
 */

export function solve({ massa, queijo, molho, calabresa }) {
  const M  = Number(massa);
  const Q  = Number(queijo);
  const Mo = Number(molho);
  const C  = Number(calabresa);

  let bestLucro = 0;
  let bestX = 0;
  let bestY = 0;

  // Upper bound for x from massa constraint: 0.5x ≤ M → x ≤ 2M
  const maxX = Math.floor(M / 0.5);

  for (let x = 0; x <= maxX; x++) {
    // For each x, compute max y satisfying all constraints
    let maxY = Infinity;
    maxY = Math.min(maxY, Math.floor((M  - 0.5 * x) / 0.5));  // massa
    maxY = Math.min(maxY, Math.floor((Q  - 0.3 * x) / 0.2));  // queijo
    maxY = Math.min(maxY, Math.floor((Mo - 0.2 * x) / 0.2));  // molho
    maxY = Math.min(maxY, Math.floor(C / 0.15));               // calabresa

    if (maxY < 0) continue;

    // Best y for this x is either maxY or lower; try a few candidates
    // (since objective increases with y, just take maxY)
    for (let y = maxY; y >= 0; y--) {
      // Verify all constraints (float safety)
      if (
        0.5  * x + 0.5  * y > M  + 1e-9 ||
        0.3  * x + 0.2  * y > Q  + 1e-9 ||
        0.2  * x + 0.2  * y > Mo + 1e-9 ||
               0.15 * y     > C  + 1e-9
      ) continue;

      const lucro = 20 * x + 25 * y;
      if (lucro > bestLucro) {
        bestLucro = lucro;
        bestX = x;
        bestY = y;
      }
      break; // y is maximized; no need to go lower for this x
    }
  }

  return {
    mussarela: bestX,
    calabresa: bestY,
    lucro: bestLucro,
  };
}
