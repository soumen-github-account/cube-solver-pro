// src/components/Cube3D.jsx

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

function Cubie({ pos, colors }) {
  return (
    <mesh position={pos}>
      <boxGeometry args={[0.9, 0.9, 0.9]} />
      <meshStandardMaterial attach="material-0" color={colors.R || "black"} />
      <meshStandardMaterial attach="material-1" color={colors.L || "black"} />
      <meshStandardMaterial attach="material-2" color={colors.U || "black"} />
      <meshStandardMaterial attach="material-3" color={colors.D || "black"} />
      <meshStandardMaterial attach="material-4" color={colors.F || "black"} />
      <meshStandardMaterial attach="material-5" color={colors.B || "black"} />
    </mesh>
  );
}

export default function Cube3D({ cube }) {
  return (
    <Canvas camera={{ position: [4, 4, 4] }}>
      <ambientLight />
      <OrbitControls />

      {cube.map((c, i) => (
        <Cubie key={i} pos={c.pos} colors={c.colors} />
      ))}
    </Canvas>
  );
}