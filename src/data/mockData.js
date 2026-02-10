/**
 * Datos de ejemplo (mock) para el dashboard de elecciones Guainía 2022.
 * Estos datos se usan cuando no hay conexión a Supabase.
 * Los 9 municipios reales de Guainía con coordenadas GPS aproximadas.
 */

export const PARTIDOS = {
    CR: {
        nombre: 'Cambio Radical',
        color: '#e11d48',
        candidatos: ['carlos_cuenca', 'norela', 'hector_perez'],
        candidatosNombres: {
            carlos_cuenca: 'Carlos Cuenca',
            norela: 'Norela',
            hector_perez: 'Héctor Pérez',
        },
    },
    U: {
        nombre: 'Partido de la U',
        color: '#f97316',
        candidatos: ['anatolio_hernandez', 'marisol_rodriguez', 'alexander_guarin'],
        candidatosNombres: {
            anatolio_hernandez: 'Anatolio Hernández',
            marisol_rodriguez: 'Marisol Rodríguez',
            alexander_guarin: 'Alexander Guarín',
        },
    },
    LIBERAL: {
        nombre: 'Partido Liberal',
        color: '#dc2626',
        candidatos: ['adriana_vargas', 'miguel_cifuentes', 'luis_loaiza'],
        candidatosNombres: {
            adriana_vargas: 'Adriana Vargas',
            miguel_cifuentes: 'Miguel Cifuentes',
            luis_loaiza: 'Luis Loaiza',
        },
    },
};

export const COLUMNAS_VOTOS_PARTIDO = {
    CR: 'votos_partido_cr',
    U: 'votos_partido_u',
    LIBERAL: 'votos_partido_liberal',
};

