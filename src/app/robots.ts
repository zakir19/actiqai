import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://actiq.ai'

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/api/', '/dashboard/', '/meetings/', '/agents/'], // Disallow private app routes if needed
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
