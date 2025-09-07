"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  Play,
  Pause,
  ArrowRight,
  Users,
  Sparkles,
  Heart,
  Lightbulb,
  Target,
  Share2,
  Quote,
  Brain,
  Zap,
  CheckCircle,
  Star,
  MessageSquare,
  TrendingUp,
  Book,
  Flame,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function LandingPage() {
  const router = useRouter();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentTruth, setCurrentTruth] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [waveAnimation, setWaveAnimation] = useState(Array(40).fill(0));
  const [playingText, setPlayingText] = useState(0);

  // Voice demo texts that cycle through
  const voiceDemoTexts = [
    "So I was sitting in my apartment, looking at this problem that just wouldn't leave me alone...",
    "Every investor meeting felt the same. I had the data, but I couldn't make them feel what I felt.",
    "Three months of sleepless nights later, I finally understood what we were really building.",
    "The breakthrough came when I stopped talking about features and started sharing the truth.",
  ];

  // Rotating founder truths
  const founderTruths = [
    "Every rejection taught me something new about my vision",
    "I'm not building a product, I'm building proof that this matters",
    "The hardest part isn't the code, it's believing it matters",
    "Sometimes I don't know where this is going — but I can't stop building",
    "Every day I choose this uncertainty over someone else's certainty",
  ];

  // Sample testimonials
  const testimonials = [
    {
      quote:
        "BackStory helped me find the words I'd been searching for. My pitch went from forgettable to unforgettable.",
      author: "Sarah Chen",
      role: "Founder, HealthTech Startup",
      sessions: 12,
    },
    {
      quote:
        "Finally, a place where my founder journey makes sense. Not just the wins, but the real story.",
      author: "Marcus Rivera",
      role: "CEO, AI Platform",
      sessions: 8,
    },
    {
      quote:
        "I thought I knew my 'why' until BackStory helped me discover my truth. Game changer.",
      author: "Priya Patel",
      role: "Founder, EdTech",
      sessions: 15,
    },
  ];

  // Rotate truths every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTruth((prev) => (prev + 1) % founderTruths.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [founderTruths.length]);

  // Rotate testimonials every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  // Wave animation for voice player
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setWaveAnimation((prev) => prev.map(() => Math.random() * 60 + 10));
    }, 150);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Cycle through voice demo texts when playing
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setPlayingText((prev) => (prev + 1) % voiceDemoTexts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isPlaying, voiceDemoTexts.length]);

  const handleStartSession = () => {
    router.push("/sign-up");
  };

  const handleSignIn = () => {
    router.push("/sign-in");
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F7F5F2] via-transparent to-[#F7F5F2] opacity-60" />
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-[#E4B08F]/8 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#8B9DC3]/6 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-gradient-to-br from-[#D4735F]/4 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-0 w-full z-50 border-b border-[#F7F5F2] bg-[#FDFCFB]/80 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D4735F] to-[#B85A47] flex items-center justify-center">
                <Flame className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-logo text-[#2C2825]">
                BackStory
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#how-it-works"
                className="text-[#6B6560] hover:text-[#2C2825] transition-colors"
              >
                How it works
              </a>
              <a
                href="#stories"
                className="text-[#6B6560] hover:text-[#2C2825] transition-colors"
              >
                Stories
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={handleSignIn}
                className="text-[#6B6560] hover:text-[#2C2825] hover:bg-[#F7F5F2]"
              >
                Sign In
              </Button>
              <Button
                onClick={handleStartSession}
                className="bg-gradient-to-r from-[#D4735F] to-[#B85A47] hover:from-[#C66A56] hover:to-[#A5533F] text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Start Your Story
              </Button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.h1
                className="text-5xl lg:text-7xl font-serif font-light text-[#2C2825] leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
              >
                Your story deserves
                <br />
                <span className="bg-gradient-to-r from-[#D4735F] via-[#E4B08F] to-[#8B9DC3] bg-clip-text text-transparent">
                  to be told
                </span>
              </motion.h1>

              <motion.p
                className="text-xl lg:text-2xl text-[#6B6560] leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                Not another journaling app. BackStory remembers you, understands
                your journey, and helps you craft the narrative that makes
                investors, customers, and you believe.
              </motion.p>

              <motion.p
                className="text-lg text-[#8B9DC3] italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                &ldquo;The most powerful person in the world is the
                storyteller&rdquo; &mdash; Steve Jobs
              </motion.p>
            </div>

            {/* CTA */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                onClick={handleStartSession}
                className="group relative bg-gradient-to-r from-[#D4735F] to-[#B85A47] 
                          hover:from-[#C66A56] hover:to-[#A5533F] text-white 
                          px-8 py-6 text-lg font-medium rounded-2xl 
                          transition-all duration-300 ease-out
                          hover:scale-105 hover:shadow-2xl hover:shadow-[#D4735F]/30"
              >
                <div className="flex items-center space-x-3">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <Mic className="w-5 h-5" />
                  </motion.div>
                  <span>Start talking</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              className="flex items-center space-x-8 pt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4735F] to-[#8B9DC3] border-2 border-white"
                    />
                  ))}
                </div>
                <span className="text-sm text-[#6B6560] ml-3">
                  Founders sharing their authentic stories
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Rotating Quote */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm border border-[#E4B08F]/20 rounded-3xl p-8 shadow-xl">
              <CardContent className="p-0">
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <Quote className="w-8 h-8 text-[#D4735F]" />
                    <span className="text-lg font-serif font-medium text-[#2C2825]">
                      Real founder, real truth
                    </span>
                  </div>

                  <div className="min-h-[120px] flex items-center">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={currentTruth}
                        className="text-xl font-light text-[#2C2825] leading-relaxed italic"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.8 }}
                      >
                        " &ldquo;{founderTruths[currentTruth]}&rdquo;"
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between text-sm text-[#8B9DC3]">
                    <span>— Anonymous founder via BackStory</span>
                    <div className="flex items-center space-x-1">
                      <Sparkles className="w-4 h-4" />
                      <span>Session insight</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <motion.section
        id="how-it-works"
        className="py-20 px-6 relative z-10"
        style={{ backgroundColor: "#F7F5F2" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-light text-[#2C2825] mb-6">
              How it works
            </h2>
            <p className="text-xl text-[#6B6560] max-w-3xl mx-auto leading-relaxed">
              Three simple steps to transform your scattered thoughts into a
              compelling founder narrative
            </p>
          </motion.div>

          {/* Interactive Voice Player Demo */}
          <motion.div
            className="max-w-4xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-white/90 backdrop-blur-sm border border-[#E4B08F]/20 rounded-3xl p-8 shadow-xl">
              <CardContent className="p-0">
                <div className="text-center space-y-6">
                  {/* Play/Pause Button */}
                  <div className="flex items-center justify-center">
                    <motion.button
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                      style={{
                        backgroundColor: isPlaying ? "#D4735F" : "#8B9DC3",
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isPlaying ? (
                        <Pause className="w-8 h-8 text-white" />
                      ) : (
                        <Play className="w-8 h-8 text-white ml-1" />
                      )}
                    </motion.button>
                  </div>

                  {/* Voice Visualization */}
                  <div className="flex items-center justify-center space-x-1 h-20">
                    {Array.from({ length: 50 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="rounded-full transition-all duration-150"
                        style={{
                          width: "3px",
                          height: isPlaying
                            ? `${waveAnimation[i] || 10}px`
                            : "8px",
                          backgroundColor:
                            isPlaying && waveAnimation[i] > 35
                              ? "#D4735F"
                              : "#8B9DC3",
                          opacity: isPlaying ? 0.8 : 0.3,
                        }}
                        animate={{
                          height: isPlaying
                            ? `${waveAnimation[i] || 10}px`
                            : "8px",
                        }}
                        transition={{ duration: 0.1 }}
                      />
                    ))}
                  </div>

                  {/* Dynamic Text Display */}
                  <div className="min-h-[80px] flex items-center justify-center">
                    {isPlaying ? (
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={playingText}
                          className="text-xl font-light italic leading-relaxed max-w-2xl"
                          style={{ color: "#6B6560" }}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.5 }}
                        >
                          " &ldquo;{voiceDemoTexts[playingText]}&rdquo;"
                        </motion.div>
                      </AnimatePresence>
                    ) : (
                      <motion.div
                        className="text-xl font-light"
                        style={{ color: "#6B6560" }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        Click to hear how a founder's story unfolds
                      </motion.div>
                    )}
                  </div>

                  {/* AI Processing Indicator */}
                  {isPlaying && (
                    <motion.div
                      className="flex items-center justify-center space-x-2 text-sm"
                      style={{ color: "#8B9DC3" }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <Sparkles className="w-4 h-4" />
                      </motion.div>
                      <span>AI is listening and analyzing patterns...</span>
                    </motion.div>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Just start talking",
                description:
                  "No prep needed. Share your thoughts, struggles, wins, and everything in between. BackStory listens and remembers.",
                icon: <Mic className="w-8 h-8" />,
                color: "from-[#D4735F] to-[#B85A47]",
              },
              {
                step: "02",
                title: "AI finds the patterns",
                description:
                  "Our AI identifies your core truths, breakthrough moments, and authentic voice across all your sessions.",
                icon: <Brain className="w-8 h-8" />,
                color: "from-[#8B9DC3] to-[#6B7FA0]",
              },
              {
                step: "03",
                title: "Your story emerges",
                description:
                  "Get your complete founder profile — ready for investors, customers, or just understanding yourself better.",
                icon: <Book className="w-8 h-8" />,
                color: "from-[#E4B08F] to-[#D49C6B]",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.4 }}
              >
                <Card className="bg-white/60 backdrop-blur-sm border border-[#F7F5F2] hover:border-[#E4B08F]/30 rounded-2xl p-8 h-full transition-all duration-300 hover:shadow-xl group">
                  <CardContent className="p-0 space-y-6">
                    <div className="flex items-center space-x-4">
                      <span className="text-3xl font-serif font-light text-[#8B9DC3]">
                        {item.step}
                      </span>
                      <div
                        className={`p-3 rounded-xl bg-gradient-to-r ${item.color} text-white group-hover:scale-110 transition-transform duration-300`}
                      >
                        {item.icon}
                      </div>
                    </div>

                    <h3 className="text-2xl font-serif font-medium text-[#2C2825]">
                      {item.title}
                    </h3>

                    <p className="text-[#6B6560] leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        id="stories"
        className="py-20 px-6 bg-gradient-to-r from-[#F7F5F2] to-[#FDFCFB] relative"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-serif font-light text-[#2C2825] mb-6">
              Founder stories
            </h2>
            <p className="text-xl text-[#6B6560] leading-relaxed">
              See how other founders discovered their narrative
            </p>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-white/80 backdrop-blur-sm border border-[#E4B08F]/20 rounded-3xl p-12">
              <CardContent className="p-0">
                <div className="min-h-[200px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonial}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -30 }}
                      transition={{ duration: 0.8 }}
                      className="space-y-6"
                    >
                      <Quote className="w-12 h-12 text-[#D4735F] mx-auto" />

                      <p className="text-2xl font-light text-[#2C2825] leading-relaxed italic">
                        {testimonials[currentTestimonial].quote}
                      </p>

                      <div className="space-y-2">
                        <p className="font-serif font-medium text-[#2C2825]">
                          {testimonials[currentTestimonial].author}
                        </p>
                        <p className="text-[#8B9DC3]">
                          {testimonials[currentTestimonial].role}
                        </p>
                        <p className="text-sm text-[#6B6560]">
                          {testimonials[currentTestimonial].sessions} sessions
                          completed
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Testimonial indicators */}
                <div className="flex justify-center space-x-2 mt-8">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentTestimonial
                          ? "bg-[#D4735F]"
                          : "bg-[#E4B08F]/30 hover:bg-[#E4B08F]/50"
                      }`}
                      onClick={() => setCurrentTestimonial(index)}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <motion.section
        className="py-20 px-6 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-gradient-to-r from-[#D4735F]/10 to-[#8B9DC3]/10 border border-[#E4B08F]/20 backdrop-blur-sm rounded-3xl">
              <CardContent className="p-12 space-y-8">
                <div className="space-y-8">
                  <h2 className="text-4xl lg:text-5xl font-serif font-light text-[#2C2825]">
                    Ready to find your story?
                  </h2>
                  <div className="space-y-4">
                    <p className="text-xl lg:text-2xl text-[#6B6560] leading-relaxed font-light">
                      For the founder who's building something hard.
                    </p>
                    <p className="text-xl lg:text-2xl text-[#6B6560] leading-relaxed font-light">
                      For the ones with scars. Doubts. Hope. Grit.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-6">
                  <Button
                    onClick={handleStartSession}
                    className="group bg-gradient-to-r from-[#D4735F] to-[#B85A47] hover:from-[#C66A56] hover:to-[#A5533F] text-white px-12 py-6 text-xl rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex items-center space-x-3">
                      <Flame className="w-6 h-6" />
                      <span>Start your story</span>
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-[#F7F5F2] py-12 px-6 relative z-10 bg-[#FDFCFB]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#D4735F] to-[#B85A47] flex items-center justify-center">
                <Flame className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-logo font-medium text-[#2C2825]">
                BackStory
              </span>
              <span className="text-[#8B9DC3] text-sm">
                &mdash; Your story deserves to be told
              </span>
            </div>

            <div className="flex items-center space-x-8 text-sm text-[#6B6560]">
              <button className="hover:text-[#2C2825] transition-colors">
                About
              </button>
              <button className="hover:text-[#2C2825] transition-colors">
                Privacy
              </button>
              <button className="hover:text-[#2C2825] transition-colors">
                Terms
              </button>
              <span>Built with ❤️ by Amit</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
