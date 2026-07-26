import { AnimatePresence, motion } from "framer-motion";
import { usePanel } from "@/hooks/use-panel";
import { PANELS } from "./panels";

export function FocusSurface() {
  const { panel } = usePanel();
  const Panel = PANELS[panel];
  return (
    <div className="pl-14 md:pl-56 pt-6 pb-28 min-h-dvh">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={panel}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
