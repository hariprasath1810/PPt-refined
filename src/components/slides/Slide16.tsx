import * as React from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  slide16ContainerStyle,
  slide16TitleStyle,
  slide16NarrationBarStyle,
  slide16NarrationBarIndicatorStyle,
  slide16NarrationBarTitleStyle,
  slide16NarrationBarSubtitleStyle,
  slide16NarrationBarProgressContainerStyle,
  slide16NarrationBarProgressBarStyle,
  slide16NarrationBarStatusStyle,
  slide16PanelGridStyle,
  slide16PanelStyle,
  slide16PanelTitleStyle,
  slide16PromptTextStyle,
  slide16TypingCaretStyle,
  slide16PromptStatusStyle,
  slide16DraftPanelScanningBarStyle,
  slide16DraftPanelGlowStyle,
  slide16CodeBlockContainerStyle,
  slide16CodeBlockSheenStyle,
  slide16CodeBlockPreStyle,
  slide16DraftStatusStyle,
  staggerListItemStyle,
  slide16SampleInputContainerStyle,
  slide16SampleInputTitleStyle,
  slide16SampleOutputContainerStyle,
  slide16SampleOutputTitleStyle,
  slide16SampleOutputResultStyle,
  slide16SampleOutputPlaceholderStyle,
  slide16RefinedStatusStyle,
  slide16ControlsContainerStyle,
  slide16ButtonStyle,
  slide16ControlsStatusStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide16ContainerStyle,
  slide16TitleStyle,
  slide16NarrationBarStyle,
  slide16NarrationBarIndicatorStyle,
  slide16NarrationBarTitleStyle,
  slide16NarrationBarSubtitleStyle,
  slide16NarrationBarProgressContainerStyle,
  slide16NarrationBarProgressBarStyle,
  slide16NarrationBarStatusStyle,
  slide16PanelGridStyle,
  slide16PanelStyle,
  slide16PanelTitleStyle,
  slide16PromptTextStyle,
  slide16TypingCaretStyle,
  slide16PromptStatusStyle,
  slide16DraftPanelScanningBarStyle,
  slide16DraftPanelGlowStyle,
  slide16CodeBlockContainerStyle,
  slide16CodeBlockSheenStyle,
  slide16CodeBlockPreStyle,
  slide16DraftStatusStyle,
  staggerListItemStyle,
  slide16SampleInputContainerStyle,
  slide16SampleInputTitleStyle,
  slide16SampleOutputContainerStyle,
  slide16SampleOutputTitleStyle,
  slide16SampleOutputResultStyle,
  slide16SampleOutputPlaceholderStyle,
  slide16RefinedStatusStyle,
  slide16ControlsContainerStyle,
  slide16ButtonStyle,
  slide16ControlsStatusStyle,
  slide16ContainerAnimation,
  slide16TitleAnimation,
  slide16NarrationBarAnimation,
  slide16NarrationBarProgressBarAnimation,
  slide16PanelAnimation,
  slide16DraftPanelScanningBarAnimation,
  slide16DraftPanelGlowAnimation,
  slide16CodeBlockAnimation,
  staggerListItemAnimation,
  slide16FinalOutputAnimation,
  slide16PlaceholderOutputAnimation,
} from "../../styles/slideSpecificStyles";

const STAGES = ["prompt", "draft", "review", "result"] as const;
type StageKey = typeof STAGES[number];

const PROMPT_TEXT = `“Add up these shopping cart prices and return the total in rupees with two decimals.”`;
const AI_DRAFT_PY = `def sum_prices(prices):
    total = 0
    for p in prices:
        total += p
    return f"₹{total:.2f}"

# Example:
sum_prices([1499, 299, 50])  # "₹1848.00"
`;
const REVIEW_NOTES = [
  "What if values are invalid? (e.g., None, 'N/A')",
  "Use a clearer function name for teammates.",
  "Format with locale-safe currency (₹) reliably.",
];
const REFINED_PY = `from typing import Iterable

def format_cart_total(items: Iterable[float | int | str | None]) -> str:
    def valid(n):
        return isinstance(n, (int, float)) and float("-inf") < float(n) < float("inf")

    total = sum(float(n) for n in items if valid(n))
    # en-IN digit grouping look-alike without locale deps
    return "₹ " + f"{total:,.2f}"

# Example:
format_cart_total([1499, 299, 50, "N/A"])  # "₹ 1,848.00"
`;
const SAMPLE_INPUT = `[1499, 299, 50, "N/A"]`;
const SAMPLE_OUTPUT = `₹ 1,848.00`;

