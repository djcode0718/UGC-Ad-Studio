"use client";

import { useState } from "react";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { UGCForm, type UGCFormData } from "@/components/UGCForm";
import { GenerationResults, type GenerationOutput } from "@/components/GenerationResults";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<GenerationOutput | null>(null);

  const handleGenerate = async (data: UGCFormData) => {
    setIsGenerating(true);
    setResults(null);
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to generate assets");
      }

      const generatedData = await response.json();
      setResults(generatedData);
    } catch (error) {
      console.error(error);
      alert("Failed to generate assets. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center py-20 px-4 sm:px-6 lg:px-8 overflow-x-hidden">
      <AnimatedBackground />

      <div className="z-10 w-full max-w-5xl mx-auto space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white mb-4">
              Generate Viral AI <br className="hidden md:block" />
              <span className="text-gradient-accent">UGC Ads in Seconds</span>
            </h1>
            <p className="text-xl text-white/70 max-w-2xl mx-auto font-light">
              Turn a simple product idea into hooks, scripts, storyboards, and social-ready creatives using AI.
            </p>
          </motion.div>
        </div>

        {/* Dynamic Content Area */}
        <div className="w-full relative min-h-[500px]">
          <AnimatePresence mode="wait">
            {!results ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <UGCForm onSubmit={handleGenerate} isLoading={isGenerating} />
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <GenerationResults data={results} onRegenerate={() => setResults(null)} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
