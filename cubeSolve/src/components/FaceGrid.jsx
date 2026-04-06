// src/components/FaceGrid.jsx

export default function FaceGrid({ face, onCellClick }) {
  return (
    <div className="bg-slate-800 p-4 rounded-xl inline-block">
      <div className="grid grid-cols-3 gap-3">
        {face.map((color, i) => (
          <div
            key={i}
            onClick={() => onCellClick(i)}
            className="w-16 h-16 cursor-pointer border border-gray-600"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}