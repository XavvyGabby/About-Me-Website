import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "../hooks/useTheme.js";

// Cross-fades Roman-only decoration in and out when the Roman toggle changes.
export default function RomanOnly({ as = "div", children, ...rest }) {
  const { roman } = useTheme();
  const Tag = motion[as];
  return (
    <AnimatePresence initial={false}>
      {roman && (
        <Tag
          key="roman"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          {...rest}
        >
          {children}
        </Tag>
      )}
    </AnimatePresence>
  );
}
