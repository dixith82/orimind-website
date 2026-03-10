'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Check, Sparkles, Zap, Code, Brain, Workflow, Shield, Globe, Cpu } from 'lucide-react'
import { AgentCards } from '@/components/agent-cards'
import { ProductInterface } from '@/components/product-interface'
import { Footer } from '@/components/footer'

const features = [
  {
    icon: <Code className="w-5 h-5" />,
    title: 'Multi-Language Support',
    description: 'Generate, review, and debug code in 50+ programming languages',
  },
  {
    icon: <Brain className="w-5 h-5" />,
    title: 'Context-Aware AI',
    description: 'Our agents understand your codebase, documentation, and team patterns',
  },
  {
    icon: <Workflow className="w-5 h-5" />,
    title: 'Workflow Automation',
    description: 'Build complex AI pipelines with our visual workflow builder',
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption',
  },
  {
    icon: <Globe className="w-5 h-5" />,
    title: 'Global Infrastructure',
    description: 'Deployed across 40+ regions for minimal latency worldwide',
  },
  {
    icon: <Cpu className="w-5 h-5" />,
    title: 'Optimized Performance',
    description: 'Sub-100ms inference with intelligent caching and routing',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: 'Free',
    description: 'Perfect for individual developers and small projects',
    features: [
      '1,000 API calls/month',
      '2 AI Agents',
      'Community support',
      'Basic analytics',
    ],
    cta: 'Get Started',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$49',
    period: '/month',
    description: 'For teams building production AI applications',
    features: [
      '50,000 API calls/month',
      'Unlimited AI Agents',
      'Priority support',
      'Advanced analytics',
      'Custom workflows',
      'Team collaboration',
    ],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations with advanced requirements',
    features: [
      'Unlimited API calls',
      'Custom model training',
      'Dedicated support',
      'SLA guarantees',
      'On-premise deployment',
      'SSO & advanced security',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
]

export default function ProductPage() {
  const heroRef = useRef<HTMLDivElement>(null)
  
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section - infinall.ai brand colors */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-[#f8f5ff] to-white">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#6366f1]/10 blur-[150px]" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-[#8b5cf6]/10 blur-[100px]" />
        </div>

        <motion.div style={{ y, opacity }} className="container mx-auto px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-[#6366f1]/10 rounded-full"
            >
              <Sparkles className="w-4 h-4 text-[#6366f1]" />
              <span className="text-sm text-[#6366f1] font-medium">infinall.ai</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-gray-900"
            >
              The AI Platform for{' '}
              <span className="text-[#6366f1]">Everything</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
            >
              Build, deploy, and scale AI applications with our unified platform. 
              From code generation to content creation, infinall.ai powers it all.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="#pricing"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-[#6366f1] text-white font-medium rounded-full hover:bg-[#4f46e5] transition-all duration-300 shadow-lg shadow-[#6366f1]/30"
              >
                Start Building
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#6366f1]/20 text-gray-700 font-medium rounded-full hover:bg-[#6366f1]/5 hover:border-[#6366f1]/30 transition-all duration-300"
              >
                View Documentation
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Product Interface - infinall.ai screenshot */}
      <ProductInterface />

      {/* Features Grid - infinall.ai colors */}
      <section className="py-32 relative bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
            >
              Everything You <span className="text-[#6366f1]">Need</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              A complete toolkit for building AI-powered applications
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl border border-[#6366f1]/10 bg-white shadow-lg hover:shadow-[#6366f1]/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#6366f1]/10 to-[#8b5cf6]/10 flex items-center justify-center mb-4">
                  <span className="text-[#6366f1]">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Agent Cards - infinall.ai sub-agents */}
      <AgentCards />

      {/* Pricing Section - infinall.ai colors */}
      <section id="pricing" className="py-32 relative bg-gradient-to-b from-white to-[#f8f5ff]">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
            >
              Simple, Transparent <span className="text-[#6366f1]">Pricing</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Start free and scale as you grow. No hidden fees.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative rounded-2xl p-8 bg-white border ${
                  plan.highlighted
                    ? 'border-[#6366f1] shadow-xl shadow-[#6366f1]/20'
                    : 'border-gray-200'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#6366f1] text-white rounded-full text-sm font-medium">
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">{plan.name}</h3>
                  <p className="text-sm text-gray-600">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  {plan.period && (
                    <span className="text-gray-500">{plan.period}</span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-[#6366f1] flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-full font-medium transition-all ${
                    plan.highlighted
                      ? 'bg-[#6366f1] text-white hover:bg-[#4f46e5] shadow-lg shadow-[#6366f1]/30'
                      : 'border-2 border-[#6366f1]/20 text-gray-700 hover:bg-[#6366f1]/5 hover:border-[#6366f1]/30'
                  }`}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - infinall.ai colors */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative max-w-4xl mx-auto text-center bg-gradient-to-br from-[#6366f1]/5 to-[#8b5cf6]/5 rounded-3xl p-12 md:p-16 border border-[#6366f1]/20"
          >
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#6366f1]/20 blur-[100px]" />
            </div>

            <Sparkles className="w-10 h-10 mx-auto mb-6 text-[#6366f1]" />
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Ready to transform your workflow?
            </h2>
            
            <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
              Join thousands of teams already building the future with infinall.ai
            </p>

            <Link
              href="#pricing"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#6366f1] text-white font-medium rounded-full hover:bg-[#4f46e5] transition-all duration-300 shadow-lg shadow-[#6366f1]/30"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}