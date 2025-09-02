import { motion, useAnimation, AnimatePresence, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  slide22ContainerStyle,
  slide22TitleStyle,
  slide22SubtitleStyle,
  slide22StepChipStyle,
  slide22StepCardStyle,
  slide22StepCardTitleStyle,
  slide22StepCardLineStyle,
  slide22ProgressBarContainerStyle,
  slide22ProgressBarStyle,
  slide22SceneContainerStyle,
  slide22SceneBackWallStyle,
  slide22SceneCounterStyle,
  slide22StoveStyle,
  slide22StoveGlowStyle,
  slide22PotStyle,
  slide22PotLidStyle,
  slide22SteamContainerStyle,
  slide22SteamBubbleStyle,
  slide22ChefStyle,
  slide22IngredientsStyle,
  slide22DecisionBubbleStyle,
  slide22DecisionBubbleTitleStyle,
  slide22DecisionBubbleLineStyle,
  slide22DishStyle,
  slide22SvgOverlayStyle,
  slide22PathStyle,
  slide22BottomHintStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide22ContainerStyle,
  slide22TitleStyle,
  slide22SubtitleStyle,
  slide22StepChipStyle,
  slide22StepCardStyle,
  slide22StepCardTitleStyle,
  slide22StepCardLineStyle,
  slide22ProgressBarContainerStyle,
  slide22ProgressBarStyle,
  slide22SceneContainerStyle,
  slide22SceneBackWallStyle,
  slide22SceneCounterStyle,
  slide22StoveStyle,
  slide22StoveGlowStyle,
  slide22PotStyle,
  slide22PotLidStyle,
  slide22SteamContainerStyle,
  slide22SteamBubbleStyle,
  slide22ChefStyle,
  slide22IngredientsStyle,
  slide22DecisionBubbleStyle,
  slide22DecisionBubbleTitleStyle,
  slide22DecisionBubbleLineStyle,
  slide22DishStyle,
  slide22SvgOverlayStyle,
  slide22PathStyle,
  slide22BottomHintStyle,
  slide22StepChipAnimation,
  slide22StepCardAnimation,
  slide22TitleAnimation,
  slide22SubtitleAnimation,
  slide22ProgressBarAnimation,
  slide22SceneContainerAnimation,
  slide22SteamBubble1Animation,
  slide22SteamBubble2Animation,
  slide22SteamBubble3Animation,
  slide22Path1Animation,
  slide22Path2Animation,
  slide22BottomHintAnimation,
} from "../../styles/slideSpecificStyles";

const StepChip = ({ label, active }: { label: string; active: boolean }) => (
  <motion.div
    {...slide22StepChipAnimation(active)}
    style={slide22StepChipStyle}
  >
    {label}
  </motion.div>
);

const StepCard = ({ title, line }: { title: string; line: string }) => (
  <motion.div {...slide22StepCardAnimation} style={slide22StepCardStyle}>
    <div style={slide22StepCardTitleStyle}>{title}</div>
    <div style={slide22StepCardLineStyle}>{line}</div>
  </motion.div>
);

