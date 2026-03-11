interface HourBadgeProps {
  x: number;
  y: number;
  hour: string;
}

const HourBadge = ({ x, y, hour }: HourBadgeProps) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Pole */}
    <rect x="-3" y="0" width="6" height="50" fill="hsl(var(--emerald))" rx="3" />
    <circle cx="0" cy="55" r="6" fill="hsl(0 0% 40%)" />

    {/* Circle badge */}
    <circle cx="0" cy="-30" r="40" fill="hsl(var(--emerald))" />
    <circle cx="0" cy="-30" r="36" fill="hsl(var(--emerald))" stroke="hsl(0 0% 100%)" strokeWidth="3" />

    {/* Text */}
    <text x="0" y="-42" textAnchor="middle" fill="hsl(0 0% 100%)" fontSize="14" fontWeight="800" fontFamily="Nunito">
      HOUR
    </text>
    <text x="0" y="-18" textAnchor="middle" fill="hsl(0 0% 100%)" fontSize="24" fontWeight="900" fontFamily="Nunito">
      {hour}
    </text>
  </g>
);

export default HourBadge;
