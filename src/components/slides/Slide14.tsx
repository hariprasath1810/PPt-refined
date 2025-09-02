import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  slide14ContainerStyle,
  slide14TitleStyle,
  slide14PromptBubbleStyle,
  slide14NarratorContainerStyle,
  slide14NarratorEmojiStyle,
  slide14NarratorTextStyle,
  slide14NarratorProgressContainerStyle,
  slide14NarratorProgressBarStyle,
  slide14RestartButtonStyle,
  slide14PipelineGridStyle,
  slide14BeatCardStyle,
  slide14ActiveBeatHaloStyle,
  slide14BeatStepBadgeStyle,
  slide14BeatEmojiStyle,
  slide14BeatTitleStyle,
  slide14BeatRoleStyle,
  slide14PipelineCaptionStyle,
  slide14TokenLaneStyle,
  slide14TokenDotStyle,
  slide14StoryCardStyle,
  slide14StoryCardInnerContainerStyle,
  slide14StoryCardEmojiContainerStyle,
  slide14StoryCardContentStyle,
  slide14StoryCardBlurbStyle,
  slide14StoryCardDetailStyle,
  slide14PoemRevealContainerStyle,
  slide14AutoplayCaptionStyle,
  slide14TypeLineContainerStyle,
  slide14TypeLineCharStyle,
  slide14BlinkingCaretStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide14ContainerStyle,
  slide14TitleStyle,
  slide14PromptBubbleStyle,
  slide14NarratorContainerStyle,
  slide14NarratorEmojiStyle,
  slide14NarratorTextStyle,
  slide14NarratorProgressContainerStyle,
  slide14NarratorProgressBarStyle,
  slide14RestartButtonStyle,
  slide14PipelineGridStyle,
  slide14BeatCardStyle,
  slide14ActiveBeatHaloStyle,
  slide14BeatStepBadgeStyle,
  slide14BeatEmojiStyle,
  slide14BeatTitleStyle,
  slide14BeatRoleStyle,
  slide14PipelineCaptionStyle,
  slide14TokenLaneStyle,
  slide14TokenDotStyle,
  slide14StoryCardStyle,
  slide14StoryCardInnerContainerStyle,
  slide14StoryCardEmojiContainerStyle,
  slide14StoryCardContentStyle,
  slide14StoryCardBlurbStyle,
  slide14StoryCardDetailStyle,
  slide14PoemRevealContainerStyle,
  slide14AutoplayCaptionStyle,
  slide14TypeLineContainerStyle,
  slide14TypeLineCharStyle,
  slide14BlinkingCaretStyle,
  slide14ContainerAnimation,
  slide14TitleAnimation,
  slide14PromptBubbleAnimation,
  slide14NarratorAnimation,
  slide14NarratorProgressBarAnimation,
  slide14BeatCardAnimation,
  slide14ActiveBeatHaloAnimation,
  slide14TokenDotAnimation,
  slide14StoryCardAnimation,
  slide14PoemRevealAnimation,
  slide14TypeLineCharVariants,
  slide14TypeLineContainerVariants,
  slide14BlinkingCaretAnimation,
} from "../../styles/slideSpecificStyles";

type Beat = {
  id: number;
  step: number;
  title: string;
  role: string;
  emoji: string;
  color: string;
  blurb: string;
  detail?: string;
};

const BEATS: Beat[] = [
  {
    id: 0,
    step: 1,
    title: "Your Request",
    role: "You speak",
    emoji: "🗣️",
    color: "#38bdf8",
    blurb: "You ask for a short poem about the ocean.",
    detail: "Plain English in, no special commands needed.",
  },
  {
    id: 1,
    step: 2,
    title: "Break It Down",
    role: "Librarian",
    emoji: "📚",
    color: "#22c55e",
    blurb: "The request is split into small, tidy pieces.",
    detail: "Like making index cards for each word and idea.",
  },
  {
    id: 2,
    step: 3,
    title: "Find the Meaning",
    role: "Translator",
    emoji: "🧩",
    color: "#a78bfa",
    blurb: "Those pieces become meanings the AI can compare.",
    detail: "Similar ideas sit closer together on a ‘map’.",
  },
  {
    id: 3,
    step: 4,
    title: "Focus on What Matters",
    role: "Think Tank",
    emoji: "🧠",
    color: "#f59e0b",
    blurb: "The AI pays extra attention to the important parts.",
    detail: "Words like “poem” and “ocean” guide the result.",
  },
  {
    id: 4,
    step: 5,
    title: "Write the Draft",
    role: "Poet",
    emoji: "📝",
    color: "#ef4444",
    blurb: "The model writes, one word at a time, checking the flow.",
    detail: "Awkward words get replaced by smoother ones.",
  },
  {
    id: 5,
    step: 6,
    title: "Your Result",
    role: "Back to You",
    emoji: "✨",
    color: "#10b981",
    blurb: "You receive a neat little ocean poem.",
    detail: "Short, clear, and based on your request.",
  },
];

function TypeLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const chars = React.useMemo(() => Array.from(text), [text]);
  return (
    <motion.span
      initial="hidden"
      animate="show"
      variants={slide14TypeLineContainerVariants()}
      style={slide14TypeLineContainerStyle}
      transition={{ delay }}
      aria-label={text}
    >
      {chars.map((c, i) => (
        <motion.span
          key={i}
          variants={slide14TypeLineCharVariants}
          style={slide14TypeLineCharStyle}
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </motion.span>
  );
}

function BlinkingCaret({ color }: { color?: string }) {
  return (
    <motion.span
      aria-hidden
      style={slide14BlinkingCaretStyle(color)}
      {...slide14BlinkingCaretAnimation}
    />
  );
}

function useAutoplay(length: number, delayMs = 2500) {
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % length), delayMs);
    return () => clearInterval(id);
  }, [paused, length, delayMs]);
  return { index, setIndex, paused, setPaused };
}

const Slide14: React.FC = () => {
  const { index, setIndex, paused, setPaused } = useAutoplay(
    BEATS.length,
    2500
  );
  const active = BEATS[index];
  const poem = "“The ocean whispers in gentle waves…”";

  return (
    <motion.div
      {...slide14ContainerAnimation}
      style={slide14ContainerStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.h2 {...slide14TitleAnimation} style={slide14TitleStyle}>
        How Generative AI Processes a Prompt
      </motion.h2>

      <motion.div
        {...slide14PromptBubbleAnimation}
        style={slide14PromptBubbleStyle}
      >
        “Write a short poem about the ocean”
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`narr-${active.id}`}
          {...slide14NarratorAnimation}
          style={slide14NarratorContainerStyle}
        >
          <div style={slide14NarratorEmojiStyle}>{active.emoji}</div>
          <div style={slide14NarratorTextStyle(active.color)}>
            Step {active.step}: {active.title}{" "}
            <span>· {active.role}</span>
          </div>
          <div
            aria-hidden
            style={slide14NarratorProgressContainerStyle}
          >
            <motion.div
              key={`progress-${active.id}`}
              {...slide14NarratorProgressBarAnimation}
              style={slide14NarratorProgressBarStyle(active.color)}
            />
          </div>
          <button
            onClick={() => setIndex(0)}
            title="Restart"
            style={slide14RestartButtonStyle}
          >
            Restart
          </button>
        </motion.div>
      </AnimatePresence>

      <div style={slide14PipelineGridStyle}>
        {BEATS.map((b, i) => {
          const isActive = i === index;
          return (
            <motion.div
              key={b.id}
              {...slide14BeatCardAnimation(i)}
              style={slide14BeatCardStyle(isActive, b.color)}
            >
              {isActive && (
                <motion.span
                  {...slide14ActiveBeatHaloAnimation}
                  style={slide14ActiveBeatHaloStyle(b.color)}
                />
              )}
              <div style={slide14BeatStepBadgeStyle(b.color)}>{b.step}</div>
              <div style={slide14BeatEmojiStyle}>{b.emoji}</div>
              <div style={slide14BeatTitleStyle}>{b.title}</div>
              <div style={slide14BeatRoleStyle}>{b.role}</div>
            </motion.div>
          );
        })}
      </div>

      <div style={slide14PipelineCaptionStyle}>
        The request moves left → right, one simple step at a time
      </div>

      <div aria-hidden style={slide14TokenLaneStyle}>
        {[...Array(16)].map((_, i) => (
          <motion.span
            key={i}
            {...slide14TokenDotAnimation(i)}
            style={slide14TokenDotStyle(i)}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`story-${active.id}`}
          {...slide14StoryCardAnimation}
          style={slide14StoryCardStyle}
        >
          <div style={slide14StoryCardInnerContainerStyle}>
            <div style={slide14StoryCardEmojiContainerStyle(active.color)}>
              {active.emoji}
            </div>
            <div style={slide14StoryCardContentStyle}>
              <div style={slide14StoryCardBlurbStyle}>{active.blurb}</div>
              {active.detail && (
                <div style={slide14StoryCardDetailStyle}>{active.detail}</div>
              )}
              {active.id === 5 && (
                <motion.div
                  key={`poem-${active.id}-${index}`}
                  {...slide14PoemRevealAnimation}
                  style={slide14PoemRevealContainerStyle}
                >
                  <TypeLine text={poem} delay={0.2} />
                  <BlinkingCaret />
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div style={slide14AutoplayCaptionStyle}>
        Auto-plays · Hover to pause
      </div>
    </motion.div>
  );
};

export default Slide14;
