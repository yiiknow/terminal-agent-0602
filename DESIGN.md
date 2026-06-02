# Terminal Agent Launcher — 设计文档

## 项目概述

把 Windows Terminal 的不同 Claude Code 会话"拟人化"包装。页面展示 3 个像素风角色小人，点击弹出对话框 +「启动终端」按钮，点击后自动打开 Windows Terminal 并定位到对应项目目录。

## 版本规划

### V1 — MVP（当前）

- [x] Canvas 手绘 3 个像素小人（12×16 格）
- [x] 点击弹出对话框 + 角色台词
- [x] 呼吸浮动动画 + hover 光晕
- [x] 对话框背景毛玻璃 + 渐入动画
- [ ] 点击「启动终端」→ 打开 Windows Terminal 到指定目录
- [ ] 微型 Node.js 本地服务器（桥接浏览器和系统终端）

### V2 — 视觉增强

- [ ] 替换 Canvas 手绘为 PNG 素材（Square Face Generator / AI 生成）
- [ ] 像素风格字体
- [ ] 粒子/扫描线背景特效
- [ ] 角色状态切换（待机 ↔ 工作中），刷新保持状态（localStorage）

## 角色设计

| 角色 | 主色 | 特征 | 终端目录 | 开场白 |
|---|---|---|---|---|
| 📄 专利撰写 | 蓝 #7eb8ff | 蓝帽子 + 安静 | `~/Desktop/` | "来写专利吧～今天又有新想法要保护！" |
| 🚀 项目开发 | 红 #ff6b6b | 红帽 + 耳机 | `~/Desktop/withcc/` | "代码时间！bug 都交给我～" |
| 🎮 摸鱼时间 | 黄 #ffd93d | 爆炸头 + 眯眼 | `~/Desktop/` | "嘘...让我再摸五分钟..." |

像素规格：12×16 格，Canvas 2D 绘制，10x 放大 → 120×160px。

## Chibi 像素比例规则

```
row  0-2: 帽子/头发
row  3-4: 额头（必须留白！）
row  5-6: 眼睛（脸正中间，2px 深色豆豆眼，左右各 2px 间距 2px）
row  7:   腮红 + 嘴
row  8:   下巴
row  9-15: 身体
```

- 不要眼白（小尺寸下 = 恐怖谷）
- 不用纯黑描边

## 技术方案

| 层 | 技术 |
|---|---|
| 页面 | 单文件 HTML + CSS + Vanilla JS |
| 像素渲染 | Canvas 2D + `image-rendering: pixelated` |
| 终端桥接 | Node.js HTTP 服务器（localhost:3456）+ `child_process.spawn('wt.exe')` |
| 依赖 | Node.js（系统已装 v22），无 npm 包 |

## 文件结构

```
terminal-agent-0602/
├── DESIGN.md      ← 本文档
├── plan.md        ← 实现计划
├── steps.md       ← 开发步骤
├── devLog.md      ← 开发日志
├── index.html     ← 前端页面
├── server.js      ← Node 桥接服务器
└── README.md
```
