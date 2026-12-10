# Agent-flow

智能体运行  血缘特效

从 [Kiteline](https://github.com/GoodbyeMyself/kiteline) 的数据流页面提取的独立 React + Vite 演示。页面直接使用原仓库的模拟会话和工具事件。初始事件会铺出线束，持续生成的新事件会点亮路径并更新四个仪表。演示无需启动 Kiteline 或配置 API。

## 效果预览

![Agent-flow 数据流大屏预览，展示会话连线、流动光点和四个实时仪表](./assets/flowdemo-preview.png)

## 运行

需要 Node.js 20.19+（20.x）或 22.12+。

```powershell
git clone https://github.com/GoodbyeMyself/Agent-flow.git
cd Agent-flow
npm ci
npm run dev
```

打开终端显示的地址，默认是 `http://localhost:5173/`。

```powershell
npm run build
npm run preview
```

生产构建输出到 `dist/`，可通过任意静态 HTTP 服务访问。

## 交互

- 左键拖动平移，滚轮缩放。开启自动运镜后可用右键拖动旋转。
- 点卡片高亮经过它的连线，并查看最近的调用。双击画布或点「全景」回到全景。
- 页面打开时默认显示正视全景。右上角的「自动运镜」开启后切换会话特写和全景，关闭时立即回到正视全景。窄屏底部可横滑查看四个仪表。

## 代码

- `src/main.jsx`：React 页面、仪表容器和交互按钮。
- `src/flow/flow.js`：Three.js 卡片、曲线、光点和运镜。
- `src/flow/flowdash.js`：四个 Canvas 2D 仪表。
- `src/flow/flowdata.js`、`src/flow/flowdemo.js`：事件分类、统计和原仓库演示数据。

提取自本地 Kiteline 仓库提交 `6b7ff5c` 的 `Resources/world/`。Kiteline 许可见 `LICENSE`，Three.js 许可见 `src/vendor/LICENSE`。
