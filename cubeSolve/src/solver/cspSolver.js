// src/solver/cspSolver.js

import { rotateU } from "./moves";

const MOVES = [
  { name: "U", fn: rotateU },
  // add more moves here
];

function isSolved(cube) {
  const faces = {};

  cube.forEach(c => {
    for (let f in c.colors) {
      if (!c.colors[f]) continue;

      if (!faces[f]) faces[f] = [];
      faces[f].push(c.colors[f]);
    }
  });

  return Object.values(faces).every(face =>
    face.every(c => c === face[0])
  );
}

function heuristic(cube) {
  let mismatch = 0;

  cube.forEach(c => {
    for (let f in c.colors) {
      if (c.colors[f] === null) continue;
      if (c.colors[f] !== getSolvedColor(f)) mismatch++;
    }
  });

  return mismatch;
}

function getSolvedColor(face) {
  return {
    U: "white",
    D: "yellow",
    F: "green",
    B: "blue",
    L: "orange",
    R: "red"
  }[face];
}

export function solveCube(initialCube) {
  let best = null;

  function backtrack(cube, depth, path, visited) {
    if (depth > 6) return; // keep small (increase later)

    if (isSolved(cube)) {
      best = path;
      return;
    }

    const key = JSON.stringify(cube);
    if (visited.has(key)) return;
    visited.add(key);

    for (let move of MOVES) {
      const newCube = move.fn(cube);

      backtrack(
        newCube,
        depth + 1,
        [...path, move.name],
        visited
      );

      if (best) return;
    }
  }

  backtrack(initialCube, 0, [], new Set());

  return best || [];
}