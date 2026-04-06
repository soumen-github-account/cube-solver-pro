// src/components/ColorPicker.jsx

const COLORS = ["red", "green", "blue", "yellow", "white", "orange"];

export default function ColorPicker({ setColor }) {
  return (
    <div className="flex justify-center gap-4 mt-4">
      {COLORS.map((c) => (
        <div
          key={c}
          onClick={() => setColor(c)}
          className="w-10 h-10 cursor-pointer rounded"
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  );
}