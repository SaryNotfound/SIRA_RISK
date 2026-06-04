// ============================================================
// SIRA — RiskByZone
// Gráfico de barras por zona de riesgo (Recharts)
// ============================================================

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import PropTypes from 'prop-types';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p className="font-semibold mb-1" style={{ color: item.color }}>Zona {item.name}</p>
      <p className="text-dark-300">{item.value} riesgo{item.value !== 1 ? 's' : ''}</p>
    </div>
  );
};

/**
 * Gráfico de barras por zona de riesgo.
 * @param {Array} data - [{name, level, color, value}]
 */
export function RiskByZone({ data }) {
  return (
    <div className="sira-card p-5 animate-fade-in">
      <h3 className="text-sm font-semibold text-slate-100 mb-4">
        Distribución por Zona de Riesgo
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          margin={{ top: 15, right: 20, left: -20, bottom: 5 }}
          barSize={40}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748B' }} />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.06)' }} />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} fillOpacity={0.85} />
            ))}
            <LabelList dataKey="value" position="top" style={{ fontSize: 13, fill: '#94A3B8', fontWeight: '600' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Leyenda de colores */}
      <div className="flex flex-wrap justify-center gap-3 mt-3">
        {data.map(d => (
          <div key={d.name} className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm flex-shrink-0" style={{ background: d.color }} />
            <span className="text-xs text-dark-400">{d.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

RiskByZone.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string,
    level: PropTypes.string,
    color: PropTypes.string,
    value: PropTypes.number,
  })).isRequired,
};

export default RiskByZone;
