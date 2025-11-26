import React from 'react'
import { Helmet } from 'react-helmet-async'

const SeoHead = ({ 
  title = 'LearnFlek - Online Learning Platform',
  description = 'Master new skills with expert-led courses. Learn UI/UX design, full-stack development, data science, and more with flexible online learning.',
  keywords = 'online courses, learning, programming, design, development, skills',
  canonicalUrl,
  ogImage = '/og-image.jpg'
}) => {
  const siteUrl = import.meta.env.VITE_SITE_URL || 'https://learnflek.com'
const appName = import.meta.env.VITE_APP_NAME || 'LearnFlek'

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonicalUrl || siteUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl || siteUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="LearnFlek" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional meta tags */}
      <meta name="robots" content="index, follow" />
    </Helmet>
  )
}

export default SeoHead