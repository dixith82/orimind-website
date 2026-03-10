'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Code, Sparkles, Zap, Shield } from 'lucide-react'

interface StorySection {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  code?: string
}

const storySections: StorySection[] = [
  {
    id: 'connect',
    title: 'Connect in Seconds',
    description: 'Integrate infinall.ai into your application with just a few lines of code. Our SDK handles authentication, retries, and error handling automatically.',
    icon: <Zap className="w-6 h-6" />,
    code: `import { infinall } from '@infinall/sdk'

const client = infinall.init({
  apiKey: process.env.INFINALL_API_KEY
})`,
  },
  {
    id: 'create',
    title: 'Create Intelligent Agents',
    description: 'Define custom AI agents with specific capabilities. Each agent can be configured with unique skills, knowledge bases, and behavior patterns.',
    icon: <Sparkles className="w-6 h-6" />,
    code: `const agent = client.createAgent({
  name: 'CodeReviewer',
  capabilities: [
    'code-analysis',
    'security-audit'
  ]
})`,
  },
  {
    id: 'orchestrate',
    title: 'Orchestrate Workflows',
    description: 'Chain multiple agents together to create powerful workflows. Our orchestration engine handles coordination, context sharing, and parallel execution.',
    icon: <Code className="w-6 h-6" />,
    code: `const workflow = client.workflow([
  agent.analyze(code),
  agent.suggest(improvements),
  agent.apply(changes)
])

await workflow.run()`,
  },
  {
    id: 'deploy',
    title: 'Deploy with Confidence',
    description: 'Ship to production with enterprise-grade security, monitoring, and scalability built-in. We handle the infrastructure so you can focus on building.',
    icon: <Shield className="w-6 h-6" />,
    code: `// That's it! Your AI-powered
// application is ready.
// 
// - Auto-scaling
// - 99.99% uptime SLA
// - SOC 2 Type II certified`,
  },
]

function StoryCard({ section, index }: { section: StorySection; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 1])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1])
  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [index % 2 === 0 ? -50 : 50, 0, 0]
  )

  return (
    <motion.div
      ref={cardRef}
      style={{ opacity, scale, x }}
      className="grid md:grid-cols-2 gap-12 items-center py-20"
    >
      <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 glass rounded-full">
          <span className="text-purple-400">{section.icon}</span>
          <span className="text-sm text-muted-foreground">Step {index + 1}</span>
        </div>
        
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          {section.title}
        </h3>
        
        <p className="text-lg text-muted-foreground leading-relaxed">
          {section.description}
        </p>
      </div>

      <div className={`${index % 2 === 1 ? 'md:order-1' : ''}`}>
        {section.code && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden glass-strong"
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-2 text-xs text-muted-foreground">example.ts</span>
            </div>
            <pre className="p-6 text-sm font-mono overflow-x-auto">
              <code className="text-muted-foreground">
                {section.code.split('\n').map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + i * 0.1 }}
                    viewport={{ once: true }}
                    className="leading-relaxed"
                  >
                    {line.includes('//') ? (
                      <span className="text-muted-foreground/50">{line}</span>
                    ) : line.includes('import') || line.includes('const') || line.includes('await') ? (
                      <>
                        <span className="text-purple-400">{line.split(' ')[0]}</span>
                        <span> {line.split(' ').slice(1).join(' ')}</span>
                      </>
                    ) : (
                      line
                    )}
                  </motion.div>
                ))}
              </code>
            </pre>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export function ScrollStorytelling() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={containerRef} className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-purple-950/5 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            How It <span className="gradient-text">Works</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Go from idea to production in minutes with our streamlined workflow
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          {storySections.map((section, index) => (
            <StoryCard key={section.id} section={section} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
