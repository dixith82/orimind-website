'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden bg-gradient-to-b from-[#f8f5ff] to-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto text-center"
        >
          {/* Background glow - infinall.ai colors */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#6366f1]/10 blur-[100px]" />
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full bg-[#8b5cf6]/10 blur-[80px]" />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-12 md:p-16 shadow-2xl shadow-[#6366f1]/20 border border-[#6366f1]/20"
          >
            <Sparkles className="w-10 h-10 mx-auto mb-6 text-[#6366f1]" />
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
              Ready to build the future with{' '}
              <span className="text-[#6366f1]">infinall.ai</span>?
            </h2>
            
            <p className="text-lg text-gray-600 mb-10 max-w-xl mx-auto">
              Join thousands of developers and teams already transforming 
              their workflows with next-generation AI capabilities.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/product"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-[#6366f1] text-white font-medium rounded-full hover:bg-[#4f46e5] transition-all duration-300 shadow-lg shadow-[#6366f1]/30"
              >
                Start Building with infinall.ai
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#6366f1]/20 text-gray-700 font-medium rounded-full hover:bg-[#6366f1]/5 hover:border-[#6366f1]/30 transition-all duration-300"
              >
                Read Documentation
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}