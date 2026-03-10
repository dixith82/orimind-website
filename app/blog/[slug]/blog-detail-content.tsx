'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Linkedin, Link2 } from 'lucide-react'
import { BlogPost } from '@/lib/blog-data'
import { Footer } from '@/components/footer'

interface BlogDetailContentProps {
  post: BlogPost
}

export function BlogDetailContent({ post }: BlogDetailContentProps) {
  const handleShare = (platform: 'twitter' | 'linkedin' | 'copy') => {
    const url = window.location.href
    const text = post.title

    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
        break
      case 'copy':
        navigator.clipboard.writeText(url)
        break
    }
  }

  return (
    <main className="min-h-screen bg-white pt-24">
      <article className="container mx-auto px-6">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="px-4 py-1.5 text-sm font-medium rounded-full bg-gray-100 text-gray-700">
              {post.category}
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance text-gray-900">
            {post.title}
          </h1>

          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="font-bold text-gray-600">{post.author.name[0]}</span>
              </div>
              <div className="text-left">
                <div className="font-medium text-gray-900">{post.author.name}</div>
                <div className="text-xs text-gray-500">{post.author.role}</div>
              </div>
            </div>
            <div className="w-px h-8 bg-gray-200" />
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </motion.header>

        {/* Featured Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="aspect-video rounded-2xl bg-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-gray-400">{post.title[0]}</span>
              </div>
              <span className="text-gray-400">{post.category}</span>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="prose prose-lg max-w-none">
            <div
              className="
                [&>h1]:text-3xl [&>h1]:font-bold [&>h1]:mb-6 [&>h1]:mt-12 [&>h1]:text-gray-900
                [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:mb-4 [&>h2]:mt-10 [&>h2]:text-gray-800
                [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:mb-3 [&>h3]:mt-8 [&>h3]:text-gray-800
                [&>p]:text-gray-600 [&>p]:leading-relaxed [&>p]:mb-6
                [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:text-gray-600 [&>ul>li]:mb-2
                [&>ol]:list-decimal [&>ol]:pl-6 [&>ol]:mb-6 [&>ol>li]:text-gray-600 [&>ol>li]:mb-2
                [&>blockquote]:border-l-4 [&>blockquote]:border-gray-300 [&>blockquote]:pl-6 [&>blockquote]:italic [&>blockquote]:text-gray-600 [&>blockquote]:my-8
                [&>pre]:bg-gray-50 [&>pre]:rounded-xl [&>pre]:p-4 [&>pre]:overflow-x-auto [&>pre]:my-6 [&>pre]:text-sm [&>pre]:font-mono [&>pre]:border [&>pre]:border-gray-200
                [&>code]:bg-gray-100 [&>code]:px-2 [&>code]:py-0.5 [&>code]:rounded [&>code]:text-gray-800 [&>code]:text-sm
                [&>table]:w-full [&>table]:my-8 [&>table]:border-collapse
                [&>table>thead>tr>th]:text-left [&>table>thead>tr>th]:p-3 [&>table>thead>tr>th]:border-b [&>table>thead>tr>th]:border-gray-200 [&>table>thead>tr>th]:text-gray-900
                [&>table>tbody>tr>td]:p-3 [&>table>tbody>tr>td]:border-b [&>table>tbody>tr>td]:border-gray-100 [&>table>tbody>tr>td]:text-gray-600
                [&>hr]:border-gray-200 [&>hr]:my-12
                [&>a]:text-gray-900 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-gray-700
                [&>strong]:text-gray-900 [&>strong]:font-semibold
              "
              dangerouslySetInnerHTML={{ 
                __html: post.content
                  .replace(/^# /gm, '<h1>')
                  .replace(/^## /gm, '<h2>')
                  .replace(/^### /gm, '<h3>')
                  .replace(/\n\n/g, '</p><p>')
                  .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>')
                  .replace(/`([^`]+)`/g, '<code>$1</code>')
                  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
                  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
                  .replace(/^- /gm, '<li>')
                  .replace(/<li>([^\n]+)/g, '<li>$1</li>')
                  .replace(/^> /gm, '<blockquote>')
                  .replace(/---/g, '<hr>')
              }}
            />
          </div>

          {/* Share */}
          <div className="flex items-center justify-between py-8 mt-12 border-t border-gray-200">
            <div className="flex items-center gap-2 text-gray-500">
              <Share2 className="w-4 h-4" />
              <span className="text-sm">Share this article</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleShare('twitter')}
                className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                aria-label="Share on Twitter"
              >
                <Twitter className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleShare('copy')}
                className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:border-gray-300 transition-colors"
                aria-label="Copy link"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Author */}
          <div className="border border-gray-200 rounded-2xl p-8 mb-20 bg-gray-50">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-gray-500">{post.author.name[0]}</span>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Written by</div>
                <div className="text-xl font-semibold mb-1 text-gray-900">{post.author.name}</div>
                <div className="text-gray-500 mb-4">{post.author.role}</div>
                <p className="text-sm text-gray-600">
                  Contributing to the future of AI at OriMind. Passionate about building 
                  intelligent systems that augment human capabilities.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </article>

      <Footer />
    </main>
  )
}