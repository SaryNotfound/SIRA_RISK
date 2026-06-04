// ============================================================
// SIRA — RiskByCategory
// Gráfico de barras por categoría de riesgo (Recharts)
// ============================================================

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, LabelList,
} from 'recharts';
import PropTypes from 'prop-types';

const CATEGORY_COLORS = [
  '#3B82F6', '#6366F1', '#EF4444', '#F59E0B', '#10B981',
  '#F97316', '#8B5CF6', '#06B6D4', '#EC4899',
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-dark-700 border border-dark-600 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p className="text-slate-100 font-medium mb-1">{label}</p>
      <p className="text-primary-400">{payload[0].value} riesgo{payload[0].value !== 1 ? 's' : ''}</p>
    </div>
  );
};

/**
 * Gráfico de barras de riesgos por categoría.
 * @param {Array} data - [{name, value}]
 */
export function RiskByCategory({ data }) {
  return (
    <div className="sira-card p-5 animate-fade-in">
      <h3 className="text-sm font-semibold text-slate-100 mb-4">
        Riesgos por Categoría
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: -20, bottom: 60 }}
          barSize={24}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fill: '#64748B' }}
            angle={-35}
            textAnchor="end"
            interval={0}
          />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} allowDecimals={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59,130,246,0.06)' }} />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, idx) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]} fillOpacity={0.85} />
            ))}
            <LabelList dataKey="value" position="top" style={{ fontSize: 11, fill: '#94A3B8' }} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

RiskByCategory.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string,
    value: PropTypes.number,
  })).isRequired,
};

export default RiskByCategory;
