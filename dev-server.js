import { spawn } from 'child_process';

const args = process.argv.slice(2);
const forwardedArgs = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--host') {
    continue;
  }
  if (arg.startsWith('--host=')) {
    continue;
  }
  forwardedArgs.push(arg);
}

// Ensure --hostname and --port are configured if not explicitly present
if (!forwardedArgs.includes('--hostname') && !forwardedArgs.includes('-H')) {
  forwardedArgs.push('--hostname', '0.0.0.0');
}
if (!forwardedArgs.includes('--port') && !forwardedArgs.includes('-p')) {
  forwardedArgs.push('--port', '3000');
}

console.log('[Dev-Server Wrapper] Starting Next.js dev with args:', forwardedArgs);

const child = spawn('npx', ['next', 'dev', ...forwardedArgs], {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    PORT: '3000'
  }
});

child.on('close', (code) => {
  process.exit(code || 0);
});
