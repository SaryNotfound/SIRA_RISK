// ============================================================
// SIRA Assistant — Motor de Intenciones v2
// Reconocimiento de intención por keywords + variaciones
// ============================================================

/**
 * Normaliza texto: minúsculas, sin acentos, sin puntuación
 */
function normalize(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Verifica si ALGUNA keyword está contenida en el input normalizado.
 */
function has(n, keywords) {
  return keywords.some(kw => n.includes(normalize(kw)));
}

/**
 * Verifica si TODAS las keywords están presentes.
 */
function hasAll(n, keywords) {
  return keywords.every(kw => n.includes(normalize(kw)));
}

// ── Formato de lista de riesgos ──────────────────────────────
function fmtList(risks) {
  if (!risks.length) return '_No se encontraron riesgos con ese criterio._';
  return risks
    .map(r =>
      `• **${r.id}** — ${r.name}\n  Score: **${r.score}** | Nivel: ${r.level} | Responsable: ${r.responsible}`
    )
    .join('\n');
}

function fmtListShort(risks) {
  if (!risks.length) return '_Ninguno encontrado._';
  return risks
    .map(r => `• **${r.id}** — ${r.name} *(${r.level})*`)
    .join('\n');
}

// ── Emojis por nivel ─────────────────────────────────────────
const LEVEL_EMOJI = {
  Crítico: '🔴',
  Alto: '🟠',
  Moderado: '🟡',
  Bajo: '🟢',
};

// ── Intenciones ───────────────────────────────────────────────

/**
 * Motor principal. Recibe el mensaje y el array de riesgos.
 * @param {string} input
 * @param {Array}  risks
 * @returns {string}
 */
export function processAssistantMessage(input, risks) {
  const n = normalize(input);

  // ══ SALUDO ══════════════════════════════════════════════════
  if (has(n, ['hola', 'buenos dias', 'buenas tardes', 'buenas noches', 'saludos', 'hi', 'hello', 'buenas'])) {
    return [
      '👋 **¡Hola! Soy SIRA Assistant.**',
      '',
      'Estoy aquí para ayudarte a analizar y consultar los riesgos del proyecto.',
      '',
      '💡 Puedes preguntarme cosas como:',
      '• *"muéstrame los riesgos críticos"*',
      '• *"¿cuántos riesgos hay en total?"*',
      '• *"dame un resumen ejecutivo"*',
      '• *"¿qué riesgos están en ejecución?"*',
      '',
      'Escribe **ayuda** para ver todos los comandos disponibles.',
    ].join('\n');
  }

  // ══ AYUDA ════════════════════════════════════════════════════
  if (has(n, ['ayuda', 'help', 'comandos', 'que puedes', 'que haces', 'como funciona', 'opciones'])) {
    return [
      '🤖 **SIRA Assistant — Comandos Disponibles**',
      '',
      '**📊 Por nivel:**',
      '• `riesgos críticos` · `riesgos altos` · `riesgos moderados` · `riesgos bajos`',
      '',
      '**📋 Resúmenes:**',
      '• `resumen general` · `informe ejecutivo` · `estado del proyecto`',
      '• `total riesgos` · `cuántos riesgos hay`',
      '',
      '**📅 Por fase PMI:**',
      '• `riesgos en inicio` · `riesgos en planificación` · `riesgos en ejecución`',
      '• `riesgos en monitoreo` · `riesgos en cierre`',
      '',
      '**🎯 Por estrategia:**',
      '• `riesgos mitigados` · `riesgos aceptados` · `riesgos transferidos` · `riesgos evitados`',
      '',
      '**🔍 Monitoreo:**',
      '• `revisión semanal` · `revisión mensual`',
      '• `responsable R003` · `seguimiento R005`',
      '• `seguimiento atrasado`',
      '',
      '**📌 Estado:**',
      '• `en seguimiento` · `riesgos cerrados` · `atención inmediata`',
      '',
      '**🛡️ Controles de Riesgo:**',
      '• `resumen controles` · `controles efectivos` · `controles deficientes`',
      '• `riesgos sin controles` · `efectividad global` · `controles R003`',
      '',
      '_Puedes escribir en lenguaje natural, SIRA interpreta tu consulta automáticamente._',
    ].join('\n');
  }

  // ══ RIESGOS CRÍTICOS ════════════════════════════════════════
  if (
    has(n, ['critico', 'criticos', 'critical', 'mas grave', 'mas graves', 'mas alto', 'mas altos',
            'urgente', 'urgentes', 'extremo', 'extremos', 'gravedad maxima', 'peor', 'peores',
            'atencion inmediata', 'inmediata', 'inmediatos', 'escalamiento'])
  ) {
    const list = risks.filter(r => r.level === 'Crítico').sort((a, b) => b.score - a.score);
    return [
      `🔴 **Riesgos Críticos — Score ≥ 17** (${list.length} encontrados)`,
      '',
      fmtList(list),
      '',
      list.length > 0
        ? `⚠️ **Acción requerida:** Estos ${list.length} riesgo${list.length !== 1 ? 's' : ''} requieren escalamiento inmediato y plan de contingencia activo.`
        : '✅ Actualmente no hay riesgos en nivel Crítico. Buen estado del proyecto.',
    ].join('\n');
  }

  // ══ RIESGO MÁS GRAVE ════════════════════════════════════════
  if (has(n, ['mayor score', 'mas alto score', 'peor riesgo', 'riesgo numero uno', 'el mas grave',
              'el mas critico', 'principal riesgo', 'riesgo principal'])) {
    const top = [...risks].sort((a, b) => b.score - a.score)[0];
    if (!top) return '📭 No hay riesgos registrados aún.';
    return [
      `🏆 **Riesgo con mayor Score**`,
      '',
      `• **${top.id}** — ${top.name}`,
      `  Score: **${top.score}/25** | Nivel: ${top.level}`,
      `  Categoría: ${top.category} | Fase: ${top.phase}`,
      `  Responsable: ${top.responsible}`,
      `  Estrategia: ${top.strategy}`,
      '',
      `📌 Este riesgo tiene la mayor exposición del proyecto y debe tratarse con prioridad máxima.`,
    ].join('\n');
  }

  // ══ RIESGOS ALTOS ════════════════════════════════════════════
  if (has(n, ['alto', 'altos', 'nivel alto', 'riesgo alto', 'riesgos altos', 'high'])) {
    const list = risks.filter(r => r.level === 'Alto').sort((a, b) => b.score - a.score);
    return [
      `🟠 **Riesgos Altos — Score 10–16** (${list.length} encontrados)`,
      '',
      fmtList(list),
      '',
      list.length > 0 ? '⚠️ Requieren planes de acción activos y seguimiento frecuente.' : '✅ No hay riesgos en nivel Alto.',
    ].join('\n');
  }

  // ══ RIESGOS MODERADOS ════════════════════════════════════════
  if (has(n, ['moderado', 'moderados', 'nivel moderado', 'moderate', 'medio', 'medios'])) {
    const list = risks.filter(r => r.level === 'Moderado');
    return [
      `🟡 **Riesgos Moderados — Score 5–9** (${list.length} encontrados)`,
      '',
      fmtList(list),
      '',
      list.length > 0 ? '📋 Monitoreo periódico recomendado.' : '✅ No hay riesgos en nivel Moderado.',
    ].join('\n');
  }

  // ══ RIESGOS BAJOS ════════════════════════════════════════════
  if (has(n, ['bajo', 'bajos', 'nivel bajo', 'minimo', 'minimos', 'low', 'menor riesgo'])) {
    const list = risks.filter(r => r.level === 'Bajo');
    return [
      `🟢 **Riesgos Bajos — Score 1–4** (${list.length} encontrados)`,
      '',
      fmtList(list),
      '',
      '✅ Riesgo mínimo. Supervisión esporádica suficiente.',
    ].join('\n');
  }

  // ══ CUÁNTOS RIESGOS / TOTAL ══════════════════════════════════
  if (has(n, ['cuantos', 'total', 'cuanto', 'cantidad', 'todos los riesgos', 'numero de riesgos',
              'conteo', 'suma', 'registro'])) {
    const activos    = risks.filter(r => r.status === 'Activo').length;
    const seguimiento = risks.filter(r => r.status === 'En Seguimiento').length;
    const mitigados  = risks.filter(r => r.status === 'Mitigado').length;
    const cerrados   = risks.filter(r => r.status === 'Cerrado').length;
    const criticos   = risks.filter(r => r.level === 'Crítico').length;
    const altos      = risks.filter(r => r.level === 'Alto').length;
    return [
      `📊 **Total de Riesgos Registrados: ${risks.length}**`,
      '',
      '**Por estado:**',
      `• 🔵 Activos: ${activos}`,
      `• 🟡 En Seguimiento: ${seguimiento}`,
      `• ✅ Mitigados: ${mitigados}`,
      `• 🔒 Cerrados: ${cerrados}`,
      '',
      '**Por nivel de criticidad:**',
      `• 🔴 Críticos: ${criticos}`,
      `• 🟠 Altos: ${altos}`,
      `• 🟡 Moderados: ${risks.filter(r => r.level === 'Moderado').length}`,
      `• 🟢 Bajos: ${risks.filter(r => r.level === 'Bajo').length}`,
    ].join('\n');
  }

  // ══ POR ZONA ════════════════════════════════════════════════
  if (has(n, ['zona', 'zonas', 'por zona', 'distribucion zona', 'mapa de calor'])) {
    const zones = [
      { label: 'Crítica 🔴', level: 'Crítico' },
      { label: 'Alta 🟠', level: 'Alto' },
      { label: 'Moderada 🟡', level: 'Moderado' },
      { label: 'Baja 🟢', level: 'Bajo' },
    ];
    const lines = [`🗺️ **Riesgos por Zona de Impacto**`, ''];
    zones.forEach(z => {
      const list = risks.filter(r => r.level === z.level);
      lines.push(`**Zona ${z.label}:** ${list.length} riesgo${list.length !== 1 ? 's' : ''}`);
      list.forEach(r => lines.push(`  ↳ ${r.id} — ${r.name} (Score: ${r.score})`));
      if (list.length > 0) lines.push('');
    });
    return lines.join('\n');
  }

  // ══ RESUMEN / INFORME EJECUTIVO ══════════════════════════════
  if (has(n, ['resumen', 'informe', 'ejecutivo', 'dashboard', 'panorama', 'estado', 'kpi',
              'como va', 'como esta', 'estado actual', 'reporte', 'general', 'principales riesgos',
              'situacion', 'evaluacion'])) {
    const criticos  = risks.filter(r => r.level === 'Crítico').length;
    const altos     = risks.filter(r => r.level === 'Alto').length;
    const moderados = risks.filter(r => r.level === 'Moderado').length;
    const bajos     = risks.filter(r => r.level === 'Bajo').length;
    const mitigados = risks.filter(r => r.status === 'Mitigado').length;
    const activos   = risks.filter(r => r.status === 'Activo').length;
    const seguimiento = risks.filter(r => r.status === 'En Seguimiento').length;
    const avgScore  = risks.length
      ? Math.round(risks.reduce((s, r) => s + r.score, 0) / risks.length)
      : 0;
    const topRisk   = [...risks].sort((a, b) => b.score - a.score)[0];
    const pctMitigado = risks.length
      ? Math.round((mitigados / risks.length) * 100)
      : 0;

    let saludGeneral = '🟡 Moderado';
    if (criticos >= 3 || avgScore >= 15) saludGeneral = '🔴 Crítico — Requiere atención urgente';
    else if (criticos === 0 && altos <= 2) saludGeneral = '🟢 Saludable';
    else if (criticos <= 2) saludGeneral = '🟠 Elevado — Seguimiento intensivo recomendado';

    return [
      `📋 **Informe Ejecutivo — SIRA PMO**`,
      `*Proyecto: Sistema de Salas de Cine · Barranquilla*`,
      '',
      `**Estado general del proyecto:** ${saludGeneral}`,
      `**Score promedio de exposición:** ${avgScore}/25`,
      `**Eficiencia de mitigación:** ${pctMitigado}% de riesgos controlados`,
      '',
      '**📊 Distribución por nivel:**',
      `• 🔴 Críticos: ${criticos} ${criticos > 0 ? '← *Requieren escalamiento*' : ''}`,
      `• 🟠 Altos: ${altos}`,
      `• 🟡 Moderados: ${moderados}`,
      `• 🟢 Bajos: ${bajos}`,
      '',
      '**📌 Por estado de gestión:**',
      `• Activos: ${activos} | En Seguimiento: ${seguimiento} | Mitigados: ${mitigados}`,
      '',
      topRisk
        ? `**⚡ Riesgo de mayor exposición:**\n  ${topRisk.id} — ${topRisk.name} (Score ${topRisk.score}/25)`
        : '',
      '',
      '**📅 Recomendaciones PMO:**',
      criticos > 0 ? `• Convocar comité de riesgos para los ${criticos} riesgo(s) crítico(s)` : '',
      altos > 3 ? `• Revisar plan de respuesta para los ${altos} riesgos altos` : '',
      pctMitigado < 20 ? '• Acelerar las acciones de mitigación del registro' : '',
      '• Mantener actualizado el historial de seguimientos',
    ].filter(l => l !== '').join('\n');
  }

  // ══ FASES PMI ════════════════════════════════════════════════
  const phaseMap = {
    inicio:        'Inicio',
    planificacion: 'Planificación',
    ejecucion:     'Ejecución',
    monitoreo:     'Monitoreo y Control',
    control:       'Monitoreo y Control',
    cierre:        'Cierre',
  };

  for (const [key, phase] of Object.entries(phaseMap)) {
    if (has(n, [key, `fase ${key}`, `en ${key}`, `etapa ${key}`, `riesgos ${key}`])) {
      const list = risks.filter(r => r.phase === phase);
      return [
        `📅 **Riesgos en Fase: ${phase}** (${list.length} encontrado${list.length !== 1 ? 's' : ''})`,
        '',
        fmtList(list),
        '',
        list.length === 0 ? '✅ No hay riesgos asignados a esta fase actualmente.' : '',
      ].join('\n');
    }
  }

  // Consulta genérica de fases
  if (has(n, ['fase', 'fases', 'fase pmi', 'etapa', 'por fase', 'distribucion fase'])) {
    const phases = ['Inicio', 'Planificación', 'Ejecución', 'Monitoreo y Control', 'Cierre'];
    const lines = [`📅 **Riesgos por Fase PMI**`, ''];
    phases.forEach(phase => {
      const list = risks.filter(r => r.phase === phase);
      if (list.length > 0) {
        lines.push(`**${phase}:** ${list.length} riesgo${list.length !== 1 ? 's' : ''}`);
        list.forEach(r => lines.push(`  ↳ ${LEVEL_EMOJI[r.level] || ''} ${r.id} — ${r.name}`));
        lines.push('');
      }
    });
    return lines.join('\n');
  }

  // ══ ESTRATEGIAS ══════════════════════════════════════════════
  const strategyMap = {
    mitigar:    'Mitigar',
    mitigacion: 'Mitigar',
    aceptar:    'Aceptar',
    aceptados:  'Aceptar',
    transferir: 'Transferir',
    transferidos: 'Transferir',
    evitar:     'Evitar',
    evitados:   'Evitar',
  };

  for (const [key, strategy] of Object.entries(strategyMap)) {
    if (has(n, [key, `estrategia ${key}`, `riesgos ${key}`])) {
      const list = risks.filter(r => r.strategy === strategy);
      return [
        `🎯 **Estrategia: ${strategy}** (${list.length} riesgo${list.length !== 1 ? 's' : ''})`,
        '',
        fmtList(list),
        '',
        list.length === 0 ? '📭 No hay riesgos con esta estrategia registrada.' : '',
      ].join('\n');
    }
  }

  // Consulta genérica de estrategias
  if (has(n, ['estrategia', 'estrategias', 'respuesta', 'por estrategia'])) {
    const strategies = ['Evitar', 'Mitigar', 'Transferir', 'Aceptar'];
    const icons = { Evitar: '🚫', Mitigar: '🛡️', Transferir: '🔄', Aceptar: '✅' };
    const lines = [`🎯 **Distribución por Estrategia de Respuesta**`, ''];
    strategies.forEach(strategy => {
      const list = risks.filter(r => r.strategy === strategy);
      lines.push(`${icons[strategy]} **${strategy}:** ${list.length} riesgo${list.length !== 1 ? 's' : ''}`);
      list.forEach(r => lines.push(`  ↳ ${r.id} — ${r.name} *(${r.level})*`));
      lines.push('');
    });
    return lines.join('\n');
  }

  // ══ MONITOREO SEMANAL / MENSUAL ══════════════════════════════
  if (has(n, ['semanal', 'semana', 'revision semanal', 'frecuencia semanal'])) {
    const list = risks.filter(r => r.frequency === 'Semanal');
    return [
      `📆 **Riesgos con Revisión Semanal** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  if (has(n, ['mensual', 'mes', 'revision mensual', 'frecuencia mensual'])) {
    const list = risks.filter(r => r.frequency === 'Mensual');
    return [
      `📆 **Riesgos con Revisión Mensual** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  if (has(n, ['quincenal', 'cada quince', 'bimensual'])) {
    const list = risks.filter(r => r.frequency === 'Quincenal');
    return [
      `📆 **Riesgos con Revisión Quincenal** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  if (has(n, ['trimestral', 'cada tres meses'])) {
    const list = risks.filter(r => r.frequency === 'Trimestral');
    return [
      `📆 **Riesgos con Revisión Trimestral** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  // ══ SEGUIMIENTO ATRASADO ════════════════════════════════════
  if (has(n, ['atrasado', 'atrasados', 'vencido', 'vencidos', 'sin revisar', 'sin seguimiento', 'desactualizado'])) {
    const now = new Date();
    const freqDays = { Semanal: 7, Quincenal: 14, Mensual: 30, Trimestral: 90 };
    const overdue = risks.filter(r => {
      if (r.status === 'Cerrado' || r.status === 'Mitigado') return false;
      const lastDate = r.followUps?.length
        ? new Date(r.followUps[r.followUps.length - 1].date)
        : new Date(r.createdAt || now);
      const days = freqDays[r.frequency] || 30;
      return (now - lastDate) / (1000 * 60 * 60 * 24) > days;
    });
    return [
      `⏰ **Riesgos con Seguimiento Atrasado** (${overdue.length} encontrados)`,
      '',
      fmtList(overdue),
      '',
      overdue.length > 0
        ? '🚨 Estos riesgos superaron su fecha de revisión y requieren actualización inmediata.'
        : '✅ Todos los riesgos están dentro de su período de revisión.',
    ].join('\n');
  }

  // ══ RESPONSABLE DE UN RIESGO ESPECÍFICO ═════════════════════
  const riskIdMatch = n.match(/\b(r\d{3})\b/i);
  if (riskIdMatch) {
    const riskId = riskIdMatch[1].toUpperCase();
    const risk = risks.find(r => r.id === riskId);
    if (!risk) {
      return `❌ No encontré ningún riesgo con el ID **${riskId}** en el registro.`;
    }

    if (has(n, ['responsable', 'quien', 'quién', 'a cargo', 'owner'])) {
      return [
        `👤 **Responsable del Riesgo ${riskId}**`,
        '',
        `• Riesgo: ${risk.name}`,
        `• **Responsable: ${risk.responsible}**`,
        `• Nivel: ${risk.level} | Score: ${risk.score}/25`,
        `• Estado: ${risk.status}`,
      ].join('\n');
    }

    // Seguimiento de riesgo específico
    if (has(n, ['seguimiento', 'historial', 'tracking', 'seguir', 'actualizacion', 'bitacora'])) {
      const fus = risk.followUps || [];
      const lines = [
        `📋 **Seguimiento del Riesgo ${riskId}**`,
        `*${risk.name}*`,
        '',
        `• Nivel: ${risk.level} | Score: ${risk.score} | Estado: ${risk.status}`,
        `• Responsable: ${risk.responsible}`,
        '',
        `**📅 Historial de seguimientos (${fus.length}):**`,
      ];
      if (fus.length === 0) {
        lines.push('_Sin seguimientos registrados aún._');
      } else {
        [...fus].reverse().slice(0, 5).forEach(fu => {
          lines.push(`• ${fu.date} — ${fu.comment} *(${fu.status})*`);
        });
        if (fus.length > 5) lines.push(`_...y ${fus.length - 5} seguimiento(s) anterior(es)_`);
      }
      return lines.join('\n');
    }

    // Info general del riesgo
    return [
      `🔍 **Riesgo ${riskId}**`,
      '',
      `• **Nombre:** ${risk.name}`,
      `• **Categoría:** ${risk.category} | **Fase:** ${risk.phase}`,
      `• **Probabilidad:** ${risk.probability} | **Impacto:** ${risk.impact} | **Score:** ${risk.score}/25`,
      `• **Nivel:** ${risk.level} | **Zona:** ${risk.zone}`,
      `• **Estrategia:** ${risk.strategy} | **Estado:** ${risk.status}`,
      `• **Responsable:** ${risk.responsible}`,
      `• **Frecuencia de revisión:** ${risk.frequency}`,
      risk.indicator ? `• **Indicador:** ${risk.indicator}` : '',
      risk.actions ? `\n**Acciones:** ${risk.actions}` : '',
    ].filter(l => l !== '').join('\n');
  }

  // ══ CONTROLES (GENÉRICO Y FILTROS) ══════════════════════════
  if (has(n, ['controles efectivos', 'control efectivo', 'controles altos', 'control alto'])) {
    const list = [];
    risks.forEach(r => {
      if (r.controls) {
        const efectivos = r.controls.filter(c => c.evaluation >= 4 && c.status !== 'No Aplica');
        if (efectivos.length > 0) list.push({ risk: r, controls: efectivos });
      }
    });
    const lines = [`🛡️ **Controles Efectivos (Evaluación ≥ 4)**`, ''];
    if (list.length === 0) {
      lines.push('_No se encontraron controles efectivos._');
    } else {
      list.forEach(({ risk, controls }) => {
        lines.push(`**${risk.id} — ${risk.name}**`);
        controls.forEach(c => lines.push(`  ↳ ✅ ${c.name} (Evaluación: ${c.evaluation}/5)`));
      });
    }
    return lines.join('\n');
  }

  if (has(n, ['controles deficientes', 'control deficiente', 'controles bajos', 'control bajo'])) {
    const list = [];
    risks.forEach(r => {
      if (r.controls) {
        const deficientes = r.controls.filter(c => c.evaluation <= 1 && c.status !== 'No Aplica');
        if (deficientes.length > 0) list.push({ risk: r, controls: deficientes });
      }
    });
    const lines = [`⚠️ **Controles Deficientes (Evaluación ≤ 1)**`, ''];
    if (list.length === 0) {
      lines.push('✅ _No hay controles deficientes registrados._');
    } else {
      list.forEach(({ risk, controls }) => {
        lines.push(`**${risk.id} — ${risk.name}**`);
        controls.forEach(c => lines.push(`  ↳ ❌ ${c.name} (Evaluación: ${c.evaluation}/5)`));
      });
    }
    return lines.join('\n');
  }

  if (has(n, ['sin controles', 'sin control', 'riesgos sin control'])) {
    const list = risks.filter(r => !r.controls || r.controls.length === 0);
    const lines = [`🚨 **Riesgos sin Controles Registrados** (${list.length} encontrados)`, ''];
    if (list.length === 0) {
      lines.push('✅ _Todos los riesgos tienen al menos un control registrado._');
    } else {
      list.push(fmtListShort(list));
      lines.push('');
      lines.push('⚠️ **Acción:** Se recomienda definir e implementar controles para estos riesgos.');
    }
    return lines.join('\n');
  }

  if (has(n, ['efectividad', 'madurez global', 'efectividad global'])) {
    let sumEvals = 0;
    let evalCount = 0;
    risks.forEach(r => {
      if (r.controls) {
        r.controls.forEach(c => {
          if (c.status !== 'No Aplica') {
            evalCount++;
            sumEvals += (c.evaluation || 0);
          }
        });
      }
    });
    const pct = evalCount > 0 ? Math.round((sumEvals / (evalCount * 5)) * 100) : 0;
    return [
      `🎯 **Efectividad Global de Controles**`,
      '',
      `• Controles evaluables: **${evalCount}**`,
      `• Efectividad promedio: **${pct}%**`,
      '',
      pct >= 80 ? '🌟 Excelente nivel de madurez en los controles.' :
      pct >= 60 ? '👍 Buen nivel, pero hay margen de mejora.' :
      '⚠️ Nivel de madurez bajo. Requiere fortalecimiento de controles.',
    ].join('\n');
  }

  if (has(n, ['controles r', 'control r']) && n.match(/r\d{3}/)) {
    const riskIdMatch = n.match(/(r\d{3})/i);
    const riskId = riskIdMatch ? riskIdMatch[1].toUpperCase() : null;
    const risk = risks.find(r => r.id === riskId);
    
    if (!risk) return `❌ No encontré ningún riesgo con el ID **${riskId}**.`;
    
    const controls = risk.controls || [];
    const lines = [`🛡️ **Controles del Riesgo ${riskId}**`, `*${risk.name}*`, ''];
    
    if (controls.length === 0) {
      lines.push('⚠️ _Este riesgo no tiene controles registrados._');
    } else {
      controls.forEach(c => {
        lines.push(`• **${c.name}** (${c.status})`);
        lines.push(`  Evaluación: ${c.status === 'No Aplica' ? 'N/A' : `${c.evaluation}/5`}`);
        lines.push(`  Responsable: ${c.responsible}`);
        if (c.observations) lines.push(`  Obs: _${c.observations}_`);
        lines.push('');
      });
    }
    return lines.join('\n');
  }

  if (has(n, ['resumen controles', 'controles'])) {
    let total = 0, efectivos = 0, deficientes = 0, sinControles = 0;
    risks.forEach(r => {
      if (!r.controls || r.controls.length === 0) {
        sinControles++;
      } else {
        total += r.controls.length;
        r.controls.forEach(c => {
          if (c.status !== 'No Aplica') {
            if (c.evaluation >= 4) efectivos++;
            if (c.evaluation <= 1) deficientes++;
          }
        });
      }
    });
    
    return [
      `🛡️ **Resumen de Controles de Riesgo**`,
      '',
      `• Total de controles implementados: **${total}**`,
      `• Controles efectivos (≥4): **${efectivos}**`,
      `• Controles deficientes (≤1): **${deficientes}**`,
      `• Riesgos sin controles: **${sinControles}**`,
      '',
      '💡 Pregunta por *"controles efectivos"*, *"riesgos sin controles"*, o *"efectividad global"*.',
    ].join('\n');
  }

  // ══ RESPONSABLES (GENÉRICO) ══════════════════════════════════
  if (has(n, ['responsable', 'responsables', 'quien', 'equipo', 'quienes', 'owner'])) {
    const grouped = {};
    risks.forEach(r => {
      if (!grouped[r.responsible]) grouped[r.responsible] = [];
      grouped[r.responsible].push(r);
    });
    const lines = [`👥 **Riesgos por Responsable**`, ''];
    Object.entries(grouped)
      .sort((a, b) => b[1].length - a[1].length)
      .forEach(([resp, list]) => {
        lines.push(`**${resp}** — ${list.length} riesgo${list.length !== 1 ? 's' : ''}`);
        list.forEach(r => lines.push(`  ↳ ${LEVEL_EMOJI[r.level] || ''} ${r.id} — ${r.name}`));
        lines.push('');
      });
    return lines.join('\n');
  }

  // ══ EN SEGUIMIENTO / ACTIVOS ═════════════════════════════════
  if (has(n, ['en seguimiento', 'seguimiento', 'monitoreando', 'monitoreados', 'bajo monitoreo'])) {
    const list = risks.filter(r => r.status === 'En Seguimiento');
    return [
      `🔍 **Riesgos En Seguimiento** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  if (has(n, ['activo', 'activos', 'abierto', 'abiertos', 'vigente', 'vigentes'])) {
    const list = risks.filter(r => r.status === 'Activo');
    return [
      `🔵 **Riesgos Activos** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  // ══ MITIGADOS / CERRADOS ════════════════════════════════════
  if (has(n, ['mitigado', 'mitigados', 'mitigated', 'controlado', 'controlados', 'resuelto', 'resueltos'])) {
    const list = risks.filter(r => r.status === 'Mitigado');
    return [
      `✅ **Riesgos Mitigados** (${list.length} encontrados)`,
      '',
      fmtList(list),
      '',
      list.length > 0 ? '🏆 ¡Excelente gestión del equipo en el control de estos riesgos!' : '_Aún no hay riesgos en estado Mitigado._',
    ].join('\n');
  }

  if (has(n, ['cerrado', 'cerrados', 'closed', 'finalizado', 'finalizados', 'completado'])) {
    const list = risks.filter(r => r.status === 'Cerrado');
    return [
      `🔒 **Riesgos Cerrados** (${list.length} encontrados)`,
      '',
      fmtList(list),
    ].join('\n');
  }

  // ══ POR CATEGORÍA ════════════════════════════════════════════
  if (has(n, ['categoria', 'categorias', 'tipo', 'tipos', 'por categoria'])) {
    const grouped = {};
    risks.forEach(r => {
      if (!grouped[r.category]) grouped[r.category] = [];
      grouped[r.category].push(r);
    });
    const lines = [`🏷️ **Riesgos por Categoría**`, ''];
    Object.entries(grouped)
      .sort((a, b) => b[1].length - a[1].length)
      .forEach(([cat, list]) => {
        lines.push(`**${cat}:** ${list.length} riesgo${list.length !== 1 ? 's' : ''}`);
        list.forEach(r => lines.push(`  ↳ ${LEVEL_EMOJI[r.level] || ''} ${r.id} — ${r.name} (Score: ${r.score})`));
        lines.push('');
      });
    return lines.join('\n');
  }

  // ══ RESPUESTA POR DEFECTO ════════════════════════════════════
  return [
    `🤔 No pude interpretar exactamente tu consulta: *"${input}"*`,
    '',
    'Prueba con alguna de estas opciones:',
    '• `riesgos críticos` — Ver riesgos de mayor severidad',
    '• `resumen general` — KPIs del proyecto',
    '• `riesgos en ejecución` — Por fase PMI',
    '• `responsable R001` — Info de un riesgo específico',
    '• `seguimiento atrasado` — Riesgos sin revisar',
    '',
    'Escribe **ayuda** para ver todos los comandos disponibles.',
  ].join('\n');
}

/**
 * Mensaje de bienvenida inicial.
 */
export function getWelcomeMessage() {
  return [
    '👋 **¡Bienvenido a SIRA Assistant!**',
    '',
    'Soy tu asistente inteligente de gestión de riesgos. Puedo analizar el registro completo del proyecto y responder tus consultas en lenguaje natural.',
    '',
    '💡 **Ejemplos de lo que puedes preguntarme:**',
    '• *"¿Cuáles son los riesgos críticos?"*',
    '• *"Dame un informe ejecutivo del proyecto"*',
    '• *"¿Qué riesgos están en fase de ejecución?"*',
    '• *"¿Quién es responsable del R003?"*',
    '• *"¿Qué riesgos tienen seguimiento atrasado?"*',
    '',
    'Escribe **ayuda** para ver todos los comandos disponibles.',
  ].join('\n');
}
