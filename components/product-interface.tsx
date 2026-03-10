'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Layers, Terminal, MessageSquare, BarChart3, Settings, Bell, Search, Plus } from 'lucide-react'

export function ProductInterface() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-gradient-to-b from-[#f8f5ff] to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-[#6366f1]/10 rounded-full"
          >
            <Layers className="w-4 h-4 text-[#6366f1]" />
            <span className="text-sm text-[#6366f1] font-medium">infinall.ai Platform</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            An AI <span className="text-[#6366f1]">Operating System</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            A unified interface to orchestrate all your AI workflows, 
            agents, and integrations in one powerful dashboard
          </motion.p>
        </div>

        {/* OS-style window mockup with REAL infinall.ai screenshot */}
        <motion.div
          style={{ y, opacity, scale }}
          className="relative max-w-6xl mx-auto"
        >
          {/* Main window */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-[#6366f1]/20 border border-[#6366f1]/30">
            {/* Window header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#6366f1]/20 bg-white">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#f87171]" />
                <div className="w-3 h-3 rounded-full bg-[#fbbf24]" />
                <div className="w-3 h-3 rounded-full bg-[#34d399]" />
              </div>
              <div className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gray-100">
                <Search className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-500">Search or ask infinall.ai...</span>
              </div>
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-gray-600" />
                <Settings className="w-4 h-4 text-gray-600" />
              </div>
            </div>

            {/* REPLACE THIS WITH YOUR ACTUAL INFINALL.AI SCREENSHOT */}
            <img 
              src="\images\infinall-dashboard.jpg" 
              alt="infinall.ai Dashboard Interface"
              className="w-full"
            />
          </div>

          {/* Floating accent elements - infinall.ai brand colors */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-[#6366f1]/20 blur-3xl"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#8b5cf6]/20 blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  )
}