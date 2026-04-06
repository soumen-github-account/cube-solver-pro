// src/solver/cubeModel.js

export function createSolvedCube() {
  const positions = [-1, 0, 1];
  const cube = [];

  for (let x of positions) {
    for (let y of positions) {
      for (let z of positions) {
        cube.push({
          pos: [x, y, z],
          colors: {
            U: y === 1 ? "white" : null,
            D: y === -1 ? "yellow" : null,
            F: z === 1 ? "green" : null,
            B: z === -1 ? "blue" : null,
            L: x === -1 ? "orange" : null,
            R: x === 1 ? "red" : null,
          }
        });
      }
    }
  }

  return cube;
}