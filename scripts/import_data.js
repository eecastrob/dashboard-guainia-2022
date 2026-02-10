import { createClient } from '@supabase/supabase-js';
import * as XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';

// Load environment variables
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '../.env.local') }); // Try .env.local first
if (!process.env.VITE_SUPABASE_URL) {
    dotenv.config({ path: path.join(__dirname, '../.env') });
}

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY; // Or SERVICE_ROLE_KEY if RLS policies require it for write access

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase URL or Key in .env file');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

const excelPath = path.resolve(__dirname, '../BD GUAINIA-CNE (1).xlsx');

async function importData() {
    try {
        console.log('Reading Excel file...');
        let workbook;
        if (typeof XLSX.readFile !== 'function') {
            const buf = fs.readFileSync(excelPath);
            workbook = XLSX.read(buf, { type: 'buffer' });
        } else {
            workbook = XLSX.readFile(excelPath);
        }

        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const data = XLSX.utils.sheet_to_json(worksheet);

        console.log(`Found ${data.length} rows.`);

        const records = data.map(row => {
            // Parse lat/long from "UBICACION GPS"
            // Expected format: "lat, long" or similar
            let lat = null;
            let long = null;
            if (row['UBICACION GPS']) {
                const parts = String(row['UBICACION GPS']).split(',').map(s => s.trim());
                if (parts.length >= 2) {
                    lat = parseFloat(parts[0]);
                    long = parseFloat(parts[1]);
                }
            }

            return {
                cod_departamento: row['COD DEPARTAMENTO'],
                cod_municipio: row['COD MUNICIPIO'],
                zona: row['ZONA'],
                cod_puesto: row['COD PUESTO'],
                cod_divipole: row['COD DIVIPOLE'],
                departamento: row['DEPARTAMENTO'],
                municipio: row['MUNICIPIO'],
                nombre_puesto: row['NOMBRE DEL PUESTO'],
                lat: lat,
                long: long,
                mesas: row['MESAS'],
                mujeres: row['MUJERES'],
                hombres: row['HOMBRES'],
                total_potencial: row['TOTAL POTENCIAL'],
                votos_en_blanco: row['VOTOS EN BLANCO'],
                no_marcados: row['NO MARCADOS '], // Note the space in header if present
                nulos: row['NULOS'],
                votos_partido_cr: row['VOTOS POR PARTIDO CR'],
                carlos_cuenca: row['CARLOS CUENCA'],
                norela: row['NORELA'],
                hector_perez: row['HECTOR PEREZ'],
                votos_partido_u: row['VOTOS POR PARTIDO U'],
                anatolio_hernandez: row['ANATOLIO HERNANDEZ'],
                marisol_rodriguez: row['MARISOL RODRIGUEZ'],
                alexander_guarin: row['ALEXANDER GUARIN'],
                votos_partido_liberal: row['VOTOS POR PARTIDO LIBERAL'],
                adriana_vargas: row['ADRIANA VARGAS'],
                miguel_cifuentes: row['MIGUEL CIFUENTES'],
                luis_loaiza: row['LUIS LOAIZA']
            };
        });

        // Delete existing records to prevent duplicates
        const { error: deleteError } = await supabase
            .from('election_results_2022')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000'); // Hack to delete all rows

        if (deleteError) {
            console.error('Error deleting old records:', deleteError);
            return;
        }
        console.log('Old records deleted.');

        // Batch insert
        const BATCH_SIZE = 100;
        for (let i = 0; i < records.length; i += BATCH_SIZE) {
            const batch = records.slice(i, i + BATCH_SIZE);
            const { error } = await supabase
                .from('election_results_2022')
                .insert(batch);

            if (error) {
                console.error(`Error inserting batch ${i}:`, error);
            } else {
                console.log(`Inserted batch ${i} to ${Math.min(i + BATCH_SIZE, records.length)}`);
            }
        }

        console.log('Import completed.');

    } catch (error) {
        console.error('Import failed:', error);
    }
}

importData();