const Slide22 = () => {
  const chefControls = useAnimation();
  const ingredientControls = useAnimation();
  const decisionControls = useAnimation();
  const dishControls = useAnimation();
  const potControls = useAnimation();
  const steamControls = useAnimation();
  const glowControls = useAnimation();

  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [cycleKey, setCycleKey] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(rootRef, { amount: 0.5, margin: "0px", once: false });

  useEffect(() => {
    let cancelled = false;

    const startLoop = async () => {
      while (!cancelled) {
        setCycleKey((k) => k + 1);

        await Promise.all([
          ingredientControls.start({
            opacity: 0,
            x: 0,
            y: 0,
            scale: 1,
            transition: { duration: 0 },
          }),
          decisionControls.start({
            opacity: 0,
            scale: 0.95,
            transition: { duration: 0 },
          }),
          dishControls.start({ opacity: 0, y: 0, transition: { duration: 0 } }),
          potControls.start({ scale: 1, transition: { duration: 0 } }),
          steamControls.start({ opacity: 0, transition: { duration: 0 } }),
          glowControls.start({ opacity: 0, transition: { duration: 0 } }),
          chefControls.start({ x: 0, transition: { duration: 0 } }),
        ]);

        setStep(0);
        await ingredientControls.start({
          opacity: 1,
          x: [-60, 0, 0],
          y: [0, -6, 0],
          scale: [0.95, 1.02, 1],
          transition: { duration: 1.1, ease: [0.2, 0.8, 0.2, 1] },
        });
        await chefControls.start({
          x: -80,
          transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
        });
        await new Promise((r) => setTimeout(r, 500));
        if (cancelled) break;

        setStep(1);
        await decisionControls.start({
          opacity: 1,
          scale: [0.95, 1.05, 1],
          transition: { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] },
        });
        await chefControls.start({
          x: 0,
          transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
        });
        await new Promise((r) => setTimeout(r, 600));
        if (cancelled) break;

        setStep(2);
        glowControls.start({
          opacity: [0, 1, 0.6, 1],
          transition: {
            duration: 1.2,
            ease: "easeInOut",
            repeat: 2,
            repeatType: "mirror",
          },
        });
        potControls.start({
          scale: [1, 1.03, 1],
          transition: { duration: 0.6, repeat: 3, repeatType: "mirror" },
        });
        steamControls.start({
          opacity: [0, 0.9, 0.6, 0.9],
          transition: { duration: 1.4, repeat: 2, repeatType: "mirror" },
        });
        await dishControls.start({
          opacity: 1,
          y: [-10, 0],
          transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] },
        });

        await new Promise((r) => setTimeout(r, 1200));
        if (cancelled) break;
      }
    };

    if (inView) {
      cancelled = false;
      startLoop();
    } else {
      cancelled = true;
      ingredientControls.stop();
      decisionControls.stop();
      dishControls.stop();
      potControls.stop();
      steamControls.stop();
      glowControls.stop();
      chefControls.stop();
      setStep(0);
    }

    return () => {
      cancelled = true;
    };
  }, [
    inView,
    chefControls,
    ingredientControls,
    decisionControls,
    dishControls,
    potControls,
    steamControls,
    glowControls,
  ]);

  const stepCard =
    step === 0
      ? {
          title: "Perceive",
          line: "Chef notices ingredients: 🥕 🍅 🥦 (inputs from the world).",
        }
      : step === 1
      ? {
          title: "Reason",
          line: "Chef plans a recipe: sauté → simmer → season (decides next actions).",
        }
      : {
          title: "Act",
          line: "Chef cooks and plates the dish 🍲 (executes the plan).",
        };

  return (
    <div ref={rootRef} style={slide22ContainerStyle}>
      <motion.h2 {...slide22TitleAnimation} style={slide22TitleStyle}>
        AI Agent Workflow — A Kitchen Story
      </motion.h2>

      <motion.p {...slide22SubtitleAnimation} style={slide22SubtitleStyle}>
        An AI agent behaves like a chef: it <b>perceives</b> ingredients,{" "}
        <b>reasons</b> a recipe, and <b>acts</b> to serve a dish.
      </motion.p>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
        <StepChip label="Perceive" active={step === 0} />
        <span style={{ color: "#94a3b8", fontSize: 12 }}>→</span>
        <StepChip label="Reason" active={step === 1} />
        <span style={{ color: "#94a3b8", fontSize: 12 }}>→</span>
        <StepChip label="Act" active={step === 2} />
      </div>

      <div style={slide22ProgressBarContainerStyle}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={step + "-" + cycleKey}
            {...slide22ProgressBarAnimation(step)}
            style={slide22ProgressBarStyle}
          />
        </AnimatePresence>
      </div>

      <motion.div
        {...slide22SceneContainerAnimation}
        style={slide22SceneContainerStyle}
      >
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 5,
            pointerEvents: "none",
          }}
        >
          <AnimatePresence mode="wait">
            <StepCard
              key={step + "-" + cycleKey}
              title={stepCard.title}
              line={stepCard.line}
            />
          </AnimatePresence>
        </div>

        <div style={slide22SceneBackWallStyle} />
        <div style={slide22SceneCounterStyle} />

        <div style={slide22StoveStyle} />
        <motion.div animate={glowControls} style={slide22StoveGlowStyle} />
        <motion.div animate={potControls} style={slide22PotStyle} />
        <div style={slide22PotLidStyle} />
        <motion.div animate={steamControls} style={slide22SteamContainerStyle}>
          <motion.div
            {...slide22SteamBubble1Animation}
            style={slide22SteamBubbleStyle(20, 0, 24, 24)}
          />
          <motion.div
            {...slide22SteamBubble2Animation}
            style={slide22SteamBubbleStyle(68, 0, 26, 26)}
          />
          <motion.div
            {...slide22SteamBubble3Animation}
            style={slide22SteamBubbleStyle(112, 0, 22, 22)}
          />
        </motion.div>

        <motion.div style={slide22ChefStyle} animate={chefControls}>
          👨‍🍳
        </motion.div>

        <motion.div
          style={slide22IngredientsStyle}
          animate={ingredientControls}
        >
          🥕 🍅 🥦
        </motion.div>

        <motion.div
          style={slide22DecisionBubbleStyle}
          animate={decisionControls}
        >
          <div style={slide22DecisionBubbleTitleStyle}>Recipe Plan 🧠</div>
          <div style={slide22DecisionBubbleLineStyle}>
            Sauté veggies → simmer → season → plate
          </div>
        </motion.div>

        <motion.div style={slide22DishStyle} animate={dishControls}>
          🍲
        </motion.div>

        <svg style={slide22SvgOverlayStyle} viewBox="0 0 760 380" preserveAspectRatio="none">
          <motion.path
            {...slide22Path1Animation}
            style={slide22PathStyle("#ff2e63")}
          />
          <motion.path
            {...slide22Path2Animation}
            style={slide22PathStyle("#ff9f43")}
          />
        </svg>
      </motion.div>

      <motion.p {...slide22BottomHintAnimation} style={slide22BottomHintStyle}>
        <b>Perceive:</b> the chef reads the kitchen (inputs) • <b>Reason:</b>{" "}
        plans the recipe (decision) • <b>Act:</b> cooks & serves (action).
      </motion.p>
    </div>
  );
};

export default Slide22;
