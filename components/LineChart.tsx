import React from 'react';

interface ChartData {
  chapter: number;
  score: number;
  label: string;
}

interface LineChartProps {
  data: ChartData[];
}

export const LineChart: React.FC<LineChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-center text-slate-400">Dados insuficientes para gerar o gráfico.</div>;
  }

  const width = 500;
  const height = 250;
  const margin = { top: 20, right: 20, bottom: 50, left: 30 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  const xMin = 1;
  const xMax = data.length;
  const yMin = -10;
  const yMax = 10;
  
  const xScale = (chapter: number) => ((chapter - xMin) / (xMax - xMin)) * chartWidth;
  const yScale = (score: number) => chartHeight - ((score - yMin) / (yMax - yMin)) * chartHeight;

  const path = data.map(d => `${xScale(d.chapter)},${yScale(d.score)}`).join(' L ');
  const areaPath = `M ${xScale(data[0].chapter)},${yScale(data[0].score)} L ${path} L ${xScale(data[data.length - 1].chapter)},${yScale(0)} L ${xScale(data[0].chapter)},${yScale(0)} Z`;


  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
      <defs>
        <linearGradient id="lineGradient" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--highlight-color)" />
          <stop offset="100%" stopColor="var(--primary-color)" />
        </linearGradient>
        <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
           <stop offset="0%" stopColor="var(--highlight-color)" stopOpacity="0.3" />
           <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={`translate(${margin.left},${margin.top})`}>
        {/* Y-axis */}
        <line x1="0" y1="0" x2="0" y2={chartHeight} stroke="#475569" strokeWidth="1" />
        <text x="-10" y={yScale(10) + 3} fill="#94a3b8" fontSize="10" textAnchor="end">Triunfo</text>
        <text x="-10" y={yScale(-10) + 3} fill="#94a3b8" fontSize="10" textAnchor="end">Tragédia</text>
        <line x1="0" y1={yScale(0)} x2={chartWidth} y2={yScale(0)} stroke="#475569" strokeWidth="1" strokeDasharray="2,2" />

        {/* X-axis */}
        <line x1="0" y1={chartHeight} x2={chartWidth} y2={chartHeight} stroke="#475569" strokeWidth="1" />
        {data.map(d => (
          <g key={d.chapter}>
            <text x={xScale(d.chapter)} y={chartHeight + 15} fill="#94a3b8" fontSize="10" textAnchor="middle">C{d.chapter}</text>
          </g>
        ))}
        
        {/* Data */}
        <path d={`M ${path}`} fill="none" stroke="url(#lineGradient)" strokeWidth="2" />
        <path d={areaPath} fill="url(#areaGradient)" />

        {data.map(d => (
          <g key={d.chapter} className="group">
            <circle cx={xScale(d.chapter)} cy={yScale(d.score)} r="4" fill="var(--primary-color)" stroke="#0B1220" strokeWidth="2" />
            <text x={xScale(d.chapter)} y={yScale(d.score) - 10} fill="#f1f5f9" fontSize="10" textAnchor="middle" className="opacity-0 group-hover:opacity-100 transition-opacity">
              {d.label} ({d.score})
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
};
