"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const jobs = [
  {
    id: 1,
    title: "Senior Machine Learning Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Build and optimize large-scale ML systems powering our agent platform."
  },
  {
    id: 2,
    title: "AI Research Scientist",
    department: "Research",
    location: "Remote",
    type: "Full-time",
    description: "Conduct cutting-edge research in multi-agent systems and reasoning."
  },
  {
    id: 3,
    title: "Staff Frontend Engineer",
    department: "Engineering",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Create beautiful, performant interfaces for our AI products."
  },
  {
    id: 4,
    title: "AI Safety Researcher",
    department: "Research",
    location: "Remote",
    type: "Full-time",
    description: "Develop methods to ensure AI systems are safe and aligned."
  },
  {
    id: 5,
    title: "Product Designer",
    department: "Design",
    location: "San Francisco, CA",
    type: "Full-time",
    description: "Design intuitive experiences for human-AI collaboration."
  },
  {
    id: 6,
    title: "DevOps Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    description: "Build and maintain infrastructure for AI model deployment."
  }
]

const benefits = [
  {
    title: "Competitive Compensation",
    description: "Top-tier salary, equity, and performance bonuses"
  },
  {
    title: "Health & Wellness",
    description: "Comprehensive health, dental, and vision coverage"
  },
  {
    title: "Flexible Work",
    description: "Remote-first with optional SF office space"
  },
  {
    title: "Learning Budget",
    description: "$5,000 annual budget for conferences and courses"
  },
  {
    title: "Unlimited PTO",
    description: "Take the time you need to recharge"
  },
  {
    title: "Equipment",
    description: "Top-of-the-line hardware and software"
  }
]

const departments = ["All", "Engineering", "Research", "Design", "Product"]

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState("All")

  const filteredJobs = selectedDept === "All" 
    ? jobs 
    : jobs.filter(job => job.department === selectedDept)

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
                Careers
              </span>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-gray-900">
                Build the future
                <span className="block text-gray-400">
                  with us
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Join a team of world-class researchers and engineers working on 
                the most challenging problems in artificial intelligence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 border-t border-gray-200 bg-gray-50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Why OriMind?</h2>
              <p className="text-xl text-gray-600">
                We take care of our team so they can focus on what matters
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 border border-gray-200 bg-white"
                >
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-4 text-gray-900">Open Positions</h2>
              <p className="text-xl text-gray-600">
                Find your next opportunity
              </p>
            </motion.div>

            {/* Department Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {departments.map((dept, i) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-5 py-2 rounded-full text-sm transition-all ${
                    selectedDept === dept
                      ? "bg-gray-900 text-white"
                      : "border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900"
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            {/* Job Listings */}
            <div className="max-w-3xl mx-auto space-y-4">
              {filteredJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="block p-6 border border-gray-200 bg-white hover:border-gray-300 transition-all group"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1 text-gray-900 group-hover:text-gray-700 transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {job.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700">
                          {job.department}
                        </span>
                        <span className="px-2 py-1 text-xs bg-gray-100 text-gray-700">
                          {job.location}
                        </span>
                        <span className="px-2 py-1 text-xs border border-gray-200 text-gray-600">
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-24 border-t border-gray-200 bg-gray-50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl font-bold mb-6 text-gray-900">{"Don't see a fit?"}</h2>
              <p className="text-xl text-gray-600 mb-8">
                {"We're always looking for exceptional talent. Send us your resume and let us know how you can contribute to OriMind."}
              </p>
              <Link
                href="mailto:careers@orimind.ai"
                className="inline-flex items-center gap-2 px-8 py-4 border border-gray-300 text-gray-900 font-medium hover:bg-gray-100 transition-colors"
              >
                Send General Application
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