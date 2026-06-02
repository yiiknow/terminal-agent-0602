# 开发日志

## 2026-06-02 — 项目初始化

- 创建项目文件夹 `terminal-agent-0602`
- 完成 DESIGN.md、plan.md、steps.md
- 用 Visual Companion 做像素角色设计预览
- 实现 Canvas 像素渲染 + 点击对话交互

## 踩坑记录

### 像素渲染
- CSS box-shadow 画像素 → 1px 点太小看不清
- CSS grid div 大像素 → 角色画太丑
- 最终方案：Canvas 2D + `image-rendering: pixelated`，10x 放大

### 像素画法
- 眼睛位置错误（row 3-4，贴帽子下面）= 恐怖谷
- 修正：眼睛放 row 5-6（脸正中间），额头 row 3-4 留白
- 不用眼白，纯深色豆豆眼（小尺寸下眼白 = 瞪眼惊吓）
- 归结成文档 `Desktop/实习日志/像素风格.md`

### 终端启动
- 浏览器不能直接调系统命令（安全沙箱）
- 解决：Node.js 微型 HTTP 服务器（localhost:3456）+ child_process.spawn('wt.exe')
- 启动流程：点小人 → 对话框 → 点「启动终端」→ fetch → server → wt.exe → Windows Terminal 打开

## 2026-06-02 晚 — 终端启动功能完成

- [x] 创建 server.js（Node 桥接，监听 :3456）
- [x] index.html 对话框加「启动终端」按钮
- [x] 点按钮 → fetch /launch/:role → server spawn wt.exe
- [x] server 未运行时显示提示「请先运行 node server.js」
- [x] 更新 DESIGN.md / plan.md / steps.md 反映当前状态
- MVP 功能完成！