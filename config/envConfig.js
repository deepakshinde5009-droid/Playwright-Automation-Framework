import dotenv from 'dotenv';
import XLSX from 'xlsx'


//for selecting Environment

const environment = process.env.TEST_ENV || 'qa';

// Load environment variables from the corresponding .env file based on the selected environment

dotenv.config({ path: `./env/.env.${environment}` });

// Read data from the Excel file

const workbook = XLSX.readFile('./TestData/credentials.xlsx');

// Access the "credentials" sheet from the workbook

const sheet = workbook.Sheets["Credentials"];

// Check if the sheet exists before proceeding

if (!sheet) {
  throw new Error('Sheet "Credentials" not found in the Excel file.');
}

// Convert the sheet data to JSON format

const data=XLSX.utils.sheet_to_json(sheet);

// Find the row in the data that matches the selected environment

const selectedEnv = data.find(
  (row) => String(row.environment).toLowerCase() === environment.toLowerCase()
);

// Check if the selected environment data exists

if (!selectedEnv) {
  throw new Error(`No data found for environment: ${environment}`);
}

// Create an object to hold the environment configuration 
const envConfig = {
  environment,
  baseUrl: selectedEnv.base_url,
  base_URL: selectedEnv.base_url,
  username: selectedEnv.User_name,
  password: selectedEnv.Password,
};
// Export the environment configuration object for use in other parts of the application

export default envConfig;