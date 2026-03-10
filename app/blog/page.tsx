import { Metadata } from 'next'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Footer } from '@/components/footer'
import { Navigation } from '@/components/navigation'

export const metadata: Metadata = {
  title: 'Blog | OriMind Research',
  description: 'Latest insights, research papers, and updates from the OriMind team on AI, machine learning, and the future of intelligent systems.',
}

// Temporary blog data - will be replaced by CMS
const blogPosts = [
  {
    id: 1,
    title: 'Introducing infinall.ai: The Next Generation AI Platform',
    excerpt: 'Today we\'re announcing infinall.ai, a unified platform that brings together specialized AI agents to augment human capabilities across coding, content creation, research, and automation.',
    date: '2026-03-01',
    readTime: '5 min read',
    category: 'Product',
    slug: 'introducing-infinall-ai',
    author: 'Dr. Elena Chen',
    image: '/blog/infinall-launch.jpg'
  },
  {
    id: 2,
    title: 'Multi-Agent Systems: The Future of AI Collaboration',
    excerpt: 'How multiple AI agents working together can solve complex problems that single models cannot, and why we\'re building our architecture around agent collaboration.',
    date: '2026-02-15',
    readTime: '8 min read',
    category: 'Research',
    slug: 'multi-agent-systems-future',
    author: 'Dr. Aisha Patel',
    image: '/blog/multi-agent.jpg'
  },
  {
    id: 3,
    title: 'Building Safe AI: Our Approach to Alignment',
    excerpt: 'Safety isn\'t an afterthought at OriMind. Learn about our rigorous testing framework and alignment techniques that ensure our AI systems behave as intended.',
    date: '2026-02-01',
    readTime: '6 min read',
    category: 'AI Safety',
    slug: 'building-safe-ai',
    author: 'Dr. Sarah Okonkwo',
    image: '/blog/ai-safety.jpg'
  },
  {
    id: 4,
    title: 'How AI is Transforming Software Development',
    excerpt: 'From code generation to automated debugging, we explore how AI agents are changing the way developers work and what this means for the future of software.',
    date: '2026-01-20',
    readTime: '7 min read',
    category: 'Engineering',
    slug: 'ai-transforming-development',
    author: 'Marcus Williams',
    image: '/blog/ai-development.jpg'
  },
  {
    id: 5,
    title: 'The Architecture Behind infinall.ai',
    excerpt: 'A deep dive into the technical architecture that powers infinall.ai, from our neural compute layer to the orchestration engine that coordinates multiple agents.',
    date: '2026-01-10',
    readTime: '10 min read',
    category: 'Engineering',
    slug: 'architecture-behind-infinall',
    author: 'James Liu',
    image: '/blog/architecture.jpg'
  },
  {
    id: 6,
    title: 'Open Source AI: Why We\'re Committed to Transparency',
    excerpt: 'At OriMind, we believe in open collaboration. Learn about our open-source projects and why transparency is crucial for responsible AI development.',
    date: '2025-12-15',
    readTime: '4 min read',
    category: 'Community',
    slug: 'open-source-ai',
    author: 'David Kim',
    image: '/blog/open-source.jpg'
  },
]

const categories = ['All', 'Product', 'Research', 'Engineering', 'AI Safety', 'Community']

export default function BlogPage() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-white pt-24">
        {/* Hero */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Insights from{' '}
                <span className="text-gray-400">OriMind</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                The latest research, product updates, and thinking from our team on the future of AI.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="pb-8">
          <div className="container mx-auto px-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`px-5 py-2 rounded-full text-sm transition-all ${
                    category === 'All'
                      ? 'bg-gray-900 text-white'
                      : 'border border-gray-200 text-gray-600 hover:border-gray-300 hover:text-gray-900'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {blogPosts.map((post, index) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group"
                >
                  <article className="h-full flex flex-col border border-gray-200 rounded-2xl overflow-hidden hover:border-gray-300 transition-all hover:shadow-lg">
                    {/* Image placeholder - will be replaced with actual blog images */}
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <span className="text-gray-400 text-sm">{post.category}</span>
                    </div>
                    
                    <div className="p-6 flex-1 flex flex-col">
                      <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                        <span className="px-3 py-1 bg-gray-100 rounded-full text-xs">
                          {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <h2 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      
                      <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="mt-auto flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          {post.author}
                        </span>
                        <span className="text-sm text-gray-900 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                          Read more
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-24 bg-gray-50 border-t border-gray-200">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Stay Updated
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Get the latest research and product updates from OriMind delivered to your inbox.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:border-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-400 transition-all"
                  required
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors font-medium"
                >
                  Subscribe
                </button>
              </form>
              
              <p className="text-xs text-gray-500 mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}