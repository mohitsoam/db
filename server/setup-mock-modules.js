import { mkdir, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const mockModulesPath = join(__dirname, 'node_modules', '@karakeep', 'shared', 'types');
const sharedPackagePath = join(__dirname, 'node_modules', '@karakeep', 'shared');

// Create directory structure
await mkdir(mockModulesPath, { recursive: true });
await mkdir(sharedPackagePath, { recursive: true });

// Create BookmarkTypes mock
const bookmarksContent = `// Mock for @karakeep/shared/types/bookmarks
export enum BookmarkTypes {
  LINK = "link",
  TEXT = "text",
  ASSET = "asset",
}
`;

await writeFile(join(mockModulesPath, 'bookmarks.ts'), bookmarksContent);
await writeFile(join(mockModulesPath, 'package.json'), JSON.stringify({
  "name": "@karakeep/shared/types",
  "version": "1.0.0",
  "type": "module",
  "main": "bookmarks.ts",
  "types": "bookmarks.ts"
}, null, 2));

await writeFile(join(sharedPackagePath, 'package.json'), JSON.stringify({
  "name": "@karakeep/shared",
  "version": "1.0.0",
  "type": "module",
  "exports": {
    "./types/bookmarks": "./types/bookmarks.ts"
  }
}, null, 2));

console.log('Mock modules created successfully!');

