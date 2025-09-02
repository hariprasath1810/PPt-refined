import { motion } from "framer-motion";
import {
  slide5BackdropAnimation,
  slide5BackpropDotAnimation,
  slide5ConnectionAnimation,
  slide5ContainerVariants,
  slide5DataDotAnimation,
  slide5ItemVariants,
  slide5NeuronAnimation,
  slide5PulseRingAnimation,
  slide5TitleAnimation,
  slide5TrainingLoopContainerAnimation,
  slide5TrainingLoopPathAnimation,
  slide5UnderlineAnimation,
  slide5BackdropStyle,
  slide5ContentRowStyle,
  slide5LeftPanelListStyle,
  slide5LeftPanelParagraphStyle,
  slide5LeftPanelStyle,
  slide5LeftPanelTitleStyle,
  slide5LegendContainerStyle,
  slide5LegendIconBackwardStyle,
  slide5LegendIconForwardStyle,
  slide5LegendItemStyle,
  slide5LegendTextStyle,
  slide5RightPanelStyle,
  slide5ContainerStyle as slide5RootStyle,
  slide5TitleStyle,
  slide5TrainingLoopContainerStyle,
  slide5UnderlineStyle,
} from "../../styles/slideSpecificStyles";

// === Atomics ===
const Neuron = ({
  x,
  y,
  delay = 0,
}: {
  x: number;
  y: number;
  delay?: number;
}) => (
  <motion.circle
    cx={x}
    cy={y}
    r={15}
    fill="#4a90e2"
    {...slide5NeuronAnimation(delay)}
  />
);

const PulseRing = ({
  x,
  y,
  color = "#4a90e2",
  delay = 0,
}: {
  x: number;
  y: number;
  color?: string;
  delay?: number;
}) => (
  <motion.circle
    cx={x}
    cy={y}
    r={20}
    stroke={color}
    strokeWidth={2}
    fill="transparent"
    {...slide5PulseRingAnimation(delay)}
  />
);

const Connection = ({
  x1,
  y1,
  x2,
  y2,
  delay = 0,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay?: number;
}) => (
  <motion.line
    x1={x1}
    y1={y1}
    x2={x2}
    y2={y2}
    stroke="#95a5a6"
    strokeWidth={2}
    {...slide5ConnectionAnimation(delay)}
  />
);

const DataDot = ({
  startX,
  startY,
  endX,
  endY,
  delay = 0,
}: {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay?: number;
}) => (
  <motion.circle
    r={5}
    fill="#f39c12"
    {...slide5DataDotAnimation(startX, startY, endX, endY, delay)}
  />
);

// reverse-moving dot to depict backprop gradients
const BackpropDot = ({
  startX,
  startY,
  endX,
  endY,
  delay = 0,
}: {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delay?: number;
}) => (
  <motion.circle
    r={4}
    fill="#e74c3c"
    {...slide5BackpropDotAnimation(startX, startY, endX, endY, delay)}
  />
);

