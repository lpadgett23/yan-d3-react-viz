import { scaleBand, scaleLinear, max } from "d3";

export default function Barplot({ data }) {
  const width = 500;
  const height = 400;

  const margin = {
    top: 20,
    right: 45,
    bottom: 20,
    left: 110,
  };

  const xScale = scaleLinear()
    .domain([0, max(data, (d) => d.students) || 1])
    .range([margin.left, width - margin.right]);

  const yScale = scaleBand()
    .domain(data.map((d) => d.country))
    .range([margin.top, height - margin.bottom])
    .padding(0.2);

  return (
    <svg width={width} height={height}>
      {data.map((d) => (
        <g key={d.country}>
          <rect
            x={xScale(0)}
            y={yScale(d.country)}
            width={xScale(d.students) - xScale(0)}
            height={yScale.bandwidth()}
            fill="red"
          />

          <text
            x={margin.left - 10}
            y={yScale(d.country) + yScale.bandwidth() / 2}
            textAnchor="end"
            dominantBaseline="middle"
            fontSize={12}
          >
            {d.country}
          </text>

          <text
            x={xScale(d.students) + 6}
            y={yScale(d.country) + yScale.bandwidth() / 2}
            dominantBaseline="middle"
            fontSize={12}
          >
            {d.students}
          </text>
        </g>
      ))}
    </svg>
  );
}