import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useAnimation,
  AnimatePresence,
  useInView,
} from "framer-motion";
import {
  slide24ContainerStyle,
  slide24TitleStyle,
  slide24SubtitleStyle,
  slide24StepChipStyle,
  slide24SceneContainerStyle,
  slide24CardsRowStyle,
  slide24CardStyle,
  slide24CardGlowStyle,
  slide24CardEmojiStyle,
  slide24CardLabelStyle,
  slide24SvgOverlayStyle,
  slide24PathStyle,
  slide24RobotStyle,
  slide24ExamplePanelContainerStyle,
  slide24ExamplePanelStyle,
  slide24ExamplePanelPreStyle,
  slide24TypingCaretStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide24ContainerStyle,
  slide24TitleStyle,
  slide24SubtitleStyle,
  slide24StepChipStyle,
  slide24SceneContainerStyle,
  slide24CardsRowStyle,
  slide24CardStyle,
  slide24CardGlowStyle,
  slide24CardEmojiStyle,
  slide24CardLabelStyle,
  slide24SvgOverlayStyle,
  slide24PathStyle,
  slide24RobotStyle,
  slide24ExamplePanelContainerStyle,
  slide24ExamplePanelStyle,
  slide24ExamplePanelPreStyle,
  slide24TypingCaretStyle,
  slide24TitleAnimation,
  slide24SubtitleAnimation,
  slide24StepChipAnimation,
  slide24CardAnimation,
  slide24CardGlowAnimation,
  slide24PathAnimation,
  slide24ExamplePanelAnimation,
  EASE_24,
} from "../../styles/slideSpecificStyles";

type Step = {
  id: number;
  label: string;
  emoji: string;
};

type Agent = {
  id: number;
  name: string;
  emoji: string;
  tasks: string[];
};

const STEPS: Step[] = [
  { id: 1, label: "Perceive", emoji: "👀" },
  { id: 2, label: "Plan", emoji: "📝" },
  { id: 3, label: "Act", emoji: "⚙️" },
  { id: 4, label: "Report", emoji: "✅" },
];

const AGENTS: Agent[] = [
  {
    id: 1,
    name: "Manager",
    emoji: "🧑‍💼",
    tasks: [
      "Check new customer orders.",
      "Assign chef and delivery slot.",
      "Ensure order is packaged correctly.",
      "Send confirmation & tracking to customer.",
    ],
  },
  {
    id: 2,
    name: "Chef",
    emoji: "👨‍🍳",
    tasks: [
      "Receive order details and ingredients.",
      "Plan cooking schedule and prep work.",
      "Cook all dishes according to the order.",
      "Notify manager that the order is ready.",
    ],
  },
  {
    id: 3,
    name: "Driver",
    emoji: "🚗",
    tasks: [
      "Wait for an assigned delivery.",
      "Check the optimal route and timing.",
      "Pick up the correctly packaged food.",
      "Deliver the order to the customer’s door.",
    ],
  },
];

const EMOJI_HALF = 16;

const StepChip = ({
  label,
  active,
  idx,
}: {
  label: string;
  active: boolean;
  idx: number;
}) => (
  <motion.div
    {...slide24StepChipAnimation(active)}
    style={slide24StepChipStyle}
    aria-current={active ? "step" : undefined}
  >
    <span style={{ opacity: 0.7 }}>{idx + 1}.</span> {label}
  </motion.div>
);

export function nextIndex(current: number, len: number) {
  return (current + 1) % Math.max(1, len);
}

