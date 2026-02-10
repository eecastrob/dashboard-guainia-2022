import * as XLSX from 'xlsx';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const excelPath = path.resolve(__dirname, '../BD GUAINIA-CNE (1).xlsx');

console.log('Available keys in XLSX:', Object.keys(XLSX));

try {
    // If readFile is missing, try fs + read
    if (typeof XLSX.readFile !== 'function') {
        console.log('XLSX.readFile is missing. Trying fs.readFileSync + XLSX.read');
        const buf = fs.readFileSync(excelPath);
        const workbook = XLSX.read(buf, { type: 'buffer' });
        processWorkbook(workbook);
    } else {
        const workbook = XLSX.readFile(excelPath);
        processWorkbook(workbook);
    }

} catch (error) {
    console.error('Error reading Excel file:', error);
}

function processWorkbook(workbook) {
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Get headers (first row)
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    if (data.length > 0) {
        console.log('Headers:', JSON.stringify(data[0]));
        if (data.length > 1) {
            console.log('First Data Row:', JSON.stringify(data[1]));
        }
    } else {
        console.log('File is empty.');
    }
}
