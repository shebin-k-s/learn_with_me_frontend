const TrafficLight = ({ x, y }: { x: number; y: number }) => (
  <g transform={`translate(${x}, ${y})`}>
    {/* Pole */}
    <rect x="-3" y="0" width="6" height="120" fill="hsl(0 0% 25%)" rx="3" />
    <circle cx="0" cy="125" r="8" fill="hsl(0 0% 35%)" />

    {/* Light housing */}
    <rect x="-18" y="-75" width="36" height="80" rx="8" fill="hsl(0 0% 15%)" stroke="hsl(0 0% 25%)" strokeWidth="2" />

    {/* Red */}
    <circle cx="0" cy="-55" r="10" fill="#ef4444" opacity="0.3" />
    {/* Yellow */}
    <circle cx="0" cy="-30" r="10" fill="#eab308" opacity="0.3" />
    {/* Green - active */}
    <circle cx="0" cy="-5" r="10" fill="#22c55e" />
    <circle cx="0" cy="-5" r="14" fill="#22c55e" opacity="0.2">
      <animate attributeName="opacity" values="0.2;0.4;0.2" dur="2s" repeatCount="indefinite" />
    </circle>
  </g>
);

export default TrafficLight;
