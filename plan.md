# Terminal Agent Launcher — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task.

**Goal:** 像素角色终端启动页 — 点小人 → 对话 + 启动 Windows Terminal。

**Architecture:** `index.html`(前端) ↔ `server.js`(Node桥接) ↔ `wt.exe`(Windows Terminal)。HTML 负责展示和交互，server 负责调系统命令。

**Tech Stack:** HTML + CSS + Vanilla JS + Canvas 2D + Node.js HTTP + child_process

**Source spec:** `DESIGN.md`

---

## 完成状态

- [x] Task 1: HTML 骨架 & CSS 布局
- [x] Task 2: Canvas 像素渲染
- [x] Task 3: 三角色像素数据（含 chibi 比例修正）
- [x] Task 4: 点击交互 & 对话框
- [x] Task 5: 动画打磨
- [ ] Task 6: 终端启动功能（← 当前）
- [ ] Task 7: README

---

### Task 6: 终端启动功能

**Files:**
- Create: `server.js`
- Modify: `index.html`

#### Step 1: 创建 Node.js 桥接服务器

```js
// server.js — 微型 HTTP 服务器，桥接浏览器和 Windows Terminal
const http = require('http');
const { spawn } = require('child_process');

const PORT = 3456;
const WT = 'C:\\Users\\16036\\AppData\\Local\\Microsoft\\WindowsApps\\wt.exe';

// 角色 → 工作目录映射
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
    res.writeHead(400);
    return res.end(JSON.stringify({ error: 'unknown role: ' + role }));
  }

  try {
    spawn(WT, ['-d', dir], { detached: true, stdio: 'ignore' }).unref();
    console.log(`[${new Date().toLocaleTimeString()}] Launched: ${role} → ${dir}`);
    res.writeHead(200);
    res.end(JSON.stringify({ ok: true, role, dir }));
  } catch (err) {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Terminal Agent server running on http://localhost:${PORT}`);
  console.log('Roles:', Object.keys(WORK_DIRS).join(', '));
});
```

#### Step 2: HTML 对话框添加「启动终端」按钮

在 `index.html` 的 `.dialog` div 中，`#dialog-text` 后面加：

```html
<button id="dialog-launch" class="launch-btn">启动终端</button>
```

CSS:
```css
.launch-btn {
  display: block;
  margin: 12px auto 0;
  padding: 8px 20px;
  border: 1px solid rgba(255,255,255,0.2);
  border-radius: 8px;
  background: rgba(255,255,255,0.08);
  color: #e0e0e0;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
  font-family: inherit;
}
.launch-btn:hover {
  background: rgba(255,255,255,0.16);
  border-color: rgba(255,255,255,0.4);
}
```

#### Step 3: JS 实现启动逻辑

```js
const launchBtn = document.getElementById('dialog-launch');
const SERVER_URL = 'http://localhost:3456';

launchBtn.addEventListener('click', async (e) => {
  e.stopPropagation();
  if (!activeRole) return;
  
  launchBtn.textContent = '启动中...';
  launchBtn.disabled = true;
  
  try {
    const res = await fetch(`${SERVER_URL}/launch/${activeRole}`);
    if (res.ok) {
      launchBtn.textContent = '已启动 ✓';
      setTimeout(() => { launchBtn.textContent = '启动终端'; launchBtn.disabled = false; }, 2000);
    } else {
      throw new Error('server error');
    }
  } catch (err) {
    launchBtn.textContent = '服务未运行，请先运行 node server.js';
    launchBtn.disabled = false;
  }
});

// 更新 showDialog，同时重置按钮样式和边框色
```

#### Step 4: 更新 dialog 的 showDialog 逻辑

在 `showDialog` 中添加：
```js
launchBtn.textContent = '启动终端';
launchBtn.disabled = false;
launchBtn.style.borderColor = data.color + '66';
```

#### Step 5: 浏览器验证

1. 终端运行 `node server.js`（看到 "server running" 日志）
2. 打开 `index.html`
3. 点角色 → 出对话框 → 点「启动终端」→ Windows Terminal 在新窗口/标签打开到指定目录
4. 关掉 server 再点 → 看到"服务未运行"提示
5. 重新跑 server → 又能启动

#### Step 6: Commit

```bash
git add index.html server.js plan.md DESIGN.md steps.md devLog.md
git commit -m "功能: 点小人启动 Windows Terminal → 指定目录"
```

---

### Task 7: README

见 DESIGN.md 文件结构，简要说明项目用法。

---

## 后续版本 (V2)

| 任务 | 说明 |
|---|---|
| 换 PNG 素材 | 用户从 Square Face Generator / AI 生成像素图，替换 Canvas |
| 像素字体 | 引入像素风字体（如 Press Start 2P）|
| 粒子背景 | Canvas 粒子/扫描线 CRT 特效 |
| 角色状态 | 点击后切换「工作中」状态，localStorage 持久化 |
