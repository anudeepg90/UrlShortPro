import { useEffect } from 'react';
import { useLocation } from 'wouter';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
  twitterImage?: string;
  noIndex?: boolean;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = "TinyYOUrl - Free URL Shortener with QR Codes & Analytics",
  description = "Create short, memorable links for free. Track clicks, generate QR codes, and manage your URLs with our powerful platform. Perfect for social media, marketing, and business use.",
  keywords = "URL shortener, link shortener, QR code generator, link analytics, social media links, marketing tools, business links, tinyyourl",
  canonical,
  ogImage = "https://tinyyourl.com/og-image.png",
  twitterImage = "https://tinyyourl.com/twitter-image.png",
  noIndex = false
}) => {
  const [location] = useLocation();
  const currentUrl = `https://tinyyourl.com${location}`;
  const canonicalUrl = canonical || currentUrl;

  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    const updatePropertyTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    // Update basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);
    updateMetaTag('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    // Update Open Graph tags
    updatePropertyTag('og:title', title);
    updatePropertyTag('og:description', description);
    updatePropertyTag('og:url', canonicalUrl);
    updatePropertyTag('og:image', ogImage);
    updatePropertyTag('og:type', 'website');
    updatePropertyTag('og:site_name', 'TinyYOUrl');

    // Update Twitter Card tags
    updatePropertyTag('twitter:card', 'summary_large_image');
    updatePropertyTag('twitter:title', title);
    updatePropertyTag('twitter:description', description);
    updatePropertyTag('twitter:image', twitterImage);

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

  }, [title, description, keywords, canonicalUrl, ogImage, twitterImage, noIndex]);

  return null; // This component doesn't render anything
};

// Predefined SEO configurations for different pages
export const seoConfigs = {
  home: {
    title: "TinyYOUrl - Free URL Shortener with QR Codes & Analytics",
    description: "Create short, memorable links for free. Track clicks, generate QR codes, and manage your URLs with our powerful platform. Perfect for social media, marketing, and business use.",
    keywords: "URL shortener, link shortener, QR code generator, link analytics, social media links, marketing tools, business links, tinyyourl"
  },
  features: {
    title: "Features - TinyYOUrl URL Shortener",
    description: "Discover powerful features including bulk URL shortening, advanced analytics, QR code generation, custom aliases, and more. Perfect for businesses and power users.",
    keywords: "URL shortener features, bulk URL shortening, link analytics, QR codes, custom aliases, business tools"
  },
  howItWorks: {
    title: "How It Works - TinyYOUrl URL Shortener",
    description: "Learn how to use TinyYOUrl to create short links, generate QR codes, and track your link performance. Simple step-by-step guide.",
    keywords: "how to shorten URLs, QR code generation, link tracking, URL shortener tutorial"
  },
  about: {
    title: "About Us - TinyYOUrl URL Shortener",
    description: "Learn about TinyYOUrl, our mission to provide the best URL shortening service with advanced analytics and QR code generation.",
    keywords: "about TinyYOUrl, URL shortener company, link management platform"
  },
  contact: {
    title: "Contact Us - TinyYOUrl URL Shortener",
    description: "Get in touch with the TinyYOUrl team. We're here to help with your URL shortening needs and provide support.",
    keywords: "contact TinyYOUrl, URL shortener support, customer service"
  },
  faq: {
    title: "FAQ - TinyYOUrl URL Shortener",
    description: "Frequently asked questions about TinyYOUrl URL shortener. Find answers about features, pricing, and how to use our platform.",
    keywords: "TinyYOUrl FAQ, URL shortener questions, link shortening help"
  },
  terms: {
    title: "Terms of Service - TinyYOUrl",
    description: "Terms of Service for TinyYOUrl URL shortener. Read our terms and conditions for using our platform.",
    keywords: "TinyYOUrl terms, URL shortener terms of service, legal"
  },
  privacy: {
    title: "Privacy Policy - TinyYOUrl",
    description: "Privacy Policy for TinyYOUrl URL shortener. Learn how we protect your data and privacy.",
    keywords: "TinyYOUrl privacy, URL shortener privacy policy, data protection"
  },
  auth: {
    title: "Sign In - TinyYOUrl URL Shortener",
    description: "Sign in to your TinyYOUrl account to manage your shortened URLs, view analytics, and access premium features.",
    keywords: "TinyYOUrl login, URL shortener account, sign in"
  },
  sitemap: {
    title: "Sitemap - TinyYOUrl",
    description: "Complete sitemap of TinyYOUrl URL shortener. Find all pages and resources on our platform.",
    keywords: "TinyYOUrl sitemap, URL shortener pages, site navigation"
  },
  dmca: {
    title: "DMCA & Report Abuse - TinyYOUrl",
    description: "Report copyright violations, abuse, or inappropriate content. TinyYOUrl's DMCA and abuse reporting page for URL shortener service.",
    keywords: "DMCA, copyright, abuse report, TinyYOUrl, URL shortener legal"
  },
  blog: {
    title: "Blog - URL Shortener Tips, Tutorials & Insights | TinyYOUrl",
    description: "Expert insights on URL shortening, QR codes, link analytics, and digital marketing. Learn best practices, tutorials, and industry tips from TinyYOUrl.",
    keywords: "URL shortener blog, link management tips, QR code tutorials, digital marketing, link analytics, URL shortening guide"
  },
  blogComparison: {
    title: "10 Best URL Shorteners for 2025: Complete Comparison & Reviews",
    description: "I've tested dozens of URL shorteners this year. Here's my honest comparison of the top 10 platforms, including pricing, features, and real user experience. Find the perfect URL shortener for your needs.",
    keywords: "best url shortener 2025, url shortener comparison, free url shortener, url shortener with analytics, QR code url shortener, bitly vs tinyurl, url shortener reviews"
  },
  blogQRCode: {
    title: "How to Create QR Codes for Your Business Cards (Complete Guide)",
    description: "Learn how to add QR codes to your business cards to make networking more effective. Step-by-step guide with real examples and best practices for 2025.",
    keywords: "QR code business cards, business card QR code, networking QR codes, digital business cards, QR code marketing, business card design"
  },
  blogSocialMedia: {
    title: "Social Media Link Management: Organize and Track Your Links Like a Pro",
    description: "I used to have 47 different spreadsheets for my social media links. It was a nightmare. Now I have a system that actually works. Here's how I turned chaos into a well-oiled machine.",
    keywords: "social media link management, link tracking, social media links, link organization, social media marketing, link analytics, URL shortener social media"
  },
  blogAnalytics: {
    title: "URL Shortener Analytics: What Marketers Need to Know in 2025",
    description: "Understanding your link performance is crucial for marketing success. Here's how to interpret URL shortener analytics and make data-driven decisions that actually move the needle.",
    keywords: "URL shortener analytics, link tracking, click analytics, marketing metrics, link performance, URL analytics dashboard, link statistics"
  },
  blogFreeVsPaid: {
    title: "Free vs Paid URL Shorteners: When Should You Upgrade?",
    description: "Is the free tier enough, or do you need premium features? Real-world comparison of free and paid URL shortener features, with honest advice on when to upgrade.",
    keywords: "free vs paid URL shortener, URL shortener pricing, URL shortener features, when to upgrade URL shortener, URL shortener comparison, premium URL shortener"
  }
}; 