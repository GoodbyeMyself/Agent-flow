import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Flow } from './flow/flow.js';
import { startDemo } from './flow/flowdemo.js';
import './flow.css';

const panels = [
  ['thought', '思考流', 'THOUGHT STREAM'],
  ['lanes', '工具通道', 'TOOL LANES'],
  ['core', '模型核心', 'MODEL CORE'],
  ['matrix', '检查矩阵', 'CHECK MATRIX'],
];

function Dashboard() {
  return (
    <section className="fl-dash" aria-label="数据仪表">
      {panels.map(([id, label, subtitle]) => (
        <section key={id} className="fl-pn" aria-labelledby={'fd-' + id + '-t'}>
          <div className="fl-ph">
            <b id={'fd-' + id + '-t'}>{label}</b>
            <span lang="en">{subtitle}</span>
            <em id={'fd-' + id + '-n'} />
          </div>
          <canvas id={'fd-' + id} aria-label={label} />
        </section>
      ))}
    </section>
  );
}

function App() {
  const root = useRef(null);
  const engine = useRef(null);
  const [auto, setAuto] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let flow;
    let stopDemo;
    try {
      flow = new Flow(root.current, false);
      stopDemo = startDemo(flow);
      flow.slow();
      engine.current = flow;
    } catch (cause) {
      flow?.dispose();
      console.error('Kiteline Flow could not start', cause);
      setError(true);
      return;
    }
    return () => {
      stopDemo();
      flow.dispose();
      engine.current = null;
    };
  }, []);

  function toggleAuto() {
    const next = !auto;
    setAuto(next);
    engine.current?.setAuto(next);
  }

  return (
    <div ref={root}>
      <header className="fl-hud" aria-label="会话统计">
        <div className="fl-hud-l" id="flow-hud-l" />
        <button id="flow-auto" type="button" className="fl-auto fl-tool" aria-pressed={auto} onClick={toggleAuto} disabled={error}>
          <i aria-hidden="true" />自动运镜
        </button>
      </header>
      <main className="fl-stage" aria-label="会话数据流">
        <canvas id="flow-scene" aria-label="会话输入、工具调用与产出的连线图" />
        <div className="fl-title" id="flow-title" />
        <div className="fl-callout" id="flow-callout" hidden />
        {error && <p className="fl-error" role="alert">无法启动绘图。请使用支持 WebGL 2 的浏览器并启用硬件加速。</p>}
        <div className="fl-tools">
          <button id="flow-home" type="button" className="fl-tool" onClick={() => engine.current?.resetView()} disabled={error}>全景</button>
        </div>
      </main>
      <Dashboard />
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode><App /></StrictMode>,
);
