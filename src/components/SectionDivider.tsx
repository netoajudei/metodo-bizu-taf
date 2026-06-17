export default function SectionDivider() {
  return (
    <div className="flex items-center gap-2 py-1 max-w-5xl mx-auto px-6">
      <div className="h-px flex-1 bg-line" />
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="w-px h-3 bg-line" />
      ))}
      <div className="h-px flex-1 bg-line" />
    </div>
  );
}
