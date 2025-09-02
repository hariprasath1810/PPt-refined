import * as React from "react";
import { motion } from "framer-motion";
import {
  slide15ContainerStyle,
  slide15TitleStyle,
  slide15GridStyle,
  slide15GansContainerStyle,
  slide15DiffusionContainerStyle,
  slide15VaeContainerStyle,
  slide15TransformersContainerStyle,
  slide15SummaryTextStyle,
  slide15SummaryHighlightStyle,
  slide15CardStyle,
  slide15CardTitleStyle,
  slide15CardDescStyle,
  slide15BoxStyle,
  slide15ArrowStyle,
  slide15DiffusionBoxStyle,
  slide15VaeLatentSpaceStyle,
  slide15TransformerTokenStyle,
} from "../../styles/slideSpecificStyles";
import {
  slide15ContainerStyle,
  slide15TitleStyle,
  slide15GridStyle,
  slide15GansContainerStyle,
  slide15DiffusionContainerStyle,
  slide15VaeContainerStyle,
  slide15TransformersContainerStyle,
  slide15SummaryTextStyle,
  slide15SummaryHighlightStyle,
  slide15CardStyle,
  slide15CardTitleStyle,
  slide15CardDescStyle,
  slide15BoxStyle,
  slide15ArrowStyle,
  slide15DiffusionBoxStyle,
  slide15VaeLatentSpaceStyle,
  slide15TransformerTokenStyle,
  slide15ContainerAnimation,
  slide15TitleAnimation,
  slide15SummaryAnimation,
  slide15CardAnimation,
  slide15BoxAnimation,
  slide15ArrowAnimation,
  slide15DiffusionBoxAnimation,
  slide15VaeLatentSpaceAnimation,
  slide15TransformerTokenAnimation,
} from "../../styles/slideSpecificStyles";

const Card = ({
  title,
  children,
  desc,
}: {
  title: string;
  children: React.ReactNode;
  desc: string;
}) => (
  <motion.div {...slide15CardAnimation} style={slide15CardStyle}>
    <h3 style={slide15CardTitleStyle}>{title}</h3>
    {children}
    <p style={slide15CardDescStyle}>{desc}</p>
  </motion.div>
);

const Box = ({
  label,
  color,
  x,
}: {
  label: string;
  color: string;
  x: number[];
}) => (
  <motion.div {...slide15BoxAnimation(x)} style={slide15BoxStyle(color)}>
    {label}
  </motion.div>
);

const Arrow = () => (
  <motion.svg
    width="30"
    height="20"
    viewBox="0 0 30 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...slide15ArrowAnimation}
    style={slide15ArrowStyle}
  >
    <path
      d="M0 10 H25 M20 5 L25 10 L20 15"
      stroke="#374151"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </motion.svg>
);

const Slide15 = () => {
  return (
    <motion.div {...slide15ContainerAnimation} style={slide15ContainerStyle}>
      <motion.h2 {...slide15TitleAnimation} style={slide15TitleStyle}>
        Generative AI Model Types
      </motion.h2>

      <div style={slide15GridStyle}>
        <div style={{ gridArea: "gans" }}>
          <Card
            title="GANs"
            desc="Two models challenge each other until results look real. Like an art contest."
          >
            <div style={slide15GansContainerStyle}>
              <Box label="Generator" color="#3b82f6" x={[0, 50, 0]} />
              <Arrow />
              <Box label="Discriminator" color="#ef4444" x={[0, -50, 0]} />
            </div>
          </Card>
        </div>

        <div style={{ gridArea: "diffusion" }}>
          <Card
            title="Diffusion Models"
            desc="They start with noise and refine step by step. Like sharpening a blurry photo."
          >
            <div style={slide15DiffusionContainerStyle}>
              {[0.2, 0.5, 1].map((opacity, i) => (
                <motion.div
                  {...slide15DiffusionBoxAnimation(i, opacity)}
                  style={slide15DiffusionBoxStyle}
                />
              ))}
            </div>
          </Card>
        </div>

        <div style={{ gridArea: "vae" }}>
          <Card
            title="VAEs"
            desc="They shrink data, store it, then rebuild. Like zipping & unzipping a file."
          >
            <div style={slide15VaeContainerStyle}>
              <Box label="Encoder" color="#10b981" x={[0, 40]} />
              <Arrow />
              <motion.div
                {...slide15VaeLatentSpaceAnimation}
                style={slide15VaeLatentSpaceStyle}
              />
              <Arrow />
              <Box label="Decoder" color="#f59e0b" x={[0, -40]} />
            </div>
          </Card>
        </div>

        <div style={{ gridArea: "transformers" }}>
          <Card
            title="Transformers"
            desc="They look at all words at once. Like reading a whole paragraph, not just one word."
          >
            <div style={slide15TransformersContainerStyle}>
              {["A", "B", "C", "D", "E", "F"].map((token, i) => (
                <motion.div
                  {...slide15TransformerTokenAnimation(i)}
                  style={slide15TransformerTokenStyle}
                >
                  {token}
                </motion.motion.div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <motion.p {...slide15SummaryAnimation} style={slide15SummaryTextStyle}>
        Different models, same mission:{" "}
        <span style={slide15SummaryHighlightStyle}>
          teaching machines to create
        </span>{" "}
        — whether by competing, compressing, attending, or refining.
      </motion.p>
    </motion.div>
  );
};

export default Slide15;
