// Test if we can import schema from root
import * as schema from './schema.ts';
console.log('Schema imported successfully!');
console.log('Available exports:', Object.keys(schema).slice(0, 5));

