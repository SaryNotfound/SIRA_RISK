# SIRA — Sistema Inteligente de Riesgos y Análisis

> Plataforma corporativa de gestión de riesgos aplicada al proyecto:  
> **Optimización e Integración del Sistema de Gestión de Salas de Cine en Barranquilla**

---

## 🚀 Descripción

**SIRA** es una Single Page Application (SPA) de gestión de riesgos diseñada con estándares de producción real. Combina visualización ejecutiva, análisis cualitativo, matriz de riesgos interactiva y un asistente inteligente, todo en una interfaz Dark Corporate UI premium.

---

## ✨ Características Principales

| Módulo | Descripción |
|---|---|
| **Dashboard Ejecutivo** | 6 KPIs, 4 gráficos Recharts, top riesgos críticos, actividad reciente |
| **Gestión de Riesgos** | CRUD completo, búsqueda, filtros encadenados, ordenamiento por columna |
| **Matriz 5×5** | Posicionamiento automático de riesgos, hover tooltip, chips interactivos |
| **Plan de Monitoreo** | Tabla con próximas revisiones, expansión con historial de seguimientos |
| **SIRA Assistant** | Chat empresarial con motor de reglas, 12+ patrones de consulta |
| **Persistencia** | Todo en LocalStorage, datos pre-cargados en primera apertura |

---

## 🛠️ Stack Tecnológico

```
Frontend:   React 19 + Vite
Styling:    Tailwind CSS v3
Routing:    React Router DOM v7
Charts:     Recharts
Icons:      Lucide React
Estado:     Context API + useReducer
Storage:    LocalStorage (sin backend)
```

---

## 📦 Instalación y Ejecución

```bash
# 1. Ingresar al directorio
cd ADRPROJECT

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

La aplicación estará disponible en: **http://localhost:5173**

---

## 🗂️ Estructura del Proyecto

```
src/
├── assets/            # Recursos estáticos
├── components/
│   ├── layout/        # Sidebar, Header, Breadcrumbs, MainLayout
│   ├── common/        # KPICard, Badge, Modal, ConfirmDialog, SearchBar...
│   ├── dashboard/     # Gráficos y tablas del dashboard
│   ├── risks/         # Tabla, formulario, detalle, filtros de riesgos
│   ├── matrix/        # Matriz de riesgos 5×5
│   ├── monitoring/    # Tabla de monitoreo, timeline de seguimientos
│   └── assistant/     # FAB, panel de chat, burbujas, typing indicator
├── context/           # RiskContext + riskReducer
├── data/              # Datos iniciales + constantes
├── hooks/             # useLocalStorage, useRiskCalculations, useRiskFilters, useAssistant
├── pages/             # DashboardPage, RiskManagementPage, ControlCenterPage
├── routes/            # AppRouter
├── services/          # storageService (abstracción LocalStorage)
├── styles/            # index.css (estilos globales)
└── utils/             # riskCalculations, formatters, assistantEngine
```

---

## 📊 Lógica de Cálculos

| Fórmula | Descripción |
|---|---|
| `Score = P × I` | Probabilidad × Impacto (1-25) |
| Score 1-4 | Nivel **Bajo** · Zona **Baja** |
| Score 5-9 | Nivel **Moderado** · Zona **Moderada** |
| Score 10-16 | Nivel **Alto** · Zona **Alta** |
| Score 17-25 | Nivel **Crítico** · Zona **Crítica** |

---

## 🤖 SIRA Assistant — Comandos

```
riesgos críticos    → Lista de riesgos nivel Crítico
riesgos altos       → Lista de riesgos nivel Alto
riesgos mitigados   → Riesgos con estado Mitigado
total riesgos       → Conteo total por estado
resumen general     → KPIs completos del proyecto
riesgos por fase    → Agrupación por fase PMI
riesgos por estrategia → Distribución por respuesta
riesgos por categoría  → Distribución por categoría
ayuda               → Ver todos los comandos
```

---

## 🎨 Sistema de Diseño

```css
Background:   #0F172A  (dark-900)
Sidebar/Card: #1E293B  (dark-800)
Borders:      #334155  (dark-700)
Primary:      #3B82F6  (blue-500)
Secondary:    #6366F1  (indigo-500)
Success:      #10B981  (emerald-500)
Warning:      #F59E0B  (amber-500)
Danger:       #EF4444  (red-500)
Typography:   Inter (Google Fonts)
```

---

## 📋 Riesgos Precargados

La aplicación inicia con **10 riesgos** del proyecto:

| ID | Riesgo | Score | Nivel |
|---|---|---|---|
| R001 | Retraso en Integración de Módulos | 20 | 🔴 Crítico |
| R002 | Fallas de Compatibilidad | 16 | 🟠 Alto |
| R003 | Pérdida de Info en Migración | 15 | 🟠 Alto |
| R004 | Resistencia al Cambio | 12 | 🟠 Alto |
| R005 | Sobrecostos de Implementación | 12 | 🟠 Alto |
| R006 | Retrasos del Proveedor | 16 | 🟠 Alto |
| R007 | Errores en Sistema de Reservas | 15 | 🟠 Alto |
| R008 | Caídas en Horas Pico | 15 | 🟠 Alto |
| R009 | Capacitación Insuficiente | 12 | 🟠 Alto |
| R010 | Incumplimiento del Cronograma | 25 | 🔴 Crítico |

---

## 👥 Contexto Académico

**Proyecto:** Optimización e Integración del Sistema de Gestión de Salas de Cine en Barranquilla  
**Metodología:** PMI — Gestión de Riesgos (PMBOK)  
**Fases cubiertas:** Identificación → Análisis Cualitativo → Matriz → Plan de Respuesta → Monitoreo

---

## 📄 Licencia

Desarrollado con fines académicos — SIRA v1.0
