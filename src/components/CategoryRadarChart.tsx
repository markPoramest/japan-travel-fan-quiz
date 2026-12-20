import type { CategoryScore } from '../types/quiz';

interface CategoryRadarChartProps {
  scores: CategoryScore[];
}

export function CategoryRadarChart({ scores }: CategoryRadarChartProps) {
  const width = 276;
  const height = 186;
  const centerX = width / 2;
  const centerY = height / 2 + 6;
  const radius = 53;
  const levels = [0.25, 0.5, 0.75, 1];
  const count = scores.length;

  const getPoint = (index: number, valueRatio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: centerX + radius * valueRatio * Math.cos(angle),
      y: centerY + radius * valueRatio * Math.sin(angle),
    };
  };

  const getPolygonPoints = (ratio: number) =>
    scores
      .map((_, i) => {
        const pt = getPoint(i, ratio);
        return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
      })
      .join(' ');

  const dataPoints = scores.map((item, i) => {
    const ratio = Math.max(0.1, item.percentage / 100);
    return getPoint(i, ratio);
  });

  const dataPolygon = dataPoints.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');

  const svgFontFamily = '"Noto Sans Thai", system-ui, -apple-system, sans-serif';

  return (
    <div className="flex items-center justify-center w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        style={{ width: '100%', maxWidth: '240px', height: 'auto', overflow: 'visible' }}
        role="img"
        aria-label="กราฟเรดาร์แสดงคะแนนความรู้ทั้ง 5 หมวด"
      >
        {/* Concentric Web Rings */}
        {levels.map((level) => (
          <polygon
            key={level}
            points={getPolygonPoints(level)}
            fill={level === 1 ? 'rgba(255, 253, 249, 0.92)' : 'none'}
            stroke="rgba(30, 58, 95, 0.16)"
            strokeWidth={level === 1 ? 1.2 : 0.85}
          />
        ))}

        {/* Radial Axis Spokes */}
        {scores.map((item, i) => {
          const outer = getPoint(i, 1);
          return (
            <line
              key={item.category}
              x1={centerX}
              y1={centerY}
              x2={outer.x}
              y2={outer.y}
              stroke="rgba(30, 58, 95, 0.13)"
              strokeWidth={0.9}
            />
          );
        })}

        {/* Data Polygon */}
        <polygon
          points={dataPolygon}
          fill="rgba(217, 56, 30, 0.22)"
          stroke="#D9381E"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Gold Vertex Dots */}
        {dataPoints.map((pt, i) => (
          <circle
            key={scores[i].category}
            cx={pt.x}
            cy={pt.y}
            r={3.8}
            fill="#C5A059"
            stroke="#FFFDF9"
            strokeWidth={1.6}
          />
        ))}

        {/* Category Labels + Exact Scores (Explicit SVG attributes for crisp PNG export) */}
        {scores.map((item, i) => {
          const labelRatio = i === 0 ? 1.36 : 1.38;
          const labelPt = getPoint(i, labelRatio);
          let textAnchor: 'middle' | 'start' | 'end' = 'middle';
          if (labelPt.x < centerX - 14) textAnchor = 'end';
          else if (labelPt.x > centerX + 14) textAnchor = 'start';

          const yOffset = i === 0 ? -7 : -1;

          return (
            <g key={`label-${item.category}`}>
              <text
                x={labelPt.x}
                y={labelPt.y + yOffset}
                textAnchor={textAnchor}
                dominantBaseline="middle"
                fill="#1E3A5F"
                fontSize={10.5}
                fontWeight={700}
                fontFamily={svgFontFamily}
                style={{
                  fill: '#1E3A5F',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  fontFamily: svgFontFamily,
                }}
              >
                {item.shortLabel}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + yOffset + 14}
                textAnchor={textAnchor}
                dominantBaseline="middle"
                fill="#D9381E"
                fontSize={9.5}
                fontWeight={700}
                fontFamily={svgFontFamily}
                style={{
                  fill: '#D9381E',
                  fontSize: '9.5px',
                  fontWeight: 700,
                  fontFamily: svgFontFamily,
                }}
              >
                {item.correct}/{item.total} ({item.percentage}%)
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
