// ============================================================
// SIRA — RiskByPhase
// Gráfico de barras horizontales por fase PMI (Recharts)
// ============================================================

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import PropTypes from 'prop-types';

const PHASE_COLORS = {
  'Inicio': '#10B981',
  'Planificación': '#3B82F6',
  'Ejecución': '#EF4444',
  'Monitoreo y Control': '#F59E0B',
  'Monit. y Ctrl.': '#F59E0B',
  'Cierre': '#6366F1',
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p className="text-slate-100 font-medium mb-1">{payload[0].payload.name}</p>
      <p className="text-primary-400">{payload[0].value} riesgo{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

/**
 * Gráfico de barras horizontales por fase PMI.
 * @param {Array} data - [{name, shortName, value}]
 */
export function RiskByPhase({ data }) {
  return (
    <div className="sira-card p-5 animate-fade-in">
      <h3 className="text-sm font-semibold text-slate-100 mb-4">
        Riesgos por Fase PMI
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 40, left: 10, bottom: 5 }}
          barSize={20}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
          <YAxis
            type="category"
            dataKey="shortName"
            tick={{ fontSize: 11, fill: '#64748B' }}
            width={90}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.06)' }} />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={PHASE_COLORS[entry.name] || PHASE_COLORS[entry.shortName] || '#3B82F6'}
                fillOpacity={0.85}
              />
            ))}
            <LabelList dataKey="value" position="right" style={{ fontSize: 11, fill: '#94A3B8' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

RiskByPhase.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string,
    shortName: PropTypes.string,
    value: PropTypes.number,
  })).isRequired,
};

export default RiskByPhase;
