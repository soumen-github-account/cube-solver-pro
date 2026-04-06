// src/components/SolverPanel.jsx
export default function SolverPanel({ steps }) {
  return (
    <div className="mt-6 text-white">
      <h2 className="text-xl mb-2">Solution Steps</h2>
      <div className="flex gap-2 flex-wrap">
        {steps.map((s, i) => (
          <span key={i} className="bg-gray-700 px-2 py-1">
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}