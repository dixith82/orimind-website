"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const papers = [
  {
    title: "Multi-Agent Coordination in Complex Environments",
    authors: ["Dr. Aisha Patel", "Dr. Elena Chen", "Marcus Williams"],
    abstract: "We present a novel framework for coordinating multiple AI agents in dynamic, uncertain environments. Our approach achieves state-of-the-art performance on collaborative task benchmarks.",
    date: "March 2026",
    category: "Multi-Agent Systems",
    arxiv: "2603.01234"
  },
  {
    title: "Efficient Memory Architectures for Long-Context Reasoning",
    authors: ["James Liu", "Dr. Sarah Okonkwo"],
    abstract: "This paper introduces a hierarchical memory architecture that enables efficient reasoning over extended contexts while maintaining constant memory overhead.",
    date: "February 2026",
    category: "Architecture",
    arxiv: "2602.05678"
  },
  {
    title: "Safety Guarantees for Autonomous Agent Systems",
    authors: ["Dr. Sarah Okonkwo", "Dr. Elena Chen"],
    abstract: "We develop formal verification methods for ensuring safety properties in autonomous agent systems, with applications to real-world deployment scenarios.",
    date: "January 2026",
    category: "AI Safety",
    arxiv: "2601.09012"
  },
  {
    title: "Self-Improving Code Generation Through Recursive Refinement",
    authors: ["Marcus Williams", "Dr. Aisha Patel"],
    abstract: "We demonstrate how AI systems can iteratively improve their code generation capabilities through a novel self-critique and refinement process.",
    date: "December 2025",
    category: "Code Generation",
    arxiv: "2512.03456"
  },
  {
    title: "Interpretable Decision Making in Neural Networks",
    authors: ["Dr. Elena Chen", "David Kim"],
    abstract: "This work presents new techniques for understanding and interpreting the decision-making processes of large neural networks.",
    date: "November 2025",
    category: "Interpretability",
    arxiv: "2511.07890"
  },
  {
    title: "Scalable Training Methods for Multi-Modal Agents",
    authors: ["James Liu", "Dr. Aisha Patel", "Marcus Williams"],
    abstract: "We introduce efficient training methodologies that enable the development of agents capable of processing and reasoning across multiple modalities.",
    date: "October 2025",
    category: "Training",
    arxiv: "2510.11234"
  }
]

const categories = ["All", "Multi-Agent Systems", "Architecture", "AI Safety", "Code Generation", "Interpretability", "Training"]

export default function ResearchPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredPapers = selectedCategory === "All"
    ? papers
    : papers.filter(paper => paper.category === selectedCategory)

  return (
    <>
      <Navigation />
      
      <main className="min-h-screen bg-white pt-24">
        {/* Hero */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-2 border border-gray-200 text-sm text-gray-500 mb-6">
                Research
              </span>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-gray-900">
                Advancing the
                <span className="block text-gray-400">
                  science of AI
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Our research team publishes groundbreaking work in multi-agent systems, 
                AI safety, and neural architectures. Explore our latest publications 
                and contribute to the future of artificial intelligence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category, i) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 rounded-full text-sm transition-all ${
                    selectedCategory === category
                      ? "bg-gray-900 text-white"
                      : "border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Papers */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto space-y-6">
              {filteredPapers.map((paper, i) => (
                <motion.article
                  key={paper.arxiv}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 border border-gray-200 bg-white hover:border-gray-300 transition-all group"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="px-3 py-1 text-xs bg-gray-100 text-gray-700 border border-gray-200">
                      {paper.category}
                    </span>
                    <span className="text-sm text-gray-500">{paper.date}</span>
                  </div>
                  
                  <h2 className="text-2xl font-semibold mb-3 text-gray-900 group-hover:text-gray-700 transition-colors">
                    {paper.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {paper.abstract}
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {paper.authors.map(author => (
                        <span key={author} className="text-sm text-gray-500">
                          {author}
                          {paper.authors.indexOf(author) < paper.authors.length - 1 && ","}
                        </span>
                      ))}
                    </div>
                    
                    <Link
                      href={`https://arxiv.org/abs/${paper.arxiv}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 transition-colors"
                    >
                      arXiv:{paper.arxiv}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Open Source */}
        <section className="py-24 bg-gray-50 border-t border-gray-200">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Open Source</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We believe in open collaboration. Explore our open-source projects 
                and contribute to advancing AI research.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {[
                {
                  name: "agent-core",
                  description: "Core framework for building autonomous AI agents with multi-modal capabilities.",
                  stars: "12.4k",
                  language: "Python"
                },
                {
                  name: "memory-arch",
                  description: "Efficient memory architectures for long-context reasoning in neural networks.",
                  stars: "8.2k",
                  language: "Python"
                },
                {
                  name: "safety-eval",
                  description: "Comprehensive evaluation suite for testing AI system safety properties.",
                  stars: "5.7k",
                  language: "TypeScript"
                }
              ].map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={`https://github.com/orimind/${repo.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 border border-gray-200 bg-white hover:border-gray-300 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                    <span className="font-mono text-sm text-gray-900">{repo.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                    {repo.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <span className={`w-3 h-3 rounded-full ${repo.language === 'Python' ? 'bg-gray-600' : 'bg-gray-500'}`} />
                      {repo.language}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* Collaborate CTA */}
        <section className="py-24 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Collaborate With Us</h2>
              <p className="text-xl text-gray-600 mb-8">
                We're always looking for research collaborations with academic institutions 
                and industry partners. Let's advance AI together.
              </p>
              <Link
                href="mailto:research@orimind.ai"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-medium hover:bg-gray-800 transition-colors"
              >
                Get in Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}