function useDocumentVisible() {
  const [visible, setVisible] = React.useState<boolean>(!document.hidden);
  React.useEffect(() => {
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  return visible;
}

function useAutoplay(maxStage: number, enabled: boolean, ms = 3400) {
  const [idx, setIdx] = React.useState(0);
  React.useEffect(() => {
    if (!enabled) return;
    const id = setInterval(() => setIdx((x) => (x + 1) % maxStage), ms);
    return () => clearInterval(id);
  }, [enabled, maxStage, ms]);
  return { idx, setIdx };
}

const TypingOnce: React.FC<{
  text: string;
  speed?: number;
  onDone?: () => void;
  active: boolean;
}> = ({ text, speed = 22, onDone, active }) => {
  const [count, setCount] = React.useState(0);
  const doneRef = React.useRef(false);

  React.useEffect(() => {
    if (!active || doneRef.current) return;
    setCount(0);
    const id = setInterval(() => {
      setCount((c) => {
        if (c >= text.length) {
          clearInterval(id);
          doneRef.current = true;
          onDone?.();
          return c;
        }
        return c + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, active, onDone]);

  const locked = doneRef.current;
  return (
    <span>
      {locked ? text : text.slice(0, count)}
      {!locked && count < text.length ? (
        <span style={slide16TypingCaretStyle}>▌</span>
      ) : null}
    </span>
  );
};

const CodeBlock: React.FC<{
  children: React.ReactNode;
  accent?: string;
  ariaLabel?: string;
  maxHeight?: number;
}> = ({ children, accent = "#e5e7eb", ariaLabel, maxHeight = 220 }) => (
  <div
    aria-label={ariaLabel}
    style={slide16CodeBlockContainerStyle(accent, maxHeight)}
  >
    <div style={slide16CodeBlockSheenStyle} />
    <pre style={slide16CodeBlockPreStyle}>
      <code>{children}</code>
    </pre>
  </div>
);

const StaggerList: React.FC<{ items: string[]; active: boolean }> = ({
  items,
  active,
}) => {
  return (
    <div>
      {items.map((txt, i) => (
        <motion.div
          key={i}
          {...staggerListItemAnimation(active, i)}
          style={staggerListItemStyle}
        >
          • {txt}
        </motion.div>
      ))}
    </div>
  );
};

const Slide16: React.FC = () => {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef, { amount: 0.6, margin: "0px" });
  const pageVisible = useDocumentVisible();
  const [hoverPaused, setHoverPaused] = React.useState(false);
  const [promptLocked, setPromptLocked] = React.useState(false);
  const autoplayEnabled =
    inView && pageVisible && !hoverPaused && promptLocked;
  const { idx, setIdx } = useAutoplay(STAGES.length, autoplayEnabled, 3400);
  const stage: StageKey = STAGES[idx];
  const isPrompt = stage === "prompt";
  const isDraft = stage === "draft";
  const isReview = stage === "review";
  const isResult = stage === "result";
  const hasStartedRef = React.useRef(false);

  React.useEffect(() => {
    if (inView && pageVisible && !hasStartedRef.current) {
      hasStartedRef.current = true;
      setIdx(0);
      setPromptLocked(false);
    }
    if (!inView) {
      hasStartedRef.current = false;
    }
  }, [inView, pageVisible, setIdx]);

  React.useEffect(() => {
    if (
      promptLocked &&
      STAGES[idx] === "prompt" &&
      inView &&
      pageVisible &&
      !hoverPaused
    ) {
      const t = setTimeout(() => setIdx(1), 800);
      return () => clearTimeout(t);
    }
  }, [promptLocked, idx, inView, pageVisible, hoverPaused, setIdx]);

  return (
    <motion.div
      ref={rootRef}
      {...slide16ContainerAnimation}
      style={slide16ContainerStyle}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
    >
      <motion.h2 {...slide16TitleAnimation} style={slide16TitleStyle}>
        AI-Powered Code Generation — A Mini Story (Python)
      </motion.h2>

      <motion.div
        key={stage}
        {...slide16NarrationBarAnimation}
        style={slide16NarrationBarStyle}
      >
        <div
          style={slide16NarrationBarIndicatorStyle(
            isPrompt,
            isDraft,
            isReview
          )}
        />
        <div style={slide16NarrationBarTitleStyle}>
          {isPrompt && "1) You describe the task"}
          {isDraft && "2) AI writes a first draft"}
          {isReview && "3) You review & refine"}
          {isResult && "4) You see the result"}
        </div>
        <div style={slide16NarrationBarSubtitleStyle}>
          ·{" "}
          {isPrompt
            ? "Plain English → Clear request"
            : isDraft
            ? "Fast starting point"
            : isReview
            ? "Human judgment + clarity"
            : "Confidence before shipping"}
        </div>
        <div
          aria-hidden
          style={slide16NarrationBarProgressContainerStyle}
        >
          <motion.div
            key={`progress-${stage}`}
            {...slide16NarrationBarProgressBarAnimation}
            style={slide16NarrationBarProgressBarStyle(
              isPrompt,
              isDraft,
              isReview
            )}
          />
        </div>
        <div style={slide16NarrationBarStatusStyle}>
          {inView && pageVisible
            ? hoverPaused
              ? "Paused (hover)"
              : promptLocked
              ? "Auto-plays"
              : "Typing prompt…"
            : "Paused (off-screen)"}
        </div>
      </motion.div>

      <div style={slide16PanelGridStyle}>
        <motion.div {...slide16PanelAnimation(0)} style={slide16PanelStyle}>
          <div style={slide16PanelTitleStyle}>Your Prompt</div>
          <div style={slide16PromptTextStyle}>
            <TypingOnce
              text={PROMPT_TEXT}
              onDone={() => setPromptLocked(true)}
              active={inView && pageVisible}
            />
          </div>
          <div style={slide16PromptStatusStyle(isPrompt)}>
            What this step does: You describe the goal in plain English.
          </div>
        </motion.div>

        <motion.div {...slide16PanelAnimation(0.1)} style={slide16PanelStyle}>
          <motion.div
            aria-hidden
            {...slide16DraftPanelScanningBarAnimation(
              isDraft,
              inView,
              pageVisible,
              hoverPaused
            )}
            style={slide16DraftPanelScanningBarStyle}
          />
          <motion.div
            aria-hidden
            {...slide16DraftPanelGlowAnimation(
              isDraft,
              inView,
              pageVisible,
              hoverPaused
            )}
            style={slide16DraftPanelGlowStyle}
          />
          <div style={slide16PanelTitleStyle}>AI Draft (Python)</div>
          <AnimatePresence mode="wait">
            {(isDraft || isReview || isResult) && (
              <motion.div
                key="ai-draft-code"
                {...slide16CodeBlockAnimation}
              >
                <CodeBlock
                  ariaLabel="AI draft code"
                  accent="#6366f1"
                  maxHeight={240}
                >
                  {AI_DRAFT_PY}
                </CodeBlock>
              </motion.div>
            )}
          </AnimatePresence>
          <div style={slide16DraftStatusStyle(isDraft)}>
            What this step does: AI proposes a fast first version.
          </div>
        </motion.div>

        <motion.div {...slide16PanelAnimation(0.2)} style={slide16PanelStyle}>
          <div style={slide16PanelTitleStyle}>Refined Code (Python)</div>
          <AnimatePresence mode="wait">
            {(isReview || isResult) && (
              <motion.div
                key="refined-code"
                {...slide16CodeBlockAnimation}
              >
                <CodeBlock
                  ariaLabel="Refined code"
                  accent="#10b981"
                  maxHeight={240}
                >
                  {REFINED_PY}
                </CodeBlock>
              </motion.div>
            )}
          </AnimatePresence>
          <StaggerList items={REVIEW_NOTES} active={isReview || isResult} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
              minWidth: 0,
            }}
          >
            <div style={slide16SampleInputContainerStyle}>
              <div style={slide16SampleInputTitleStyle}>Sample Input</div>
              <CodeBlock
                ariaLabel="Sample input"
                accent="#94a3b8"
                maxHeight={120}
              >
                {SAMPLE_INPUT}
              </CodeBlock>
            </div>
            <div style={slide16SampleOutputContainerStyle}>
              <div style={slide16SampleOutputTitleStyle}>Output</div>
              <AnimatePresence mode="wait">
                {isResult ? (
                  <motion.div
                    key="final-output"
                    {...slide16FinalOutputAnimation}
                    style={slide16SampleOutputResultStyle}
                    title={SAMPLE_OUTPUT}
                  >
                    {SAMPLE_OUTPUT}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder-output"
                    {...slide16PlaceholderOutputAnimation}
                    style={slide16SampleOutputPlaceholderStyle}
                  >
                    (will appear here)
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div style={slide16RefinedStatusStyle(isResult, isReview)}>
            {isReview
              ? "What this step does: You refine names, add checks, and make it robust."
              : isResult
              ? "What this step does: You verify the output and ship with confidence."
              : "What this step does: (awaiting next stage…)"}
          </div>
        </motion.div>
      </div>

      <div style={slide16ControlsContainerStyle}>
        <button
          onClick={() => setIdx((p) => (p - 1 + STAGES.length) % STAGES.length)}
          style={slide16ButtonStyle}
        >
          ◀ Prev
        </button>
        <button
          onClick={() => setIdx((p) => (p + 1) % STAGES.length)}
          style={slide16ButtonStyle}
        >
          Next ▶
        </button>
        <div style={slide16ControlsStatusStyle}>
          {inView && pageVisible
            ? hoverPaused
              ? "(Paused · Hover)"
              : promptLocked
              ? "(Auto-plays)"
              : "(Typing prompt…)"
            : "(Paused · Off-screen)"}
        </div>
      </div>
    </motion.div>
  );
};

export default Slide16;
