// src/solver/moves.js

export function rotateU(cube) {
  return cube.map(c => {
    if (c.pos[1] === 1) {
      const [x, y, z] = c.pos;

      return {
        ...c,
        pos: [z, y, -x],
        colors: {
          ...c.colors,
          F: c.colors.R,
          R: c.colors.B,
          B: c.colors.L,
          L: c.colors.F
        }
      };
    }
    return c;
  });
}