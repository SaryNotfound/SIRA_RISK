# SIRA - Sistema Inteligente de Riesgos y Análisis

Plataforma web para la gestión de riesgos aplicada al proyecto **Optimización e Integración del Sistema de Gestión de Salas de Cine en Barranquilla**.

---

## Descripción

SIRA es una Single Page Application (SPA) desarrollada para apoyar el proceso de identificación, análisis, evaluación, tratamiento y monitoreo de riesgos de un proyecto de ingeniería. La aplicación integra herramientas de visualización, seguimiento y control en una interfaz moderna orientada a la toma de decisiones.

Su propósito es facilitar la gestión de riesgos mediante indicadores visuales, una matriz de riesgos interactiva, planes de monitoreo y un asistente de consulta basado en reglas.

---

## Funcionalidades Principales

### Dashboard Ejecutivo

* Indicadores generales del estado de los riesgos.
* Visualización gráfica de la distribución de riesgos.
* Identificación de riesgos críticos.
* Resumen ejecutivo del proyecto.

### Gestión de Riesgos

* Registro de nuevos riesgos.
* Edición y eliminación de riesgos existentes.
* Búsqueda y filtrado avanzado.
* Clasificación por fase, categoría, nivel y estado.
* Cálculo automático del nivel y zona de riesgo.

### Matriz de Riesgos 5×5

* Ubicación automática de riesgos según probabilidad e impacto.
* Visualización por niveles de criticidad.
* Consulta rápida de información mediante interacción con la matriz.

### Plan de Monitoreo

* Seguimiento de indicadores asociados a cada riesgo.
* Registro de responsables.
* Definición de frecuencias de revisión.
* Historial de acciones de seguimiento.

### SIRA Assistant

* Asistente conversacional basado en reglas.
* Consulta rápida de información del proyecto.
* Generación de resúmenes ejecutivos.
* Búsqueda de riesgos por estado, fase o estrategia de respuesta.

### Persistencia de Datos

* Almacenamiento local mediante LocalStorage.
* Conservación de la información entre sesiones.
* Carga automática de datos iniciales.

---

## Tecnologías Utilizadas

**Frontend**

* React 19
* Vite
* Tailwind CSS
* React Router DOM
* Recharts
* Lucide React

**Gestión de Estado**

* Context API
* useReducer

**Persistencia**

* LocalStorage

---

## Instalación y Ejecución

```bash
cd ADRPROJECT

npm install

npm run dev
```

La aplicación estará disponible en:

```text
http://localhost:5173
```

---

## Estructura del Proyecto

```text
src/
├── assets/
├── components/
│   ├── layout/
│   ├── common/
│   ├── dashboard/
│   ├── risks/
│   ├── matrix/
│   ├── monitoring/
│   └── assistant/
├── context/
├── data/
├── hooks/
├── pages/
├── routes/
├── services/
├── styles/
└── utils/
```

---

## Criterios de Evaluación de Riesgos

El nivel de riesgo se calcula mediante:

```text
Score = Probabilidad × Impacto
```

### Clasificación

| Score   | Nivel    | Zona     |
| ------- | -------- | -------- |
| 1 - 4   | Bajo     | Baja     |
| 5 - 9   | Moderado | Moderada |
| 10 - 16 | Alto     | Alta     |
| 17 - 25 | Crítico  | Crítica  |

---

## Riesgos Iniciales del Proyecto

| ID   | Riesgo                                         | Score | Nivel   |
| ---- | ---------------------------------------------- | ----- | ------- |
| R001 | Retraso en la integración de módulos           | 20    | Crítico |
| R002 | Fallas de compatibilidad entre sistemas        | 16    | Alto    |
| R003 | Pérdida de información durante la migración    | 15    | Alto    |
| R004 | Resistencia al cambio por parte del personal   | 12    | Alto    |
| R005 | Sobrecostos de implementación                  | 12    | Alto    |
| R006 | Retrasos por parte de proveedores tecnológicos | 16    | Alto    |
| R007 | Errores en el sistema de reservas              | 15    | Alto    |
| R008 | Caídas del sistema en horarios de alta demanda | 15    | Alto    |
| R009 | Capacitación insuficiente de usuarios finales  | 12    | Alto    |
| R010 | Incumplimiento del cronograma del proyecto     | 25    | Crítico |

---

## Contexto Académico

Proyecto desarrollado para la asignatura Gestión de Proyectos, aplicando los lineamientos de gestión de riesgos propuestos por PMI y PMBOK.

El sistema cubre las etapas de:

1. Identificación de riesgos.
2. Análisis cualitativo.
3. Construcción de la matriz de riesgos.
4. Plan de respuesta.
5. Monitoreo y seguimiento.

---

## Versión

SIRA v1.0
