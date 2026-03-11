import { Milestone } from "./RoadmapData";

interface RoadLabelsProps {
  milestone: Milestone;
  x: number;
  y: number;
  align: "left" | "right";
}

const RoadLabels = ({ milestone, x, y, align }: RoadLabelsProps) => {
  const textAnchor = align === "left" ? "start" : "end";
  const keywordX = align === "left" ? x + 160 : x - 160;

  return (
    <g>
      {/* Main title on road - white rounded pill */}
      <rect
        x={align === "left" ? x - 10 : x - 290}
        y={y - 18}
        width="300"
        height="36"
        rx="18"
        fill="hsl(0 0% 100%)"
        opacity="0.95"
      />
      <text
        x={align === "left" ? x + 140 : x - 140}
        y={y + 7}
        textAnchor="middle"
        fill="hsl(0 0% 10%)"
        fontSize="18"
        fontWeight="800"
        fontFamily="Nunito"
      >
        {milestone.title}
      </text>

      {/* Keywords stacked */}
      {milestone.keywords.map((kw, i) => (
        <text
          key={i}
          x={keywordX}
          y={y - 20 + i * 22}
          textAnchor={textAnchor}
          fill={`hsl(0 0% ${30 + i * 15}%)`}
          fontSize={18 - i * 2}
          fontWeight="900"
          fontFamily="Nunito"
          letterSpacing="2"
        >
          {kw}
        </text>
      ))}
    </g>
  );
};

export default RoadLabels;
