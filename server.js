// Terminal Agent Launcher — Node.js 桥接服务器
// 运行: node server.js
// 作用: 接收浏览器请求，打开 Windows Terminal 到指定目录

const http = require('http');
const { spawn } = require('child_process');

const PORT = 3456;
const WT = 'C:\\Users\\16036\\AppData\\Local\\Microsoft\\WindowsApps\\wt.exe';

const WORK_DIRS = {
  patent: 'C:\\Users\\16036\\Desktop',
  project: 'C:\\Users\\16036\\Desktop\\withcc',
  slacker: 'C:\\Users\\16036\\Desktop',
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  const role = req.url.replace('/launch/', '').replace('/', '');
  const dir = WORK_DIRS[role];

  if (!dir) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'unknown role: ' + role }));
  }

  try {
    const child = spawn(WT, ['-d', dir], { detached: true, stdio: 'ignore' });
    child.unref();
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] Launched: ${role} → ${dir}`);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, role, dir }));
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: err.message }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Terminal Agent server → http://localhost:${PORT}`);
  console.log('Available roles: ' + Object.keys(WORK_DIRS).join(', '));
  console.log('Keep this window open, then open index.html');
});
