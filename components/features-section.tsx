'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Cpu, Lock, Zap, Globe, RefreshCw, Shield, Clock, Users, Code } from 'lucide-react'

interface Feature {
  icon: React.ReactNode
  title: string
  description: string
}

const features: Feature[] = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: 'Lightning Fast',
    description: 'Sub-100ms inference latency with globally distributed compute',
  },
  {
    icon: <Lock className="w-5 h-5" />,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption',
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: 'Global Scale',
    description: 'Deployed across 40+ regions for minimal latency worldwide',
  },
  {
    icon: <RefreshCw className="w-5 h-5" />,
    title: 'Auto Scaling',
    description: 'Automatically scales to handle millions of requests',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Privacy First',
    description: 'Your data never leaves your environment. GDPR compliant.',
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: '99.99% Uptime',
    description: 'Built for reliability with redundant infrastructure',
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: 'Team Collaboration',
    description: 'Real-time collaboration with role-based access control',
  },
  {
    icon: <Code className="w-5 h-5" />,
    title: 'API First',
    description: 'Comprehensive REST and GraphQL APIs with SDKs',
  },
]

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="group p-6 rounded-xl bg-white border border-[#6366f1]/10 hover:border-[#6366f1]/30 shadow-lg hover:shadow-[#6366f1]/5 transition-all duration-300"
    >
      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#6366f1]/10 to-[#8b5cf6]/10 flex items-center justify-center mb-4 group-hover:from-[#6366f1]/20 group-hover:to-[#8b5cf6]/20 transition-colors">
        <span className="text-[#6366f1] group-hover:text-[#4f46e5] transition-colors">
          {feature.icon}
        </span>
      </div>
      <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
      <p className="text-sm text-gray-600 leading-relaxed">
        {feature.description}
      </p>
    </motion.div>
  )
}

export function FeaturesSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-gradient-to-b from-white to-[#f8f5ff]">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#6366f1_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-5" />
      
      <motion.div style={{ y }} className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-[#6366f1]/10 rounded-full"
          >
            <Cpu className="w-4 h-4 text-[#6366f1]" />
            <span className="text-sm text-[#6366f1] font-medium">infinall.ai Capabilities</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
          >
            Built for <span className="text-[#6366f1]">Production</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Enterprise-grade infrastructure designed for scale, 
            security, and reliability from day one
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}