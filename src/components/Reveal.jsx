import { motion } from "motion/react";

// Staggered reveal: <Stagger> fades its <StaggerItem>s up one after another when it scrolls
// into view (and hides them again when it leaves, like the scenes). Items can be nested any
// depth inside it. With reduced motion, MotionConfig in App.jsx removes the movement.
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Stagger({ as = "div", gap = 0.08, delay = 0, once = false, children, ...rest }) {
  const Tag = motion[as];
  const group = { hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } };
  return (
    <Tag variants={group} initial="hidden" whileInView="show" viewport={{ once, amount: 0.15 }} {...rest}>
      {children}
    </Tag>
  );
}

export function StaggerItem({ as = "div", ...rest }) {
  const Tag = motion[as];
  return <Tag variants={item} {...rest} />;
}

// Slides in from the left to its place when it scrolls into view (and back out when it leaves).
// Each one triggers on its own, so items further down animate when you actually reach them.
export function SlideIn({ delay = 0, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -140 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ amount: 0.25 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      {...rest}
    />
  );
}
