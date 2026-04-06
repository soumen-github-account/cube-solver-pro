// src/App.jsx

import { useState } from "react";
import Cube3D from "./components/Cube3D";
import FaceGrid from "./components/FaceGrid";
import ColorPicker from "./components/ColorPicker";
import { createSolvedCube } from "./solver/cubeModel";
import { applyFace } from "./solver/applyFace";
import { solveCube } from "./solver/cspSolver";

export default function App() {
  const [cube, setCube] = useState(createSolvedCube());

  const [currentFace, setCurrentFace] = useState("U");
  const [selectedColor, setSelectedColor] = useState("yellow");

  // UI grid state
  const [faces, setFaces] = useState({
    U: Array(9).fill("gray"),
    D: Array(9).fill("gray"),
    F: Array(9).fill("gray"),
    B: Array(9).fill("gray"),
    L: Array(9).fill("gray"),
    R: Array(9).fill("gray"),
  });

  const [steps, setSteps] = useState([]);

  const handleCellClick = (index) => {
    const updated = { ...faces };
    updated[currentFace][index] = selectedColor;

    setFaces(updated);

    // 🔥 sync to 3D cube
    const newCube = applyFace(cube, currentFace, updated[currentFace]);
    setCube(newCube);
  };

  const isFilled = Object.values(faces).every(face =>
    face.every(c => c !== "gray")
  );

  const handleSolve = () => {
    const result = solveCube(cube);
    setSteps(result);
  };

  return (
    <div className="bg-black min-h-screen text-white text-center p-4">

      {/* 3D Cube */}
      <div className="h-72">
        <Cube3D cube={cube} />
      </div>

      {/* FACE TITLE */}
      <h1 className="text-2xl mt-4">{currentFace} FACE</h1>

      {/* GRID */}
      <FaceGrid
        face={faces[currentFace]}
        onCellClick={handleCellClick}
      />

      {/* FACE SWITCH */}
      <div className="flex justify-center gap-4 mt-4">
        {["F", "B", "U", "D", "L", "R"].map(f => (
          <button
            key={f}
            onClick={() => setCurrentFace(f)}
            className="px-3 py-1 bg-gray-700 rounded"
          >
            {f}
          </button>
        ))}
      </div>

      {/* COLOR PICKER */}
      <ColorPicker setColor={setSelectedColor} />

      {/* SOLVE BUTTON */}
      {isFilled && (
        <button
          onClick={handleSolve}
          className="mt-6 bg-gray-300 text-black px-6 py-3 rounded-xl"
        >
          SOLVE CUBE
        </button>
      )}

      {/* STEPS */}
      <div className="mt-6">
        <h2 className="text-xl mb-2">Solution Steps</h2>
        {steps.map((s, i) => (
          <span key={i} className="mx-1">{s}</span>
        ))}
      </div>

    </div>
  );
}