const MultiAgentSlide: React.FC = () => {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [typedText, setTypedText] = useState<string>("");
  const [typingDone, setTypingDone] = useState(false);
  const [isPaused, setPaused] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const inView = useInView(containerRef, { amount: 0.5 });

  const agentControls = AGENTS.map(() => useAnimation());
  const positions = useMemo(() => ({ centers: [] as number[], width: 0 }), []);

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const cRect = container.getBoundingClientRect();
    positions.centers = [];
    positions.width = cRect.width;
    cardsRef.current.forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      positions.centers.push(r.left - cRect.left + r.width / 2);
    });

    if (positions.centers.length) {
      const cx = positions.centers[activeStepIdx] - EMOJI_HALF;
      agentControls.forEach((ctrl) =>
        ctrl.start({ x: cx, transition: { duration: 0 } })
      );
    }
  }, [positions, activeStepIdx, agentControls]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!inView) return;
    const lines = AGENTS.map(
      (agent) =>
        `${agent.emoji} ${agent.name}: ${agent.tasks[activeStepIdx]}`
    );
    const full = lines.join("\n");
    let i = 0;
    setTypedText("");
    setTypingDone(false);

    const id = setInterval(() => {
      i++;
      setTypedText(full.slice(0, i));
      if (i >= full.length) {
        clearInterval(id);
        setTypingDone(true);
      }
    }, 12);
    return () => clearInterval(id);
  }, [activeStepIdx, inView]);

  useEffect(() => {
    if (!inView || positions.centers.length === 0) return;
    const x = positions.centers[activeStepIdx] - EMOJI_HALF;
    agentControls.forEach((ctrl) =>
      ctrl.start({ x, y: 0, scale: 1, transition: { duration: 0 } })
    );
  }, [inView, positions.centers.length, activeStepIdx, agentControls]);

  useEffect(() => {
    if (!inView) return;

    let step = activeStepIdx;
    const intervalId = setInterval(async () => {
      if (isPaused || positions.centers.length === 0) return;
      step = nextIndex(step, STEPS.length);
      setActiveStepIdx(step);

      const targetX = positions.centers[step] - EMOJI_HALF;
      const moveAnimations = AGENTS.map((_, i) =>
        agentControls[i].start({
          x: targetX,
          y: [0, -28, 0],
          scale: 1,
          transition: {
            duration: 0.7,
            delay: 0.08 + i * 0.08,
            ease: EASE,
          },
        })
      );
      await Promise.all(moveAnimations);
    }, 2400);

    return () => clearInterval(intervalId);
  }, [inView, isPaused, positions, agentControls, activeStepIdx]);

  const ArrowLayer: React.FC = () => {
    if (positions.centers.length < 4) return null;
    const yTop = 72;
    const yBottom = 104;

    const forward = positions.centers.slice(0, -1).map((c, i) => {
      const n = positions.centers[i + 1];
      const d = `M ${c} ${yTop} C ${c + (n - c) * 0.25} ${yTop - 40}, ${
        c + (n - c) * 0.75
      } ${yTop + 40}, ${n} ${yTop}`;
      return { d, i };
    });

    const last = positions.centers[positions.centers.length - 1];
    const first = positions.centers[0];
    const wrapD = `M ${last} ${yTop} C ${
      last - (last - first) * 0.15
    } ${yBottom + 20}, ${first + (last - first) * 0.15} ${
      yBottom + 20
    }, ${first} ${yTop}`;

    return (
      <svg
        width="100%"
        height={140}
        viewBox={`0 0 ${positions.width} 140`}
        preserveAspectRatio="none"
        style={slide24SvgOverlayStyle}
      >
        <defs>
          <linearGradient id="arrow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff2e63" />
            <stop offset="100%" stopColor="#ff9f43" />
          </linearGradient>
        </defs>

        {forward.map(({ d, i }) => (
          <g key={`f-${i}`}>
            <path
              d={d}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth={3}
              strokeDasharray="6 6"
            />
            <motion.path
              {...slide24PathAnimation(i, activeStepIdx)}
              style={slide24PathStyle("url(#arrow-gradient)")}
            />
          </g>
        ))}

        <g key="wrap">
          <path
            d={wrapD}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={3}
            strokeDasharray="6 6"
          />
          <motion.path
            {...slide24PathAnimation(3, activeStepIdx)}
            style={slide24PathStyle("url(#arrow-gradient)")}
          />
        </g>
      </svg>
    );
  };

  return (
    <div
      style={slide24ContainerStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.h2 {...slide24TitleAnimation} style={slide24TitleStyle}>
        Multi-Agent Workflow — Restaurant Order
      </motion.h2>

      <motion.p {...slide24SubtitleAnimation} style={slide24SubtitleStyle}>
        Watch {AGENTS[0].emoji}, {AGENTS[1].emoji}, and {AGENTS[2].emoji}{" "}
        collaborate to fulfill an order. Each agent completes its tasks at
        every step: <b>Perceive → Plan → Act → Report</b>.
      </motion.p>

      <div
        style={{
          display: "flex",
          gap: 10,
          alignItems: "center",
          marginTop: 4,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <StepChip label={s.label} active={activeStepIdx === i} idx={i} />
            {i < STEPS.length - 1 && (
              <span style={{ color: "#94a3b8", fontSize: 12 }}>→</span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div ref={containerRef} style={slide24SceneContainerStyle}>
        <div style={slide24CardsRowStyle}>
          {STEPS.map((step, i) => {
            const active = i === activeStepIdx;
            return (
              <motion.div
                key={step.id}
                ref={(el) => (cardsRef.current[i] = el)}
                {...slide24CardAnimation(active)}
                style={slide24CardStyle}
              >
                <motion.div
                  {...slide24CardGlowAnimation(active)}
                  style={slide24CardGlowStyle}
                />
                <div style={slide24CardEmojiStyle}>{step.emoji}</div>
                <div style={slide24CardLabelStyle}>{step.label}</div>
              </motion.div>
            );
          })}
        </div>

        <ArrowLayer />

        {AGENTS.map((agent, i) => (
          <motion.div
            key={agent.id}
            animate={agentControls[i]}
            style={{ ...slide24RobotStyle, top: 8 + i * 40 }}
          >
            {agent.emoji}
          </motion.div>
        ))}

        <div style={slide24ExamplePanelContainerStyle}>
          <AnimatePresence mode="wait">
            <motion.div
              {...slide24ExamplePanelAnimation}
              style={slide24ExamplePanelStyle}
            >
              <pre style={slide24ExamplePanelPreStyle}>
                {typedText}
                {!typingDone && (
                  <span style={slide24TypingCaretStyle}>▋</span>
                )}
              </pre>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export function runSanityTests() {
  const results: { name: string; pass: boolean; info?: string }[] = [];

  results.push({
    name: "nextIndex wraps 3->0 for len=4",
    pass: nextIndex(3, 4) === 0,
  });
  results.push({ name: "nextIndex of 0->1", pass: nextIndex(0, 4) === 1 });

  const containerLeft = 0;
  const cardLeft = 10,
    cardWidth = 100;
  const center = cardLeft - containerLeft + cardWidth / 2;
  results.push({
    name: "center calc basic",
    pass: center === 60,
    info: `got ${center}`,
  });

  const sampleC = 100,
    sampleN = 300,
    yTop = 72;
  const d = `M ${sampleC} ${yTop} C ${sampleC + (sampleN - sampleC) * 0.25} ${
    yTop - 40
  }, ${sampleC + (sampleN - sampleC) * 0.75} ${yTop + 40}, ${sampleN} ${yTop}`;
  results.push({ name: "arrow path starts with M", pass: d.startsWith("M ") });

  const allHave4 = AGENTS.every((a) => a.tasks.length === STEPS.length);
  results.push({
    name: "each agent has tasks for all steps",
    pass: allHave4,
  });

  if (typeof window !== "undefined") {
    console.table(results);
  }

  return results;
}

export default MultiAgentSlide;