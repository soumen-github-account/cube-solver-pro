// src/solver/applyFace.js

export function applyFace(cube, face, grid) {
  const coordsMap = {
    U: (i) => [-1 + (i % 3), 1, -1 + Math.floor(i / 3)],
  };

  return cube.map(c => {
    const fn = coordsMap[face];
    if (!fn) return c;

    for (let i = 0; i < 9; i++) {
      const [x, y, z] = fn(i);

      if (
        c.pos[0] === x &&
        c.pos[1] === y &&
        c.pos[2] === z
      ) {
        return {
          ...c,
          colors: {
            ...c.colors,
            [face]: grid[i]
          }
        };
      }
    }

    return c;
  });
}