export const mockData = [
    // ======= INÍRIDA (capital) =======
    {
        id: 1, cod_departamento: 94, cod_municipio: 94001, zona: 'URBANA', cod_puesto: 1, cod_divipole: 94001001,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'I.E. CUSTODIO GARCÍA ROVIRA',
        latitud: 3.8653, longitud: -67.9239, mesas: 12, mujeres: 3200, hombres: 2800, total_potencial: 6000,
        votos_en_blanco: 85, no_marcados: 32, nulos: 28,
        votos_partido_cr_total: 980, carlos_cuenca: 520, norela: 280, hector_perez: 180,
        votos_partido_u_total: 750, anatolio_hernandez: 380, marisol_rodriguez: 220, alexander_guarin: 150,
        votos_partido_liberal_total: 620, adriana_vargas: 310, miguel_cifuentes: 190, luis_loaiza: 120,
    },
    {
        id: 2, cod_departamento: 94, cod_municipio: 94001, zona: 'URBANA', cod_puesto: 2, cod_divipole: 94001002,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'ESCUELA NORMAL SUPERIOR',
        latitud: 3.8680, longitud: -67.9210, mesas: 10, mujeres: 2600, hombres: 2400, total_potencial: 5000,
        votos_en_blanco: 72, no_marcados: 28, nulos: 22,
        votos_partido_cr_total: 820, carlos_cuenca: 430, norela: 240, hector_perez: 150,
        votos_partido_u_total: 690, anatolio_hernandez: 350, marisol_rodriguez: 200, alexander_guarin: 140,
        votos_partido_liberal_total: 540, adriana_vargas: 270, miguel_cifuentes: 160, luis_loaiza: 110,
    },
    {
        id: 3, cod_departamento: 94, cod_municipio: 94001, zona: 'URBANA', cod_puesto: 3, cod_divipole: 94001003,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'COLEGIO INTEGRADO LLERAS CAMARGO',
        latitud: 3.8620, longitud: -67.9280, mesas: 8, mujeres: 2100, hombres: 1900, total_potencial: 4000,
        votos_en_blanco: 58, no_marcados: 25, nulos: 18,
        votos_partido_cr_total: 680, carlos_cuenca: 360, norela: 190, hector_perez: 130,
        votos_partido_u_total: 520, anatolio_hernandez: 260, marisol_rodriguez: 160, alexander_guarin: 100,
        votos_partido_liberal_total: 430, adriana_vargas: 210, miguel_cifuentes: 130, luis_loaiza: 90,
    },
    {
        id: 4, cod_departamento: 94, cod_municipio: 94001, zona: 'RURAL', cod_puesto: 4, cod_divipole: 94001004,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'COMUNIDAD SABANITA',
        latitud: 3.8450, longitud: -67.9400, mesas: 3, mujeres: 480, hombres: 420, total_potencial: 900,
        votos_en_blanco: 15, no_marcados: 8, nulos: 5,
        votos_partido_cr_total: 180, carlos_cuenca: 95, norela: 50, hector_perez: 35,
        votos_partido_u_total: 140, anatolio_hernandez: 70, marisol_rodriguez: 42, alexander_guarin: 28,
        votos_partido_liberal_total: 110, adriana_vargas: 55, miguel_cifuentes: 33, luis_loaiza: 22,
    },
    // ======= BARRANCO MINAS =======
    {
        id: 5, cod_departamento: 94, cod_municipio: 94343, zona: 'URBANA', cod_puesto: 5, cod_divipole: 94343001,
        departamento: 'GUAINIA', municipio: 'BARRANCO MINAS', nombre_puesto: 'PUESTO CENTRAL BARRANCO MINAS',
        latitud: 3.4880, longitud: -69.1860, mesas: 4, mujeres: 950, hombres: 870, total_potencial: 1820,
        votos_en_blanco: 28, no_marcados: 12, nulos: 9,
        votos_partido_cr_total: 320, carlos_cuenca: 170, norela: 90, hector_perez: 60,
        votos_partido_u_total: 260, anatolio_hernandez: 130, marisol_rodriguez: 80, alexander_guarin: 50,
        votos_partido_liberal_total: 210, adriana_vargas: 105, miguel_cifuentes: 65, luis_loaiza: 40,
    },
    {
        id: 6, cod_departamento: 94, cod_municipio: 94343, zona: 'RURAL', cod_puesto: 6, cod_divipole: 94343002,
        departamento: 'GUAINIA', municipio: 'BARRANCO MINAS', nombre_puesto: 'COMUNIDAD REMANSO',
        latitud: 3.5100, longitud: -69.2100, mesas: 2, mujeres: 320, hombres: 290, total_potencial: 610,
        votos_en_blanco: 10, no_marcados: 5, nulos: 3,
        votos_partido_cr_total: 105, carlos_cuenca: 55, norela: 30, hector_perez: 20,
        votos_partido_u_total: 85, anatolio_hernandez: 42, marisol_rodriguez: 26, alexander_guarin: 17,
        votos_partido_liberal_total: 70, adriana_vargas: 35, miguel_cifuentes: 21, luis_loaiza: 14,
    },
    // ======= MAPIRIPANA =======
    {
        id: 7, cod_departamento: 94, cod_municipio: 94663, zona: 'URBANA', cod_puesto: 7, cod_divipole: 94663001,
        departamento: 'GUAINIA', municipio: 'MAPIRIPANA', nombre_puesto: 'PUESTO CENTRAL MAPIRIPANA',
        latitud: 2.8930, longitud: -67.8340, mesas: 3, mujeres: 680, hombres: 620, total_potencial: 1300,
        votos_en_blanco: 20, no_marcados: 8, nulos: 6,
        votos_partido_cr_total: 230, carlos_cuenca: 120, norela: 65, hector_perez: 45,
        votos_partido_u_total: 185, anatolio_hernandez: 92, marisol_rodriguez: 56, alexander_guarin: 37,
        votos_partido_liberal_total: 150, adriana_vargas: 75, miguel_cifuentes: 45, luis_loaiza: 30,
    },
    {
        id: 8, cod_departamento: 94, cod_municipio: 94663, zona: 'RURAL', cod_puesto: 8, cod_divipole: 94663002,
        departamento: 'GUAINIA', municipio: 'MAPIRIPANA', nombre_puesto: 'COMUNIDAD PIEDRA ALTA',
        latitud: 2.8700, longitud: -67.8600, mesas: 1, mujeres: 210, hombres: 190, total_potencial: 400,
        votos_en_blanco: 7, no_marcados: 3, nulos: 2,
        votos_partido_cr_total: 72, carlos_cuenca: 38, norela: 20, hector_perez: 14,
        votos_partido_u_total: 58, anatolio_hernandez: 29, marisol_rodriguez: 18, alexander_guarin: 11,
        votos_partido_liberal_total: 48, adriana_vargas: 24, miguel_cifuentes: 14, luis_loaiza: 10,
    },
    // ======= SAN FELIPE =======
    {
        id: 9, cod_departamento: 94, cod_municipio: 94883, zona: 'URBANA', cod_puesto: 9, cod_divipole: 94883001,
        departamento: 'GUAINIA', municipio: 'SAN FELIPE', nombre_puesto: 'PUESTO CENTRAL SAN FELIPE',
        latitud: 1.9230, longitud: -67.0640, mesas: 2, mujeres: 420, hombres: 380, total_potencial: 800,
        votos_en_blanco: 12, no_marcados: 5, nulos: 4,
        votos_partido_cr_total: 140, carlos_cuenca: 74, norela: 40, hector_perez: 26,
        votos_partido_u_total: 110, anatolio_hernandez: 55, marisol_rodriguez: 33, alexander_guarin: 22,
        votos_partido_liberal_total: 92, adriana_vargas: 46, miguel_cifuentes: 28, luis_loaiza: 18,
    },
    {
        id: 10, cod_departamento: 94, cod_municipio: 94883, zona: 'RURAL', cod_puesto: 10, cod_divipole: 94883002,
        departamento: 'GUAINIA', municipio: 'SAN FELIPE', nombre_puesto: 'COMUNIDAD CAMPO ALEGRE',
        latitud: 1.9500, longitud: -67.0900, mesas: 1, mujeres: 180, hombres: 160, total_potencial: 340,
        votos_en_blanco: 5, no_marcados: 2, nulos: 2,
        votos_partido_cr_total: 60, carlos_cuenca: 32, norela: 17, hector_perez: 11,
        votos_partido_u_total: 48, anatolio_hernandez: 24, marisol_rodriguez: 15, alexander_guarin: 9,
        votos_partido_liberal_total: 40, adriana_vargas: 20, miguel_cifuentes: 12, luis_loaiza: 8,
    },
    // ======= PUERTO COLOMBIA =======
    {
        id: 11, cod_departamento: 94, cod_municipio: 94884, zona: 'URBANA', cod_puesto: 11, cod_divipole: 94884001,
        departamento: 'GUAINIA', municipio: 'PUERTO COLOMBIA', nombre_puesto: 'PUESTO CENTRAL PUERTO COLOMBIA',
        latitud: 2.4960, longitud: -67.3270, mesas: 2, mujeres: 380, hombres: 340, total_potencial: 720,
        votos_en_blanco: 11, no_marcados: 4, nulos: 3,
        votos_partido_cr_total: 125, carlos_cuenca: 66, norela: 35, hector_perez: 24,
        votos_partido_u_total: 100, anatolio_hernandez: 50, marisol_rodriguez: 30, alexander_guarin: 20,
        votos_partido_liberal_total: 82, adriana_vargas: 41, miguel_cifuentes: 25, luis_loaiza: 16,
    },
    {
        id: 12, cod_departamento: 94, cod_municipio: 94884, zona: 'RURAL', cod_puesto: 12, cod_divipole: 94884002,
        departamento: 'GUAINIA', municipio: 'PUERTO COLOMBIA', nombre_puesto: 'COMUNIDAD SEJAL',
        latitud: 2.5200, longitud: -67.3500, mesas: 1, mujeres: 160, hombres: 140, total_potencial: 300,
        votos_en_blanco: 5, no_marcados: 2, nulos: 1,
        votos_partido_cr_total: 52, carlos_cuenca: 28, norela: 14, hector_perez: 10,
        votos_partido_u_total: 42, anatolio_hernandez: 21, marisol_rodriguez: 13, alexander_guarin: 8,
        votos_partido_liberal_total: 35, adriana_vargas: 18, miguel_cifuentes: 10, luis_loaiza: 7,
    },
    // ======= LA GUADALUPE =======
    {
        id: 13, cod_departamento: 94, cod_municipio: 94885, zona: 'URBANA', cod_puesto: 13, cod_divipole: 94885001,
        departamento: 'GUAINIA', municipio: 'LA GUADALUPE', nombre_puesto: 'PUESTO CENTRAL LA GUADALUPE',
        latitud: 2.5600, longitud: -69.1900, mesas: 1, mujeres: 220, hombres: 200, total_potencial: 420,
        votos_en_blanco: 7, no_marcados: 3, nulos: 2,
        votos_partido_cr_total: 75, carlos_cuenca: 40, norela: 21, hector_perez: 14,
        votos_partido_u_total: 60, anatolio_hernandez: 30, marisol_rodriguez: 18, alexander_guarin: 12,
        votos_partido_liberal_total: 50, adriana_vargas: 25, miguel_cifuentes: 15, luis_loaiza: 10,
    },
    // ======= CACAHUAL =======
    {
        id: 14, cod_departamento: 94, cod_municipio: 94886, zona: 'URBANA', cod_puesto: 14, cod_divipole: 94886001,
        departamento: 'GUAINIA', municipio: 'CACAHUAL', nombre_puesto: 'PUESTO CENTRAL CACAHUAL',
        latitud: 3.2800, longitud: -67.6200, mesas: 1, mujeres: 190, hombres: 170, total_potencial: 360,
        votos_en_blanco: 6, no_marcados: 2, nulos: 2,
        votos_partido_cr_total: 65, carlos_cuenca: 34, norela: 18, hector_perez: 13,
        votos_partido_u_total: 52, anatolio_hernandez: 26, marisol_rodriguez: 16, alexander_guarin: 10,
        votos_partido_liberal_total: 42, adriana_vargas: 21, miguel_cifuentes: 13, luis_loaiza: 8,
    },
    // ======= PANA PANA =======
    {
        id: 15, cod_departamento: 94, cod_municipio: 94887, zona: 'URBANA', cod_puesto: 15, cod_divipole: 94887001,
        departamento: 'GUAINIA', municipio: 'PANA PANA', nombre_puesto: 'PUESTO CENTRAL PANA PANA',
        latitud: 2.7000, longitud: -68.3200, mesas: 1, mujeres: 250, hombres: 230, total_potencial: 480,
        votos_en_blanco: 8, no_marcados: 3, nulos: 2,
        votos_partido_cr_total: 85, carlos_cuenca: 45, norela: 24, hector_perez: 16,
        votos_partido_u_total: 68, anatolio_hernandez: 34, marisol_rodriguez: 20, alexander_guarin: 14,
        votos_partido_liberal_total: 55, adriana_vargas: 28, miguel_cifuentes: 16, luis_loaiza: 11,
    },
    {
        id: 16, cod_departamento: 94, cod_municipio: 94887, zona: 'RURAL', cod_puesto: 16, cod_divipole: 94887002,
        departamento: 'GUAINIA', municipio: 'PANA PANA', nombre_puesto: 'COMUNIDAD YURÍ',
        latitud: 2.7200, longitud: -68.3500, mesas: 1, mujeres: 130, hombres: 120, total_potencial: 250,
        votos_en_blanco: 4, no_marcados: 2, nulos: 1,
        votos_partido_cr_total: 44, carlos_cuenca: 23, norela: 13, hector_perez: 8,
        votos_partido_u_total: 35, anatolio_hernandez: 18, marisol_rodriguez: 10, alexander_guarin: 7,
        votos_partido_liberal_total: 29, adriana_vargas: 15, miguel_cifuentes: 9, luis_loaiza: 5,
    },
    // ======= MORICHAL (corregimiento/localidad) =======
    {
        id: 17, cod_departamento: 94, cod_municipio: 94888, zona: 'RURAL', cod_puesto: 17, cod_divipole: 94888001,
        departamento: 'GUAINIA', municipio: 'MORICHAL', nombre_puesto: 'PUESTO CENTRAL MORICHAL',
        latitud: 2.3300, longitud: -69.9500, mesas: 1, mujeres: 170, hombres: 150, total_potencial: 320,
        votos_en_blanco: 5, no_marcados: 2, nulos: 2,
        votos_partido_cr_total: 56, carlos_cuenca: 30, norela: 16, hector_perez: 10,
        votos_partido_u_total: 45, anatolio_hernandez: 22, marisol_rodriguez: 14, alexander_guarin: 9,
        votos_partido_liberal_total: 37, adriana_vargas: 19, miguel_cifuentes: 11, luis_loaiza: 7,
    },
    // ======= Puestos adicionales de INÍRIDA =======
    {
        id: 18, cod_departamento: 94, cod_municipio: 94001, zona: 'URBANA', cod_puesto: 18, cod_divipole: 94001005,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'COLEGIO LUIS CARLOS GALÁN',
        latitud: 3.8710, longitud: -67.9190, mesas: 6, mujeres: 1500, hombres: 1300, total_potencial: 2800,
        votos_en_blanco: 42, no_marcados: 16, nulos: 12,
        votos_partido_cr_total: 480, carlos_cuenca: 255, norela: 135, hector_perez: 90,
        votos_partido_u_total: 380, anatolio_hernandez: 190, marisol_rodriguez: 114, alexander_guarin: 76,
        votos_partido_liberal_total: 310, adriana_vargas: 155, miguel_cifuentes: 93, luis_loaiza: 62,
    },
    {
        id: 19, cod_departamento: 94, cod_municipio: 94001, zona: 'RURAL', cod_puesto: 19, cod_divipole: 94001006,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'COMUNIDAD CARANACOA',
        latitud: 3.8380, longitud: -67.9050, mesas: 2, mujeres: 340, hombres: 310, total_potencial: 650,
        votos_en_blanco: 10, no_marcados: 4, nulos: 3,
        votos_partido_cr_total: 112, carlos_cuenca: 60, norela: 31, hector_perez: 21,
        votos_partido_u_total: 90, anatolio_hernandez: 45, marisol_rodriguez: 27, alexander_guarin: 18,
        votos_partido_liberal_total: 74, adriana_vargas: 37, miguel_cifuentes: 22, luis_loaiza: 15,
    },
    {
        id: 20, cod_departamento: 94, cod_municipio: 94001, zona: 'RURAL', cod_puesto: 20, cod_divipole: 94001007,
        departamento: 'GUAINIA', municipio: 'INÍRIDA', nombre_puesto: 'COMUNIDAD COAYARE',
        latitud: 3.8200, longitud: -67.9500, mesas: 1, mujeres: 210, hombres: 190, total_potencial: 400,
        votos_en_blanco: 6, no_marcados: 3, nulos: 2,
        votos_partido_cr_total: 70, carlos_cuenca: 37, norela: 20, hector_perez: 13,
        votos_partido_u_total: 56, anatolio_hernandez: 28, marisol_rodriguez: 17, alexander_guarin: 11,
        votos_partido_liberal_total: 46, adriana_vargas: 23, miguel_cifuentes: 14, luis_loaiza: 9,
    },
];

/**
 * Obtiene la lista de municipios únicos
 */
export function getMunicipios(data = mockData) {
    return [...new Set(data.map(r => r.municipio))].sort();
}

/**
 * Obtiene los puestos de un municipio específico
 */
export function getPuestosByMunicipio(municipio, data = mockData) {
    return data
        .filter(r => !municipio || r.municipio === municipio)
        .map(r => r.nombre_puesto)
        .sort();
}

/**
 * Obtiene las zonas únicas
 */
export function getZonas(data = mockData) {
    return [...new Set(data.map(r => r.zona))].sort();
}
