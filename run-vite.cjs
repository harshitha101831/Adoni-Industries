const { spawn } = require('child_process');
const path = require('path');

const vitePath = path.resolve(__dirname, 'node_modules', '.bin', 'vite.cmd');
console.log('Starting Vite from:', vitePath);

const child = spawn(vitePath, [], {
  stdio: 'inherit',
  shell: true
});

child.on('error', (err) => {
  console.error('Failed to start child process.', err);
});

child.on('exit', (code) => {
  console.log(`Child process exited with code ${code}`);
});
