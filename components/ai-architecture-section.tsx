'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Brain, Cpu, Database, Globe, Layers, Network, Workflow, Zap, ChevronDown } from 'lucide-react'

interface ArchitectureNode {
  id: string
  label: string
  description: string
  icon: React.ReactNode
  layer: number
}

const architectureLayers = [
  {
    layer: 1,
    label: 'Interface Layer',
    nodes: [
      {
        id: 'ui',
        label: 'User Interface',
        description: 'Natural language interface for seamless human-AI interaction',
        icon: <Globe className="w-5 h-5" />,
      },
    ],
  },
  {
    layer: 2,
    label: 'Processing Layer',
    nodes: [
      {
        id: 'agents',
        label: 'AI Agents',
        description: 'Specialized agents for coding, content, automation, and research',
        icon: <Brain className="w-5 h-5" />,
      },
      {
        id: 'multimodal',
        label: 'Multimodal Processing',
        description: 'Process text, images, audio, and video inputs seamlessly',
        icon: <Layers className="w-5 h-5" />,
      },
    ],
  },
  {
    layer: 3,
    label: 'Orchestration Layer',
    nodes: [
      {
        id: 'orchestration',
        label: 'Orchestration Engine',
        description: 'Intelligent routing and coordination of AI workflows',
        icon: <Workflow className="w-5 h-5" />,
      },
    ],
  },
  {
    layer: 4,
    label: 'Core Layer',
    nodes: [
      {
        id: 'knowledge',
        label: 'Knowledge Graph',
        description: 'Structured knowledge base with semantic relationships',
        icon: <Network className="w-5 h-5" />,
      },
      {
        id: 'compute',
        label: 'Neural Compute',
        description: 'Distributed inference with optimized GPU acceleration',
        icon: <Cpu className="w-5 h-5" />,
      },
    ],
  },
  {
    layer: 5,
    label: 'Integration Layer',
    nodes: [
      {
        id: 'external',
        label: 'External Integrations',
        description: 'Connect to APIs, databases, and third-party services',
        icon: <Database className="w-5 h-5" />,
      },
    ],
  },
]

function ArchitectureNodeCard({ 
  node, 
  isHovered, 
  onHover, 
  onLeave,
  delay 
}: {
  node: ArchitectureNode
  isHovered: boolean
  onHover: () => void
  onLeave: () => void
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="relative"
    >
      <motion.div
        whileHover={{ scale: 1.02, y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className={`relative p-4 sm:p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
          isHovered
            ? 'bg-white border-gray-300 shadow-lg'
            : 'bg-white/5 border-gray-800 hover:border-gray-600'
        }`}
      >
        <div className="flex items-start gap-4">
          <motion.div
            animate={{
              backgroundColor: isHovered ? '#ffffff' : '#1f1f1f',
            }}
            className={`flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
              isHovered ? 'bg-white' : 'bg-gray-800'
            }`}
          >
            <span className={isHovered ? 'text-black' : 'text-gray-400'}>
              {node.icon}
            </span>
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <h4 className={`font-semibold text-sm sm:text-base mb-1 truncate ${
              isHovered ? 'text-black' : 'text-white'
            }`}>
              {node.label}
            </h4>
            <p className={`text-xs sm:text-sm line-clamp-2 ${
              isHovered ? 'text-gray-600' : 'text-gray-400'
            }`}>
              {node.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ConnectionArrow({ delay }: { delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.3, delay }}
      viewport={{ once: true }}
      className="flex justify-center py-2 sm:py-4"
    >
      <div className="relative">
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-gray-500/20 to-transparent blur-sm" />
      </div>
    </motion.div>
  )
}

export function AIArchitectureSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [50, -50])

  return (
    <section ref={containerRef} className="relative py-16 sm:py-24 lg:py-32 overflow-hidden bg-black">
      {/* Background grid - Black/White */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      <motion.div style={{ y }} className="container mx-auto px-4 sm:px-6 relative">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-4 sm:mb-6 border border-white/10 bg-white/5 rounded-full"
          >
            <Zap className="w-4 h-4 text-white/60" />
            <span className="text-sm text-white/60">Architecture</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance text-white"
          >
            AI System <span className="text-white/40">Architecture</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-base sm:text-lg text-white/40 max-w-2xl mx-auto text-pretty"
          >
            A multi-layered neural architecture designed for scalability, 
            reliability, and intelligent orchestration
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Architecture Layers */}
          {architectureLayers.map((layer, layerIndex) => (
            <div key={layer.layer}>
              {/* Layer Label */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: layerIndex * 0.1 }}
                viewport={{ once: true }}
                className="mb-3 sm:mb-4"
              >
                <span className="text-xs font-medium text-white/40 uppercase tracking-wider">
                  Layer {layer.layer} — {layer.label}
                </span>
              </motion.div>

              {/* Nodes Grid */}
              <div className={`grid gap-3 sm:gap-4 ${
                layer.nodes.length === 1 
                  ? 'grid-cols-1 max-w-md mx-auto' 
                  : 'grid-cols-1 sm:grid-cols-2'
              }`}>
                {layer.nodes.map((node, nodeIndex) => (
                  <ArchitectureNodeCard
                    key={node.id}
                    node={{ ...node, layer: layer.layer }}
                    isHovered={hoveredNode === node.id}
                    onHover={() => setHoveredNode(node.id)}
                    onLeave={() => setHoveredNode(null)}
                    delay={layerIndex * 0.1 + nodeIndex * 0.05}
                  />
                ))}
              </div>

              {/* Connection Arrow (except for last layer) */}
              {layerIndex < architectureLayers.length - 1 && (
                <ConnectionArrow delay={layerIndex * 0.1 + 0.2} />
              )}
            </div>
          ))}

          {/* Data Flow Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-8 sm:mt-12 text-center"
          >
            <div className="inline-flex items-center gap-3 px-4 sm:px-6 py-3 border border-white/10 bg-white/5 rounded-full">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-2 h-2 rounded-full bg-white/60"
              />
              <span className="text-xs sm:text-sm text-white/40">
                Real-time data flow — Processing latency {'<'} 50ms
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}