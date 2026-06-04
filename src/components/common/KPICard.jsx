// ============================================================
// SIRA — KPICard
// Tarjeta de indicador clave de rendimiento
// ============================================================

import PropTypes from 'prop-types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * Card de KPI con icono, valor, título y tendencia opcional.
 * @param {string} title - Título del indicador
 * @param {number|string} value - Valor principal
 * @param {React.ElementType} icon - Componente de icono Lucide
 * @param {string} colorClass - Clase CSS de color (text-primary-400, text-danger-400, etc.)
 * @param {string} bgClass - Clase CSS de fondo del icono
 * @param {string} borderClass - Clase CSS del borde superior
 * @param {string} subtitle - Texto secundario debajo del valor
 * @param {string} trend - 'up' | 'down' | 'neutral'
 * @param {string} trendLabel - Texto descriptivo de la tendencia
 */
export function KPICard({
  title,
  value,
  icon: Icon,
  colorClass = 'text-primary-400',
  bgClass = 'bg-primary-500/10',
  borderClass = 'border-primary-500/20',
  subtitle,
  trend,
  trendLabel,
}) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-success-400' : trend === 'down' ? 'text-danger-400' : 'text-dark-500';

  return (
    <article
      className={`
        sira-card p-5 animate-fade-in
        border-t-2 ${borderClass}
        hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-250
      `}
      aria-label={`${title}: ${value}`}
    >
      <div className="flex items-start justify-between">
        {/* Información principal */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-dark-500 uppercase tracking-wider mb-2">
            {title}
          </p>
          <p className={`text-3xl font-bold leading-none mb-1 ${colorClass}`}>
            {value}
          </p>
          {subtitle && (
            <p className="text-xs text-dark-500 mt-1.5">{subtitle}</p>
          )}
        </div>

        {/* Icono */}
        {Icon && (
          <div className={`
            w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ml-3
            ${bgClass} ${borderClass} border
          `}>
            <Icon className={`w-5 h-5 ${colorClass}`} aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Tendencia */}
      {trend && trendLabel && (
        <div className={`flex items-center gap-1 mt-3 ${trendColor}`}>
          <TrendIcon className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
          <span className="text-xs">{trendLabel}</span>
        </div>
      )}
    </article>
  );
}

KPICard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  icon: PropTypes.elementType,
  colorClass: PropTypes.string,
  bgClass: PropTypes.string,
  borderClass: PropTypes.string,
  subtitle: PropTypes.string,
  trend: PropTypes.oneOf(['up', 'down', 'neutral']),
  trendLabel: PropTypes.string,
};

export default KPICard;
