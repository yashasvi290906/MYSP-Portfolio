'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { ARCH_DATA } from '@/data/portfolio';
import { useTheme } from './ThemeProvider';

type ProjectKey = keyof typeof ARCH_DATA;

interface ArchitectureTheaterProps {
  projectId: ProjectKey;
}

export function ArchitectureTheater({ projectId }: ArchitectureTheaterProps) {
  const { theme, reducedMotion } = useTheme();
  const isDark = theme === 'dark';

  const proj = ARCH_DATA[projectId];
  const branchNames = Object.keys(proj.branches);
  const [branch, setBranch] = useState<string>(branchNames[0]);
  const [stepIdx, setStepIdx] = useState<number>(-1);
  const [playing, setPlaying] = useState<boolean>(false);
  const [speedMs, setSpeedMs] = useState<number>(950);
  const [inspectedIdx, setInspectedIdx] = useState<number | null>(null);

  const edgeRefs = useRef<(SVGPathElement | null)[]>([]);
  const cometRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [edgeLabelPos, setEdgeLabelPos] = useState<{ x: number; y: number; text: string } | null>(null);
  const [cometVisible, setCometVisible] = useState(false);

  const steps = proj.branches[branch] || proj.branches[branchNames[0]];
  const activeStep = stepIdx >= 0 ? steps[stepIdx] : null;
  const visitedNodes = new Set(steps.slice(0, stepIdx + 1).map((s) => s.node));
  const visitedEdges = new Set(
    steps
      .slice(0, stepIdx + 1)
      .map((s) => s.edge)
      .filter((e): e is number => e !== null)
  );

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [playing, speedMs, steps.length]);

  useEffect(() => {
    if (activeStep) setInspectedIdx(activeStep.node);
  }, [activeStep]);

  useEffect(() => {
    let raf = 0;
    if (!activeStep || activeStep.edge === null) {
      setCometVisible(false);
      setEdgeLabelPos(null);
      return;
    }

    const path = edgeRefs.current[activeStep.edge];
    if (!path) return;
    const totalLen = path.getTotalLength();

    if (activeStep.label && totalLen > 48) {
      const mid = path.getPointAtLength(totalLen / 2);
      setEdgeLabelPos({ x: mid.x, y: mid.y - 18, text: activeStep.label });
    } else {
      setEdgeLabelPos(null);
    }

    setCometVisible(true);
    if (reducedMotion) {
      const end = path.getPointAtLength(totalLen);
      cometRefs.current.forEach((c) => {
        if (c) {
          c.setAttribute('cx', String(end.x));
          c.setAttribute('cy', String(end.y));
        }
      });
      return;
    }

    const dur = Math.min(650, speedMs * 0.7);
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      cometRefs.current.forEach((c, idx) => {
        if (!c) return;
        const pt = path.getPointAtLength(totalLen * Math.max(0, p - idx * 0.06));
        c.setAttribute('cx', String(pt.x));
        c.setAttribute('cy', String(pt.y));
      });
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeStep, speedMs, reducedMotion, projectId]);

  const inspectedNode = inspectedIdx !== null ? proj.nodes[inspectedIdx] : null;
  const activeEdgeMeta =
    activeStep && activeStep.edge !== null ? proj.edges[activeStep.edge] : null;

  // ── Theme-aware colour tokens ──────────────────────────────────────────────
  // Dark mode: deep dark surface, amber/cyan accents
  // Light mode: clean warm-white surface, burnt-amber/teal accents
  const tk = isDark
    ? {
        // wrapper
        wrapBg: '#141720',
        wrapBorder: 'rgba(242,239,233,0.14)',
        // zone boxes (SVG)
        zoneFill: 'rgba(255,255,255,0.05)',
        zoneStroke: 'rgba(242,239,233,0.14)',
        zoneText: '#7A7872',
        // edges
        edgeDim: 'rgba(242,239,233,0.14)',
        edgeSync: '#E8A63D',   // amber
        edgeAsync: '#5CC8DF',  // cyan
        // nodes
        nodeFill: '#1E222B',
        nodeFillVisited: '#262C38',
        nodeStrokeDim: 'rgba(242,239,233,0.16)',
        nodeTextPrimary: '#F2EFE9',
        nodeTextSub: '#A9A49A',
        nodeActiveSync: '#E8A63D',
        nodeActiveAsync: '#5CC8DF',
        // edge label pill
        pillBg: '#E8A63D',
        pillText: '#0B0C0F',
        // comet
        cometSync: '#E8A63D',
        cometAsync: '#5CC8DF',
        // controls
        ctrlBg: '#1E222B',
        ctrlBorder: 'rgba(242,239,233,0.14)',
        ctrlText: '#F2EFE9',
        ctrlMuted: '#A9A49A',
        playBg: '#E8A63D',
        playText: '#0B0C0F',
        // branch pills
        branchActive: '#E8A63D',
        branchActiveTxt: '#0B0C0F',
        branchInactive: 'rgba(242,239,233,0.06)',
        branchInactiveTxt: '#A9A49A',
        branchInactiveBorder: 'rgba(242,239,233,0.14)',
        // diagram canvas
        canvasBg: '#0D1016',
        canvasBorder: 'rgba(242,239,233,0.10)',
        // step counter badge
        counterBg: '#E8A63D',
        counterText: '#0B0C0F',
        // execution trace panel
        traceBg: '#1A1E28',
        traceBorder: 'rgba(242,239,233,0.10)',
        traceLabel: '#5CC8DF',
        traceRowActive: '#E8A63D',
        traceRowActiveBg: '#25200F',
        traceRowActiveTxt: '#F2EFE9',
        traceRowText: '#D4CFC7',
        traceRowHover: 'rgba(255,255,255,0.05)',
        // inspector panel
        inspectorBg: '#1A1E28',
        inspectorBorder: 'rgba(242,239,233,0.10)',
        inspectorLabel: '#5CC8DF',
        inspectorText: '#D4CFC7',
        // step dots
        dotActive: '#E8A63D',
        dotVisited: '#A9A49A',
        dotPending: 'rgba(242,239,233,0.14)',
        // bottom status bar
        logText: '#D4CFC7',
        // speed select
        selectBg: '#1E222B',
      }
    : {
        // wrapper
        wrapBg: '#FFFFFF',
        wrapBorder: 'rgba(17,19,24,0.14)',
        // zone boxes (SVG)
        zoneFill: 'rgba(17,19,24,0.04)',
        zoneStroke: 'rgba(17,19,24,0.14)',
        zoneText: '#6B6760',
        // edges
        edgeDim: 'rgba(17,19,24,0.14)',
        edgeSync: '#B85C0A',   // burnt amber
        edgeAsync: '#0F6A82',  // teal
        // nodes
        nodeFill: '#F8F5F0',
        nodeFillVisited: '#EDE7DA',
        nodeStrokeDim: 'rgba(17,19,24,0.16)',
        nodeTextPrimary: '#111318',
        nodeTextSub: '#5A5750',
        nodeActiveSync: '#B85C0A',
        nodeActiveAsync: '#0F6A82',
        // edge label pill
        pillBg: '#B85C0A',
        pillText: '#FFFFFF',
        // comet
        cometSync: '#B85C0A',
        cometAsync: '#0F6A82',
        // controls
        ctrlBg: '#F8F5F0',
        ctrlBorder: 'rgba(17,19,24,0.14)',
        ctrlText: '#111318',
        ctrlMuted: '#5A5750',
        playBg: '#B85C0A',
        playText: '#FFFFFF',
        // branch pills
        branchActive: '#B85C0A',
        branchActiveTxt: '#FFFFFF',
        branchInactive: 'rgba(17,19,24,0.04)',
        branchInactiveTxt: '#5A5750',
        branchInactiveBorder: 'rgba(17,19,24,0.14)',
        // diagram canvas
        canvasBg: '#F3EFE6',
        canvasBorder: 'rgba(17,19,24,0.12)',
        // step counter badge
        counterBg: '#B85C0A',
        counterText: '#FFFFFF',
        // execution trace panel
        traceBg: '#FDFAF6',
        traceBorder: 'rgba(17,19,24,0.12)',
        traceLabel: '#0F6A82',
        traceRowActive: '#B85C0A',
        traceRowActiveBg: '#FEF4EC',
        traceRowActiveTxt: '#111318',
        traceRowText: '#3A3832',
        traceRowHover: 'rgba(17,19,24,0.04)',
        // inspector panel
        inspectorBg: '#FDFAF6',
        inspectorBorder: 'rgba(17,19,24,0.12)',
        inspectorLabel: '#0F6A82',
        inspectorText: '#3A3832',
        // step dots
        dotActive: '#B85C0A',
        dotVisited: '#8C8880',
        dotPending: 'rgba(17,19,24,0.16)',
        // bottom status bar
        logText: '#3A3832',
        // speed select
        selectBg: '#F8F5F0',
      };

  const cometColor = activeEdgeMeta?.isAsync ? tk.cometAsync : tk.cometSync;

  return (
    <div
      className="rounded-2xl p-4 sm:p-5"
      style={{
        background: tk.wrapBg,
        border: `1px solid ${tk.wrapBorder}`,
      }}
    >
      {/* ── Top control bar ──────────────────────────────────────────────── */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 pb-4"
        style={{ borderBottom: `1px solid ${tk.wrapBorder}` }}
      >
        {/* Branch selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="mr-1 font-mono-code text-[10px] uppercase tracking-[0.14em]"
            style={{ color: tk.traceLabel }}
          >
            Workflow:
          </span>
          {branchNames.map((bName) => {
            const active = branch === bName;
            return (
              <button
                key={bName}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setBranch(bName);
                  setStepIdx(-1);
                  setInspectedIdx(null);
                }}
                className="rounded-lg px-3 py-1.5 font-mono-code text-[11px] transition-colors"
                style={{
                  background: active ? tk.branchActive : tk.branchInactive,
                  color: active ? tk.branchActiveTxt : tk.branchInactiveTxt,
                  border: `1px solid ${active ? tk.branchActive : tk.branchInactiveBorder}`,
                }}
              >
                {bName}
              </button>
            );
          })}
        </div>

        {/* Playback controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.max(-1, s - 1));
            }}
            disabled={stepIdx <= -1}
            aria-label="Previous step"
            className="rounded-lg p-2 disabled:opacity-35 transition-opacity"
            style={{ background: tk.ctrlBg, border: `1px solid ${tk.ctrlBorder}`, color: tk.ctrlText }}
          >
            <SkipBack className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (playing) {
                setPlaying(false);
              } else {
                if (stepIdx >= steps.length - 1 || stepIdx < 0) setStepIdx(0);
                setPlaying(true);
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 font-mono-code text-[11px] uppercase tracking-[0.1em] transition-opacity"
            style={{ background: tk.playBg, color: tk.playText }}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(steps.length - 1, s + 1));
            }}
            disabled={stepIdx >= steps.length - 1}
            aria-label="Next step"
            className="rounded-lg p-2 disabled:opacity-35 transition-opacity"
            style={{ background: tk.ctrlBg, border: `1px solid ${tk.ctrlBorder}`, color: tk.ctrlText }}
          >
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(-1);
              setInspectedIdx(null);
            }}
            aria-label="Reset trace"
            className="rounded-lg p-2 transition-opacity"
            style={{ background: tk.ctrlBg, border: `1px solid ${tk.ctrlBorder}`, color: tk.ctrlText }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <select
            aria-label="Playback speed"
            value={speedMs}
            onChange={(e) => setSpeedMs(Number(e.target.value))}
            className="rounded-lg px-2.5 py-1.5 font-mono-code text-[11px] transition-colors"
            style={{
              background: tk.selectBg,
              border: `1px solid ${tk.ctrlBorder}`,
              color: tk.ctrlText,
            }}
          >
            <option value={1400}>0.7× Slow</option>
            <option value={950}>1.0× Normal</option>
            <option value={550}>1.6× Fast</option>
          </select>
        </div>
      </div>

      {/* ── Main 2-column layout ─────────────────────────────────────────── */}
      <div className="mt-4 grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        {/* SVG diagram canvas */}
        <div
          className="min-w-0 overflow-hidden rounded-xl p-3"
          style={{
            background: tk.canvasBg,
            border: `1px solid ${tk.canvasBorder}`,
          }}
        >
          <svg
            viewBox="0 0 740 270"
            className="h-auto w-full select-none"
            role="img"
            aria-label={`${proj.tabLabel} system architecture workflow`}
          >
            {/* Zone boxes */}
            {proj.zones.map((z) => (
              <g key={z.label}>
                <rect
                  x={z.x} y={z.y} width={z.w} height={z.h} rx={8}
                  fill={tk.zoneFill}
                  stroke={tk.zoneStroke}
                  strokeDasharray="4 4"
                />
                <text
                  x={z.x + 10} y={z.y + 19}
                  fill={tk.zoneText}
                  fontSize="9"
                  fontFamily="var(--font-mono), monospace"
                >
                  {z.label}
                </text>
              </g>
            ))}

            {/* Edges */}
            {proj.edges.map((edge, idx) => {
              const lit = visitedEdges.has(idx);
              return (
                <path
                  key={idx}
                  ref={(el) => { edgeRefs.current[idx] = el; }}
                  d={edge.d}
                  fill="none"
                  stroke={lit ? (edge.isAsync ? tk.edgeAsync : tk.edgeSync) : tk.edgeDim}
                  strokeWidth={lit ? 2.4 : 1.5}
                  strokeDasharray={edge.isAsync ? '5 4' : undefined}
                  strokeLinecap="round"
                />
              );
            })}

            {/* Nodes */}
            {proj.nodes.map((node, idx) => {
              const isCurrent = activeStep?.node === idx;
              const isVisited = visitedNodes.has(idx);
              const isDim = stepIdx >= 0 && !isVisited;

              const accentColor = node.isAsync ? tk.nodeActiveAsync : tk.nodeActiveSync;
              const fill = isCurrent
                ? accentColor
                : isVisited
                ? tk.nodeFillVisited
                : tk.nodeFill;
              const textFill = isCurrent ? (isDark ? '#0B0C0F' : '#FFFFFF') : tk.nodeTextPrimary;
              const subFill = isCurrent ? (isDark ? 'rgba(11,12,15,0.75)' : 'rgba(255,255,255,0.80)') : tk.nodeTextSub;

              return (
                <g
                  key={node.title}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.title}: ${node.sub}`}
                  onClick={() => setInspectedIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setInspectedIdx(idx);
                    }
                  }}
                  style={{ opacity: isDim ? 0.38 : 1, cursor: 'pointer' }}
                >
                  <rect
                    x={node.x} y={node.y} width={106} height={52} rx={7}
                    fill={fill}
                    stroke={isCurrent ? accentColor : tk.nodeStrokeDim}
                    strokeWidth={isCurrent ? 2 : 1.2}
                  />
                  <text
                    x={node.x + 53} y={node.y + 22}
                    fill={textFill}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="var(--font-disp), sans-serif"
                    textAnchor="middle"
                  >
                    {node.title}
                  </text>
                  <text
                    x={node.x + 53} y={node.y + 38}
                    fill={subFill}
                    fontSize="8.5"
                    fontFamily="var(--font-mono), monospace"
                    textAnchor="middle"
                  >
                    {node.sub}
                  </text>
                </g>
              );
            })}

            {/* Edge label pill */}
            {edgeLabelPos && (
              <g transform={`translate(${edgeLabelPos.x}, ${edgeLabelPos.y})`}>
                <rect x={-42} y={-11} width={84} height={18} rx={9} fill={tk.pillBg} />
                <text
                  x={0} y={1.5}
                  fill={tk.pillText}
                  fontSize="8.5"
                  fontFamily="var(--font-mono), monospace"
                  textAnchor="middle"
                >
                  {edgeLabelPos.text}
                </text>
              </g>
            )}

            {/* Comet trail */}
            <g style={{ opacity: cometVisible ? 1 : 0 }}>
              {[4.5, 3.3, 2.2].map((radius, idx) => (
                <circle
                  key={idx}
                  ref={(el) => { cometRefs.current[idx] = el; }}
                  r={radius}
                  fill={cometColor}
                  opacity={1 - idx * 0.25}
                />
              ))}
            </g>
          </svg>

          {/* Step counter + status bar */}
          <div
            className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3"
            style={{ borderTop: `1px solid ${tk.canvasBorder}` }}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="shrink-0 rounded px-2 py-0.5 font-mono-code text-[11px] font-bold"
                style={{ background: tk.counterBg, color: tk.counterText }}
              >
                {String(Math.max(0, stepIdx + 1)).padStart(2, '0')} /{' '}
                {String(steps.length).padStart(2, '0')}
              </span>
              <p className="min-w-0 truncate text-xs" style={{ color: tk.logText }}>
                {activeStep
                  ? activeStep.log
                  : 'Press Play or click any node to inspect execution.'}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Step ${idx + 1}`}
                  onClick={() => { setPlaying(false); setStepIdx(idx); }}
                  className="h-2.5 rounded-full transition-all"
                  style={{
                    width: idx === stepIdx ? 24 : 10,
                    background:
                      idx === stepIdx
                        ? tk.dotActive
                        : idx < stepIdx
                        ? tk.dotVisited
                        : tk.dotPending,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right panel: Execution Trace + Component Inspector */}
        <div className="flex min-w-0 flex-col gap-3">
          {/* Execution trace */}
          <div
            className="rounded-xl p-3.5"
            style={{
              background: tk.traceBg,
              border: `1px solid ${tk.traceBorder}`,
            }}
          >
            <p
              className="font-mono-code text-[10px] uppercase tracking-[0.14em]"
              style={{ color: tk.traceLabel }}
            >
              Execution Trace
            </p>
            <div className="mt-2.5 flex flex-col gap-1">
              {steps.map((s, idx) => {
                const isCur = idx === stepIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => { setPlaying(false); setStepIdx(idx); }}
                    className="flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors"
                    style={{
                      background: isCur ? tk.traceRowActiveBg : 'transparent',
                      color: isCur ? tk.traceRowActiveTxt : tk.traceRowText,
                    }}
                    onMouseEnter={(e) => {
                      if (!isCur) (e.currentTarget as HTMLButtonElement).style.background = tk.traceRowHover;
                    }}
                    onMouseLeave={(e) => {
                      if (!isCur) (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
                    }}
                  >
                    <span
                      className="shrink-0 font-mono-code text-[11px] font-bold"
                      style={{ color: isCur ? tk.traceRowActive : tk.traceLabel }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="leading-snug">{s.log}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Component inspector */}
          <div
            className="rounded-xl p-3.5"
            style={{
              background: tk.inspectorBg,
              border: `1px solid ${tk.inspectorBorder}`,
            }}
          >
            <p
              className="font-mono-code text-[10px] uppercase tracking-[0.14em]"
              style={{ color: tk.inspectorLabel }}
            >
              {inspectedNode ? `Inspector · ${inspectedNode.title}` : 'Component Inspector'}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed" style={{ color: tk.inspectorText }}>
              {inspectedNode
                ? inspectedNode.detail
                : 'Click any node in the diagram to inspect its verified repository responsibility.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
