import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const serverPath = join(__dirname, 'server', 'index.ts');

// Use npx to run tsx, which will work even in workspace setups
const proc = spawn('npx', ['--yes', 'tsx', 'watch', serverPath], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

proc.on('exit', (code) => {
  process.exit(code || 0);
});

