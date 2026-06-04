// ============================================================
// SIRA — RiskByStrategy
// Donut chart de riesgos por estrategia (Recharts)
// ============================================================

import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import PropTypes from 'prop-types';

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }) => {
  if (percent < 0.08) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={13} fontWeight={600}>
      {Math.round(percent * 100)}%
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p style={{ color: payload[0].payload.fill }} className="font-semibold mb-0.5">{payload[0].name}</p>
      <p className="text-dark-300">{payload[0].value} riesgo{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

const CustomLegend = ({ payload }) => (
  <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
    {payload?.map((entry) => (
      <li key={entry.value} className="flex items-center gap-1.5">
        <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: entry.color }} />
        <span className="text-xs text-dark-400">{entry.value}</span>
      </li>
    ))}
  </ul>
);

/**
 * Donut chart por estrategia de respuesta.
 * @param {Array} data - [{name, value, fill}]
 */
export function RiskByStrategy({ data }) {
  if (data.length === 0) {
    return (
      <div className="sira-card p-5 flex items-center justify-center h-full min-h-[280px]">
        <p className="text-dark-500 text-sm">Sin datos de estrategia</p>
      </div>
    );
  }

  return (
    <div className="sira-card p-5 animate-fade-in">
      <h3 className="text-sm font-semibold text-slate-100 mb-4">
        Distribución por Estrategia
      </h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

RiskByStrategy.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string,
    value: PropTypes.number,
    fill: PropTypes.string,
  })).isRequired,
};

export default RiskByStrategy;
