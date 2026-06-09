export default function BackgroundLines() {
  const lines = [12, 22, 32, 42, 52, 62, 72, 82]

  return (
    <div className="bg-lines" aria-hidden="true">
      {lines.map((top) => (
        <div
          key={top}
          className="bg-line"
          style={{ top: `${top}%` }}
        />
      ))}
    </div>
  )
}
