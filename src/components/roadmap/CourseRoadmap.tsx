import { useRef, useEffect, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { milestones, ROAD_PATH, SVG_VIEWBOX } from "./RoadmapData";
import RoadSurface from "./RoadSurface";
import TrafficLight from "./TrafficLight";
import CarIcon from "./CarIcon";
import HourBadge from "./HourBadge";
import MilestoneIcon from "./MilestoneIcon";
import RoadLabels from "./RoadLabels";
import RoadmapHeader from "./RoadmapHeader";
import RoadmapWatermark from "./RoadmapWatermark";

interface CarPosition {
  x: number;
  y: number;
  angle: number;
}

interface MilestonePosition {
  x: number;
  y: number;
  direction: "left" | "right";
}

const ICON_COLORS = [
  "hsl(270 60% 75%)",
  "hsl(155 100% 35%)",
  "hsl(72 100% 50%)",
  "hsl(270 60% 75%)",
  "hsl(155 100% 35%)",
  "hsl(72 100% 50%)",
];

const MILESTONE_FRACTIONS = [0.08, 0.22, 0.38, 0.55, 0.72, 0.88];

const CourseRoadmap = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [carPos, setCarPos] = useState<CarPosition>({ x: 80, y: 150, angle: 0 });
  const [milestonePositions, setMilestonePositions] = useState<MilestonePosition[]>([]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const dashOffset = useTransform(scrollYProgress, [0, 1], [pathLength, 0]);

  const calculatePositions = useCallback(() => {
    if (!pathRef.current) return;
    const len = pathRef.current.getTotalLength();
    setPathLength(len);

    const positions = MILESTONE_FRACTIONS.map((frac, i) => {
      const point = pathRef.current!.getPointAtLength(frac * len);
      const row = Math.floor(i / 2);
      const direction: "left" | "right" = row % 2 === 0 ? "right" : "left";
      return { x: point.x, y: point.y, direction };
    });
    setMilestonePositions(positions);
  }, []);

  useEffect(() => {
    calculatePositions();
  }, [calculatePositions]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      if (!pathRef.current) return;
      const len = pathRef.current.getTotalLength();
      const point = pathRef.current.getPointAtLength(v * len);
      const nextPoint = pathRef.current.getPointAtLength(Math.min(v * len + 3, len));
      const angle = (Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180) / Math.PI;
      setCarPos({ x: point.x, y: point.y, angle });
    });
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <section className="relative">
      <RoadmapHeader />

      <div ref={containerRef} className="relative" style={{ minHeight: "500vh" }}>
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-background">
          <RoadmapWatermark />

          <svg viewBox={SVG_VIEWBOX} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            <defs>
              <filter id="carShadow">
                <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.4" />
              </filter>
            </defs>

            <RoadSurface ref={pathRef} pathLength={pathLength} dashOffset={dashOffset} />
            <TrafficLight x={80} y={30} />

            {milestonePositions.map((pos, i) => {
              const m = milestones[i];
              if (!m) return null;

              const badgeX = pos.direction === "right" ? pos.x - 180 : pos.x + 180;
              const badgeY = pos.y - 90;
              const iconOffset = pos.direction === "right" ? 200 : -200;

              return (
                <g key={m.hour}>
                  <HourBadge x={badgeX} y={badgeY} hour={m.hour} />
                  <MilestoneIcon x={pos.x + iconOffset} y={pos.y} icon={m.icon} color={ICON_COLORS[i]} />
                  <RoadLabels milestone={m} x={pos.x} y={pos.y} align={pos.direction === "right" ? "left" : "right"} />
                </g>
              );
            })}

            <g transform={`translate(${carPos.x}, ${carPos.y}) rotate(${carPos.angle})`} filter="url(#carShadow)">
              <CarIcon />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

export default CourseRoadmap;
