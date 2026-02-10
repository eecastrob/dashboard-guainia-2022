# Dashboard Elecciones Guainía 2022

Dashboard analítico tipo Power BI para visualizar resultados electorales del departamento del Guainía, Colombia (2022).

![Dashboard](https://img.shields.io/badge/React-19-blue) ![Leaflet](https://img.shields.io/badge/Leaflet-1.9-green) ![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-purple)

## Características

- 🗺️ **Mapa interactivo** con puestos de votación georreferenciados (Leaflet)
- 📊 **Gráficos dinámicos**: barras por municipio, top puestos, distribución por partido
- 🎯 **Tarjetas KPI**: potencial electoral, votos, participación
- 🔍 **Filtros avanzados**: municipio, zona, partido, candidato
- 📋 **Tabla detallada** con búsqueda, ordenamiento y paginación
- 📱 **100% responsive**: escritorio, tablet y móvil
- 🔌 **Supabase integrado**: listo para conectar a datos reales

## Requisitos

- **Node.js** >= 18
- **npm** >= 9

## Instalación

```bash
# Clonar o descargar el proyecto
cd guainia-dashboard

# Instalar dependencias
npm install

# Copiar y configurar variables de entorno (opcional)
cp .env.example .env

# Iniciar en modo desarrollo
npm run dev
```

La app se abrirá en `http://localhost:5173`.

## Variables de Entorno (Supabase)

| Variable | Descripción |
|---|---|
| `VITE_SUPABASE_URL` | URL de tu proyecto Supabase |
| `VITE_SUPABASE_ANON_KEY` | API key anónima de Supabase |

> **Nota:** Sin estas variables, la app funciona con datos de demostración.

## Configurar Supabase (Datos Reales)

1. Crear un proyecto en [supabase.com](https://supabase.com)
2. Ejecutar el script SQL en `sql/create_table.sql` (desde el SQL Editor de Supabase)
3. Importar datos:
   - Abrir `BD GUAINIA-CNE (1).xlsx` en Excel
   - Guardar como CSV (UTF-8)
   - En Supabase: Table Editor → Import data → Seleccionar CSV
4. Configurar las variables de entorno con los valores de tu proyecto
5. Reiniciar el servidor de desarrollo

## Despliegue en Vercel

```bash
# Instalar CLI de Vercel
npm install -g vercel

# Desplegar
vercel

# O para producción
vercel --prod
```

En el panel de Vercel, configurar las variables de entorno:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Despliegue en Netlify

```bash
# Build local
npm run build

# El directorio dist/ es la app compilada
# Subir a Netlify: drag & drop en app.netlify.com
# O usar la CLI de Netlify
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Layout/
│   │   └── Header.jsx          # Cabecera con título y toggle de filtros
│   ├── FilterPanel.jsx         # Panel de filtros lateral
│   ├── KPICards.jsx            # Tarjetas de indicadores
│   ├── MapView.jsx             # Mapa Leaflet interactivo
│   ├── BarChartMunicipio.jsx   # Gráfico de barras por municipio
│   ├── BarChartPuesto.jsx      # Top puestos de votación
│   ├── DonutChartPartido.jsx   # Distribución por partido
│   └── DataTable.jsx           # Tabla detallada con paginación
├── hooks/
│   └── useFilters.js           # Hook de estado global de filtros
├── services/
│   └── supabaseClient.js       # Cliente Supabase + fallback mock
├── data/
│   └── mockData.js             # Datos de ejemplo
├── utils/
│   └── calculations.js         # Funciones de cálculo
├── App.jsx                     # Componente principal
├── index.css                   # Estilos globales + Tailwind
└── main.jsx                    # Entry point
```

## Tecnologías

- **React 19** + **Vite 7**
- **Tailwind CSS 4**
- **Recharts** (gráficos)
- **Leaflet** + **react-leaflet** (mapa)
- **Supabase** (base de datos PostgreSQL)
