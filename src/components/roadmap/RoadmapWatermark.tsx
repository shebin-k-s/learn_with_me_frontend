const RoadmapWatermark = () => (
  <div className="absolute inset-0 overflow-hidden opacity-[0.04] pointer-events-none select-none">
    {Array.from({ length: 8 }).map((_, i) => (
      <div
        key={i}
        className="text-6xl font-black text-foreground whitespace-nowrap"
        style={{ transform: `translateY(${i * 120}px) rotate(-5deg)` }}
      >
        INLANE INLANE INLANE INLANE INLANE INLANE
      </div>
    ))}
  </div>
);

export default RoadmapWatermark;
