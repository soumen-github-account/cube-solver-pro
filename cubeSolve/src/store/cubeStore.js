// src/store/cubeStore.js
import { useState } from "react";

export const useCubeStore = () => {
  const [faces, setFaces] = useState({
    U: Array(9).fill("gray"),
    D: Array(9).fill("gray"),
    F: Array(9).fill("gray"),
    B: Array(9).fill("gray"),
    L: Array(9).fill("gray"),
    R: Array(9).fill("gray"),
  });

  const [currentFace, setCurrentFace] = useState("F");

  const updateCell = (index, color) => {
    setFaces(prev => ({
      ...prev,
      [currentFace]: prev[currentFace].map((c, i) =>
        i === index ? color : c
      )
    }));
  };

  const isFilled = Object.values(faces).every(face =>
    face.every(c => c !== "gray")
  );

  return {
    faces,
    currentFace,
    setCurrentFace,
    updateCell,
    isFilled
  };
};