const Slide5 = () => {
  const inputLayer = [
    { x: 100, y: 100 },
    { x: 100, y: 200 },
    { x: 100, y: 300 },
  ];
  const hiddenLayer1 = [
    { x: 250, y: 150 },
    { x: 250, y: 250 },
  ];
  const outputLayer = [{ x: 400, y: 200 }];

  return (
    <div style={slide5RootStyle}>
      {/* Backdrop */}
      <motion.div
        aria-hidden
        {...slide5BackdropAnimation}
        style={slide5BackdropStyle}
      />

      {/* Header */}
      <motion.h2 {...slide5TitleAnimation} style={slide5TitleStyle}>
        Neural Networks
      </motion.h2>
      <motion.div
        {...slide5UnderlineAnimation}
        style={slide5UnderlineStyle}
      />

      {/* Content Row */}
      <div style={slide5ContentRowStyle}>
        {/* Left: Neural Networks (keep existing) */}
        <motion.div
          variants={slide5ContainerVariants}
          initial="hidden"
          animate="show"
          style={slide5LeftPanelStyle}
        >
          <div>
            <motion.h3
              variants={slide5ItemVariants}
              style={slide5LeftPanelTitleStyle}
            >
              Neural Networks
            </motion.h3>
            <motion.p
              variants={slide5ItemVariants}
              style={slide5LeftPanelParagraphStyle}
            >
              A stack of layers where each neuron applies a weighted sum and
              non-linear activation. Parameters (weights & biases) are learned
              to minimize a loss via backpropagation and an optimizer (e.g.,
              Adam).
            </motion.p>
            <motion.ul
              variants={slide5ContainerVariants}
              initial="hidden"
              animate="show"
              style={slide5LeftPanelListStyle}
            >
              <motion.li variants={slide5ItemVariants}>
                <strong>Input → Hidden → Output</strong> with non-linear
                activations.
              </motion.li>
              <motion.li variants={slide5ItemVariants}>
                <strong>Forward pass</strong>: compute predictions;{" "}
                <strong>Loss</strong>: measure error.
              </motion.li>
              <motion.li variants={slide5ItemVariants}>
                <strong>Backprop + Update</strong>: propagate gradients and
                adjust weights.
              </motion.li>
            </motion.ul>
          </div>

          {/* Mini training-loop animation (existing) */}
          <motion.div
            {...slide5TrainingLoopContainerAnimation}
            style={slide5TrainingLoopContainerStyle}
          >
            <svg
              width="100%"
              height="110"
              viewBox="0 0 300 110"
              preserveAspectRatio="xMidYMid meet"
            >
              <motion.path
                d="M20,90 Q100,40 280,20"
                stroke="#e74c3c"
                strokeWidth={3}
                fill="transparent"
                {...slide5TrainingLoopPathAnimation}
              />
              <text x="10" y="105" fontSize="12" fill="#7f8c8d">
                Epochs
              </text>
              <text x="250" y="36" fontSize="12" fill="#7f8c8d">
                Loss ↓
              </text>
            </svg>
          </motion.div>

          {/* Legend (new) */}
          <motion.div
            {...slide5LegendAnimation}
            style={slide5LegendContainerStyle}
          >
            <div style={slide5LegendItemStyle}>
              <span style={slide5LegendIconForwardStyle} />
              <span style={slide5LegendTextStyle}>Forward activations</span>
            </div>
            <div style={slide5LegendItemStyle}>
              <span style={slide5LegendIconBackwardStyle} />
              <span style={slide5LegendTextStyle}>Backprop gradients</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right: Diagram (kept, plus labels & extra anims) */}
        <div style={slide5RightPanelStyle}>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 520 400"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Column labels */}
            <motion.text
              x="70"
              y="40"
              fontSize="14"
              fill="#34495e"
              {...slide5TextAnimation(0.1)}
            >
              Input
            </motion.text>
            <motion.text
              x="235"
              y="40"
              fontSize="14"
              fill="#34495e"
              {...slide5TextAnimation(0.25)}
            >
              Hidden
            </motion.text>
            <motion.text
              x="390"
              y="40"
              fontSize="14"
              fill="#34495e"
              {...slide5TextAnimation(0.4)}
            >
              Output
            </motion.text>

            {/* Labels above the arrow animations (NEW) */}
            <motion.text
              x="140"
              y="70"
              fontSize="12"
              fill="#f39c12"
              {...slide5SlowTextAnimation(0.5)}
            >
              Forward pass: activations →
            </motion.text>
            <motion.text
              x="300"
              y="70"
              fontSize="12"
              fill="#f39c12"
              {...slide5SlowTextAnimation(0.6)}
            >
              Forward to logits →
            </motion.text>
            <motion.text
              x="160"
              y="58"
              fontSize="11"
              fill="#e74c3c"
              {...slide5SlowTextAnimation(1.2)}
            >
              ← Backpropagating gradients
            </motion.text>

            {/* Connections (existing) */}
            {inputLayer.map((inputNeuron, i) =>
              hiddenLayer1.map((hiddenNeuron, j) => (
                <Connection
                  key={`c-in-${i}-h-${j}`}
                  x1={inputNeuron.x}
                  y1={inputNeuron.y}
                  x2={hiddenNeuron.x}
                  y2={hiddenNeuron.y}
                  delay={0.45 + i * 0.05}
                />
              ))
            )}
            {hiddenLayer1.map((hiddenNeuron, i) =>
              outputLayer.map((outputNeuron, j) => (
                <Connection
                  key={`c-h-${i}-out-${j}`}
                  x1={hiddenNeuron.x}
                  y1={hiddenNeuron.y}
                  x2={outputNeuron.x}
                  y2={outputNeuron.y}
                  delay={0.9 + i * 0.05}
                />
              ))
            )}

            {/* Forward activations (existing) */}
            {inputLayer.map((inputNeuron, i) =>
              hiddenLayer1.map((hiddenNeuron, j) => (
                <DataDot
                  key={`d-in-${i}-h-${j}`}
                  startX={inputNeuron.x}
                  startY={inputNeuron.y}
                  endX={hiddenNeuron.x}
                  endY={hiddenNeuron.y}
                  delay={0.4 + i * 0.15}
                />
              ))
            )}
            {hiddenLayer1.map((hiddenNeuron, i) =>
              outputLayer.map((outputNeuron, j) => (
                <DataDot
                  key={`d-h-${i}-out-${j}`}
                  startX={hiddenNeuron.x}
                  startY={hiddenNeuron.y}
                  endX={outputNeuron.x}
                  endY={outputNeuron.y}
                  delay={0.8 + i * 0.15}
                />
              ))
            )}

            {/* Backprop gradients (NEW, reverse direction) */}
            {hiddenLayer1.map((hiddenNeuron, i) =>
              inputLayer.map((inputNeuron, j) => (
                <BackpropDot
                  key={`bd-h-${i}-in-${j}`}
                  startX={inputNeuron.x}
                  startY={inputNeuron.y}
                  endX={hiddenNeuron.x}
                  endY={hiddenNeuron.y}
                  delay={1.0 + i * 0.1}
                />
              ))
            )}
            {outputLayer.map((outputNeuron, i) =>
              hiddenLayer1.map((hiddenNeuron, j) => (
                <BackpropDot
                  key={`bd-out-${i}-h-${j}`}
                  startX={hiddenNeuron.x}
                  startY={hiddenNeuron.y}
                  endX={outputNeuron.x}
                  endY={outputNeuron.y}
                  delay={1.2 + i * 0.1}
                />
              ))
            )}

            {/* Neurons (existing + new pulse rings) */}
            {inputLayer.map((neuron, i) => (
              <g key={`input-${i}`}>
                <Neuron {...neuron} delay={i * 0.1} />
                <PulseRing
                  x={neuron.x}
                  y={neuron.y}
                  color="#4a90e2"
                  delay={0.2 + i * 0.6}
                />
              </g>
            ))}
            {hiddenLayer1.map((neuron, i) => (
              <g key={`hidden1-${i}`}>
                <Neuron {...neuron} delay={0.5 + i * 0.1} />
                <PulseRing
                  x={neuron.x}
                  y={neuron.y}
                  color="#3b82f6"
                  delay={0.6 + i * 0.75}
                />
              </g>
            ))}
            {outputLayer.map((neuron, i) => (
              <g key={`output-${i}`}>
                <Neuron {...neuron} delay={1 + i * 0.1} />
                <motion.circle
                  cx={neuron.x}
                  cy={neuron.y}
                  r={20}
                  stroke="#4a90e2"
                  strokeWidth={2}
                  fill="transparent"
                  {...slide5PulseRingAnimation(1.0)}
                />
              </g>
            ))}

            <motion.text
              x={30}
              y={360}
              fontSize={11}
              fill="#7f8c8d"
              {...slide5SlowTextAnimation(0.8)}
            >
              features → weighted sums → activation → logits
            </motion.text>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default Slide5;
