"use client";

import type { JSX } from "react";
import { motion, Transition } from "motion/react";

import { cn } from "@/lib/utils";

type TextShimmerWaveProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  duration?: number;
  zDistance?: number;
  xDistance?: number;
  yDistance?: number;
  spread?: number;
  scaleDistance?: number;
  rotateYDistance?: number;
  transition?: Transition;
};

function TextShimmerWave({
  children,
  as: Component = "p",
  className,
  duration = 1,
  zDistance = 10,
  xDistance = 2,
  yDistance = -2,
  spread = 1,
  scaleDistance = 1.1,
  rotateYDistance = 10,
  transition,
}: TextShimmerWaveProps) {
  const MotionComponent = motion.create(Component as keyof JSX.IntrinsicElements);

  return (
    <MotionComponent
      className={cn(
        "relative inline-block perspective-normal",
        "[--base-color:hsl(var(--heroui-primary))] [--base-gradient-color:#fff]",
        "dark:[--base-color:hsl(var(--heroui-primary))] dark:[--base-gradient-color:#fff]",
        className
      )}
    >
      {children.split("").map((char, i) => {
        const delay = (i * duration * (1 / spread)) / children.length;

        return (
          <motion.span
            key={i}
            className={cn(
              "inline-block whitespace-pre transform-3d bg-clip-text text-transparent",
              "bg-[linear-gradient(90deg,var(--base-color),var(--base-gradient-color),var(--base-color))]",
              "bg-[length:200%_100%]"
            )}
            initial={{
              translateZ: 0,
              scale: 1,
              rotateY: 0,
              backgroundPositionX: "0%",
            }}
            animate={{
              translateZ: [0, zDistance, 0],
              translateX: [0, xDistance, 0],
              translateY: [0, yDistance, 0],
              scale: [1, scaleDistance, 1],
              rotateY: [0, rotateYDistance, 0],
              backgroundPositionX: ["0%", "100%", "0%"],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              repeatDelay: (children.length * 0.05) / spread,
              delay,
              ease: "easeInOut",
              ...transition,
            }}
          >
            {char}
          </motion.span>
        );
      })}
    </MotionComponent>
  );
}

export { TextShimmerWave };
