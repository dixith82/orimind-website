import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'],
    },
    sitemap: `https://${process.env.VERCEL_URL || 'orimind.ai'}/sitemap.xml`,
  }
}
