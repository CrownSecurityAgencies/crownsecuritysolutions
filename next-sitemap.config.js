/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://crownsecuritysolutions.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  additionalSitemaps: ['https://crownsecuritysolutions.com/sitemap-locations.xml'],
  exclude: ['/_next/*', '/api/*', '/thank-you', '/thank-you/', '/security-assessment', '/security-assessment/'],
  additionalPaths: async () => [
    { loc: '/security-services-in-mumbai/', changefreq: 'monthly', priority: 0.85 },
    { loc: '/security-services-in-thane/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-bhiwandi/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-panvel/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-guard-in-dombivli/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-guard-in-vasai-virar/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-kalyan/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-mira-bhayandar/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-navi-mumbai/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/security-services-in-palghar/', changefreq: 'monthly', priority: 0.8 },
    { loc: '/blog/', changefreq: 'weekly', priority: 0.7 },
    { loc: '/blog/corporate-office-security-risk-assessment/', changefreq: 'monthly', priority: 0.7 },
    { loc: '/blog/how-to-choose-the-best-security-agency-for-your-factory-or-industrial-facility/', changefreq: 'monthly', priority: 0.7 },
    { loc: '/blog/industrial-security-checklist-factories/', changefreq: 'monthly', priority: 0.7 },
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
};
