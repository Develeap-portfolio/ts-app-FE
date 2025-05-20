// Cross-platform script to set NODE_ENV and start webpack-dev-server
process.env.NODE_ENV = 'development';
require('child_process').spawn(
  'npx',
  ['webpack', 'serve', '--mode', 'development'],
  { stdio: 'inherit', shell: true }
);