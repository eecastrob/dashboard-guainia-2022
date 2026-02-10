-- ============================================================
-- Script SQL para Supabase: Tabla resultados_guainia_2022
-- Dashboard Elecciones Guainía 2022
-- ============================================================

-- Crear la tabla principal
CREATE TABLE IF NOT EXISTS resultados_guainia_2022 (
  id SERIAL PRIMARY KEY,
  
  -- Códigos geográficos
  cod_departamento INTEGER NOT NULL DEFAULT 94,
  cod_municipio INTEGER NOT NULL,
  zona TEXT,
  cod_puesto INTEGER,
  cod_divipole INTEGER,
  
  -- Nombres
  departamento TEXT NOT NULL DEFAULT 'GUAINIA',
  municipio TEXT NOT NULL,
  nombre_puesto TEXT NOT NULL,
  
  -- Ubicación GPS
  latitud NUMERIC(10, 7),
  longitud NUMERIC(10, 7),
  
  -- Censo electoral
  mesas INTEGER DEFAULT 0,
  mujeres INTEGER DEFAULT 0,
  hombres INTEGER DEFAULT 0,
  total_potencial INTEGER DEFAULT 0,
  
  -- Votos generales
  votos_en_blanco INTEGER DEFAULT 0,
  no_marcados INTEGER DEFAULT 0,
  nulos INTEGER DEFAULT 0,
  
  -- Partido Cambio Radical (CR)
  votos_partido_cr_total INTEGER DEFAULT 0,
  carlos_cuenca INTEGER DEFAULT 0,
  norela INTEGER DEFAULT 0,
  hector_perez INTEGER DEFAULT 0,
  
  -- Partido de la U
  votos_partido_u_total INTEGER DEFAULT 0,
  anatolio_hernandez INTEGER DEFAULT 0,
  marisol_rodriguez INTEGER DEFAULT 0,
  alexander_guarin INTEGER DEFAULT 0,
  
  -- Partido Liberal
  votos_partido_liberal_total INTEGER DEFAULT 0,
  adriana_vargas INTEGER DEFAULT 0,
  miguel_cifuentes INTEGER DEFAULT 0,
  luis_loaiza INTEGER DEFAULT 0,

  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para consultas frecuentes
CREATE INDEX IF NOT EXISTS idx_resultados_departamento ON resultados_guainia_2022(departamento);
CREATE INDEX IF NOT EXISTS idx_resultados_municipio ON resultados_guainia_2022(municipio);
CREATE INDEX IF NOT EXISTS idx_resultados_puesto ON resultados_guainia_2022(nombre_puesto);
CREATE INDEX IF NOT EXISTS idx_resultados_coords ON resultados_guainia_2022(latitud, longitud);

-- Habilitar RLS (Row Level Security) con política de lectura pública
ALTER TABLE resultados_guainia_2022 ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Lectura pública de resultados" ON resultados_guainia_2022
  FOR SELECT USING (true);

-- ============================================================
-- INSTRUCCIONES PARA CARGAR DATOS:
-- 
-- 1. Abrir el archivo BD GUAINIA-CNE (1).xlsx en Excel o Google Sheets.
-- 2. Guardar como CSV (delimitado por comas, UTF-8).
-- 3. En Supabase Dashboard:
--    a. Ir a Table Editor > resultados_guainia_2022
--    b. Click en "Import data" (esquina superior derecha)
--    c. Seleccionar el archivo CSV
--    d. Mapear las columnas según corresponda
-- 4. Alternativamente, usar la CLI de Supabase:
--    supabase db import --file datos.csv --table resultados_guainia_2022
-- ============================================================
