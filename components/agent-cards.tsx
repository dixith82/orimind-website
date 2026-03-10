'use client'

import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Code, PenTool, Workflow, Search, Sparkles } from 'lucide-react'

interface Agent {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  features: string[]
  color: string
  screenshot: string
}

const agents: Agent[] = [
  {
    id: 'coding',
    name: 'AI Coding Agent',
    description: 'Write, review, and debug code across 50+ programming languages with intelligent suggestions',
    icon: <Code className="w-6 h-6" />,
    features: ['Code Generation', 'Bug Detection', 'Refactoring', 'Documentation'],
    color: '#6366f1',
    screenshot: '/images/agents/coding-agent.jpg'
  },
  {
    id: 'content',
    name: 'Content Creation Agent',
    description: 'Generate high-quality content for blogs, marketing, social media, and documentation',
    icon: <PenTool className="w-6 h-6" />,
    features: ['Blog Writing', 'Copywriting', 'SEO Optimization', 'Translation'],
    color: '#8b5cf6',
    screenshot: '/images/agents/content-agent.jpg'
  },
  {
    id: 'automation',
    name: 'Automation Agent',
    description: 'Automate repetitive tasks and create intelligent workflows that adapt to your needs',
    icon: <Workflow className="w-6 h-6" />,
    features: ['Task Automation', 'Workflow Builder', 'Scheduling', 'Integration'],
    color: '#a855f7',
    screenshot: '/images/agents/automation-agent.jpg'
  },
  {
    id: 'research',
    name: 'Research Agent',
    description: 'Analyze data, synthesize information, and generate insights from multiple sources',
    icon: <Search className="w-6 h-6" />,
    features: ['Data Analysis', 'Report Generation', 'Trend Detection', 'Summarization'],
    color: '#3b82f6',
    screenshot: '/images/agents/research-agent.jpg'
  },
]

function AgentCard({ agent, index }: { agent: Agent; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 300,
    damping: 30,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 300,
    damping: 30,
  })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const mouseXPos = (e.clientX - centerX) / rect.width
    const mouseYPos = (e.clientY - centerY) / rect.height
    mouseX.set(mouseXPos)
    mouseY.set(mouseYPos)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="relative group"
    >
      <div className="relative bg-white rounded-2xl p-6 h-full overflow-hidden border border-gray-200 shadow-xl">
        {/* Color accent line */}
        <div 
          className="absolute top-0 left-0 right-0 h-1"
          style={{ backgroundColor: agent.color }}
        />
        
        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <motion.div
            className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
            style={{ backgroundColor: `${agent.color}15` }}
            whileHover={{ scale: 1.1 }}
          >
            <span style={{ color: agent.color }}>{agent.icon}</span>
          </motion.div>

          {/* Agent UI Screenshot - REPLACE WITH ACTUAL SCREENSHOTS */}
          <div className="rounded-lg mb-4 overflow-hidden border border-gray-100">
            <img
              src={agent.screenshot}
              alt={`${agent.name} Interface`}
              className="w-full"
            />
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold mb-2 text-gray-900">
            {agent.name}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {agent.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2">
            {agent.features.map((feature) => (
              <span
                key={feature}
                className="px-3 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function AgentCards() {
  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-b from-white to-[#f8f5ff]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-[#6366f1]/10 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-[#6366f1]" />
            <span className="text-sm text-[#6366f1] font-medium">infinall.ai Agents</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900"
          >
            Meet Your <span className="text-[#6366f1]">AI Team</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Specialized AI agents designed to augment your capabilities and 
            accelerate your workflow across every domain
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {agents.map((agent, index) => (
            <AgentCard key={agent.id} agent={agent} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
