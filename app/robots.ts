import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://digitalvyapaar.online' // replace with your actual final domain

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: baseUrl + '/sitemap.xml',
  }
}
