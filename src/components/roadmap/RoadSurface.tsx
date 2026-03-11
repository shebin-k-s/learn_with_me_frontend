import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ROAD_PATH } from "./RoadmapData";

interface RoadSurfaceProps {
  pathLength: number;
  dashOffset: any;
}

const RoadSurface = forwardRef<SVGPathElement, RoadSurfaceProps>(
  ({ pathLength, dashOffset }, ref) => (
    <g>
      {/* Road border / outline */}
      <path
        d={ROAD_PATH}
        fill="none"
        stroke="hsl(0 0% 100%)"
        strokeWidth="95"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Main road surface */}
      <path
        d={ROAD_PATH}
        fill="none"
        stroke="hsl(0 0% 12%)"
        strokeWidth="85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner edge lines */}
      <path
        d={ROAD_PATH}
        fill="none"
        stroke="hsl(0 0% 20%)"
        strokeWidth="80"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />

      {/* Center dashed line */}
      <path
        ref={ref}
        d={ROAD_PATH}
        fill="none"
        stroke="hsl(0 0% 100%)"
        strokeWidth="3"
        strokeDasharray="20 15"
        strokeLinecap="round"
      />

      {/* Progress glow */}
      {pathLength > 0 && (
        <motion.path
          d={ROAD_PATH}
          fill="none"
          stroke="hsl(var(--emerald))"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            strokeDasharray: pathLength,
            strokeDashoffset: dashOffset,
          }}
          opacity={0.6}
        />
      )}
    </g>
  )
);

RoadSurface.displayName = "RoadSurface";

export default RoadSurface;
