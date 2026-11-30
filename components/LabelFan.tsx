export default function LabelFan() {
  const angles = [-42, -28, -14, 0, 14, 28, 42];

  return (
    <div className="label-fan" aria-hidden>
      {angles.map((deg) => (
        <div
          key={deg}
          className="label-tag"
          style={{ transform: `rotate(${deg}deg)` }}
        />
      ))}
    </div>
  );
}
