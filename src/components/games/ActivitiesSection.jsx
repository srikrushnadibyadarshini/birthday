import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection, { SectionHeading } from "../AnimatedSection.jsx";
import BalloonGame from "./BalloonGame.jsx";
import MemoryGame from "./MemoryGame.jsx";
import { useCelebration } from "../../context/CelebrationContext.jsx";

const TABS = [
  { id: "balloons", label: "🎈 Pop Balloons" },
  { id: "memory", label: "🧠 Memory Game" },
];

export default function ActivitiesSection() {
  const [activeTab, setActiveTab] = useState("balloons");
  const { balloonsComplete, memoryGameComplete } = useCelebration();

  return (
    <AnimatedSection id="activities" className="max-w-3xl mx-auto">
      <SectionHeading
        eyebrow="Let's play"
        title="Complete the Activities"
        subtitle="Finish both mini-games to unlock your surprise gift! 🎁"
      />

      {/* Progress tracker */}
      <div className="flex items-center justify-center gap-4 mb-10">
        <ProgressPill label="Balloons" complete={balloonsComplete} />
        <div className="flex-1 max-w-[80px] h-px bg-primary/20 dark:bg-white/15 relative">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-emerald-500 origin-left"
            animate={{ scaleX: balloonsComplete && memoryGameComplete ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />
        </div>
        <ProgressPill label="Memory" complete={memoryGameComplete} />
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-3 mb-10">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg scale-105"
                : "glass text-themed-muted hover:text-themed"
            }`}
          >
            {tab.label}
            {tab.id === "balloons" && balloonsComplete && " ✓"}
            {tab.id === "memory" && memoryGameComplete && " ✓"}
          </button>
        ))}
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
      >
        {activeTab === "balloons" ? <BalloonGame /> : <MemoryGame />}
      </motion.div>
    </AnimatedSection>
  );
}

function ProgressPill({ label, complete }) {
  return (
    <motion.div
      animate={complete ? { scale: [1, 1.1, 1] } : {}}
      transition={{ duration: 0.4 }}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
        complete
          ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/35"
          : "glass text-themed-muted"
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full transition-colors ${
          complete ? "bg-emerald-500 dark:bg-emerald-400" : "bg-current opacity-40"
        }`}
      />
      {label}
      {complete && <span>✓</span>}
    </motion.div>
  );
}
