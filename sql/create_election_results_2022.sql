-- Create table for 2022 election results
CREATE TABLE IF NOT EXISTS public.election_results_2022 (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cod_departamento INTEGER,
    cod_municipio INTEGER,
    zona INTEGER,
    cod_puesto INTEGER,
    cod_divipole BIGINT,
    departamento TEXT,
    municipio TEXT,
    nombre_puesto TEXT,
    lat DOUBLE PRECISION,
    long DOUBLE PRECISION,
    mesas INTEGER,
    mujeres INTEGER,
    hombres INTEGER,
    total_potencial INTEGER,
    votos_en_blanco INTEGER,
    no_marcados INTEGER,
    nulos INTEGER,
    votos_partido_cr INTEGER,
    carlos_cuenca INTEGER,
    norela INTEGER,
    hector_perez INTEGER,
    votos_partido_u INTEGER,
    anatolio_hernandez INTEGER,
    marisol_rodriguez INTEGER,
    alexander_guarin INTEGER,
    votos_partido_liberal INTEGER,
    adriana_vargas INTEGER,
    miguel_cifuentes INTEGER,
    luis_loaiza INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for common queries
CREATE INDEX IF NOT EXISTS idx_election_results_2022_municipio ON public.election_results_2022(municipio);
CREATE INDEX IF NOT EXISTS idx_election_results_2022_zona ON public.election_results_2022(zona);
