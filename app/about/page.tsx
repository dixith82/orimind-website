"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const team = [
  {
    name: "Dr. Elena Chen",
    role: "Chief Executive Officer",
    bio: "Former AI Research Lead at DeepMind with 15+ years in machine learning and neural architectures.",
    image: "/team/elena.jpg"
  },
  {
    name: "Marcus Williams",
    role: "Chief Technology Officer",
    bio: "Ex-Google Brain engineer, specialized in distributed systems and large-scale AI infrastructure.",
    image: "/team/marcus.jpg"
  },
  {
    name: "Dr. Aisha Patel",
    role: "Head of Research",
    bio: "PhD from MIT, pioneering work in multi-agent systems and cognitive architectures.",
    image: "/team/aisha.jpg"
  },
  {
    name: "James Liu",
    role: "VP of Engineering",
    bio: "Former Stripe engineering lead, expert in building scalable, production-grade AI systems.",
    image: "/team/james.jpg"
  },
  {
    name: "Dr. Sarah Okonkwo",
    role: "AI Safety Lead",
    bio: "Leading researcher in AI alignment and safety, former Anthropic research scientist.",
    image: "/team/sarah.jpg"
  },
  {
    name: "David Kim",
    role: "Head of Product",
    bio: "10+ years building developer tools at Vercel, GitHub, and Linear.",
    image: "/team/david.jpg"
  }
]

const values = [
  {
    title: "Safety First",
    description: "We believe AI should be developed with safety as a core principle, not an afterthought. Every system we build undergoes rigorous alignment testing."
  },
  {
    title: "Open Research",
    description: "We publish our findings and contribute to the broader AI research community. Knowledge sharing accelerates progress for everyone."
  },
  {
    title: "Human-Centric Design",
    description: "AI should augment human capabilities, not replace them. We design systems that work alongside people, enhancing their potential."
  },
  {
    title: "Relentless Innovation",
    description: "We push the boundaries of what's possible, questioning assumptions and exploring new paradigms in artificial intelligence."
  }
]

const milestones = [
  { year: "2021", event: "OriMind founded by a team of AI researchers and engineers" },
  { year: "2022", event: "First research paper published on multi-agent coordination" },
  { year: "2023", event: "Series A funding of $50M led by Sequoia Capital" },
  { year: "2024", event: "Launch of infinall.ai platform beta with 1000+ early adopters" },
  { year: "2025", event: "infinall.ai reaches 100,000 active users worldwide" },
  { year: "2026", event: "Series B funding, expanding team to 200+ researchers and engineers" }
]

export default function AboutPage() {
  return (
    <>
      <Navigation />
      
      <main className="min-h-screen bg-white pt-24">
        {/* Hero */}
        <section className="relative py-24 overflow-hidden bg-white">
          <div className="container mx-auto px-6 relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <span className="inline-block px-4 py-2 border border-gray-200 text-sm text-gray-500 mb-6">
                About OriMind
              </span>
              
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-balance text-gray-900">
                Building the future of
                <span className="block text-gray-400">
                  artificial intelligence
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                We are a team of researchers, engineers, and visionaries dedicated to 
                developing safe, powerful AI systems that augment human capabilities 
                and solve humanity's greatest challenges.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Our Mission</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  To create AI systems that are not just intelligent, but truly beneficial 
                  to humanity. We envision a future where AI and humans work together 
                  seamlessly, each amplifying the other's strengths.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Our flagship product, infinall.ai, represents this vision—a platform 
                  where autonomous agents collaborate with humans to accomplish tasks 
                  that were previously impossible.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative aspect-square rounded-2xl overflow-hidden border border-gray-200 bg-gray-50"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gray-200 blur-3xl opacity-30" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-32 h-32 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Values</h2>
              <p className="text-xl text-gray-600">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 border border-gray-200 bg-white hover:border-gray-300 transition-colors"
                >
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Our Journey</h2>
              <p className="text-xl text-gray-600">
                From research lab to industry leader
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto">
              {milestones.map((milestone, i) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 pb-8 last:pb-0"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-gray-400" />
                    {i < milestones.length - 1 && (
                      <div className="w-px h-full bg-gray-200" />
                    )}
                  </div>
                  <div className="pb-8">
                    <span className="text-sm text-gray-500 font-mono">{milestone.year}</span>
                    <p className="text-lg text-gray-900 mt-1">{milestone.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">Leadership Team</h2>
              <p className="text-xl text-gray-600">
                World-class talent building world-changing technology
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group text-center"
                >
                  <div className="aspect-square rounded-full overflow-hidden mb-4 bg-gray-100 border border-gray-200 w-48 h-48 mx-auto flex items-center justify-center">
                    <span className="text-4xl font-bold text-gray-400">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold mb-1 text-gray-900">{member.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="py-24 border-t border-gray-200 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Join Our Team</h2>
              <p className="text-xl text-gray-600 mb-8">
                We're always looking for exceptional talent to help us build the future of AI.
                If you're passionate about pushing boundaries, we'd love to hear from you.
              </p>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-8 py-4 border border-gray-300 text-gray-900 font-medium hover:bg-gray-50 transition-colors"
              >
                View Open Positions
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