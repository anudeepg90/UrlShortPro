import { SEOHead } from "@/components/seo-head";
import { Link as RouterLink } from "wouter";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/logo";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

const blogPosts = [
  {
    id: "url-shortener-comparison-2025",
    title: "10 Best URL Shorteners for 2025: Complete Comparison & Reviews",
    description: "I've tested dozens of URL shorteners this year. Here's my honest comparison of the top 10 platforms, including pricing, features, and real user experience. Find the perfect URL shortener for your needs.",
    author: "Alex Chen",
    date: "January 15, 2025",
    readTime: "15 min read",
    category: "Comparison",
    featured: true,
    image: "/blog/url-shortener-comparison.svg"
  },
  {
    id: "qr-code-business-cards",
    title: "How to Create QR Codes for Your Business Cards (Complete Guide)",
    description: "I've been using QR codes on my business cards for over 2 years now, and let me tell you - it's completely changed how I network. No more fumbling with contact info or losing connections.",
    author: "Alex Chen",
    date: "January 20, 2025",
    readTime: "12 min read",
    category: "Tutorial",
    featured: false,
    image: "/blog/qr-code-business-cards.svg"
  },
  {
    id: "social-media-link-management",
    title: "Social Media Link Management: Organize and Track Your Links Like a Pro",
    description: "I used to have 47 different spreadsheets for my social media links. It was a nightmare. Now I have a system that actually works. Here's how I turned chaos into a well-oiled machine.",
    author: "Alex Chen",
    date: "January 25, 2025",
    readTime: "15 min read",
    category: "Marketing",
    featured: true,
    image: "/blog/social-media-link-management.svg"
  },
  {
    id: "url-analytics-guide",
    title: "URL Shortener Analytics: What Marketers Need to Know in 2025",
    description: "Understanding your link performance is crucial for marketing success. Here's how to interpret URL shortener analytics and make data-driven decisions that actually move the needle.",
    author: "Alex Chen",
    date: "January 30, 2025",
    readTime: "10 min read",
    category: "Analytics",
    featured: false,
    image: "/blog/url-analytics.svg"
  },
  {
    id: "free-vs-paid-url-shorteners",
    title: "Free vs Paid URL Shorteners: When Should You Upgrade?",
    description: "Is the free tier enough, or do you need premium features? Real-world comparison of free and paid URL shortener features, with honest advice on when to upgrade.",
    author: "Alex Chen",
    date: "February 5, 2025",
    readTime: "7 min read",
    category: "Comparison",
    featured: false,
    image: "/blog/free-vs-paid.svg"
  }
];

export default function BlogIndex() {
  useScrollToTop();
  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <SEOHead 
        title="Blog - URL Shortener Tips, Tutorials & Insights | TinyYOUrl"
        description="Expert insights on URL shortening, QR codes, link analytics, and digital marketing. Learn best practices, tutorials, and industry tips from TinyYOUrl."
        keywords="URL shortener blog, link management tips, QR code tutorials, digital marketing, link analytics"
        canonical="https://tinyyourl.com/blog"
      />
      
      {/* Structured Data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "TinyYOUrl Blog",
          "description": "Expert insights on URL shortening, QR codes, link analytics, and digital marketing",
          "url": "https://tinyyourl.com/blog",
          "publisher": {
            "@type": "Organization",
            "name": "TinyYOUrl",
            "logo": {
              "@type": "ImageObject",
              "url": "https://tinyyourl.com/favicon.svg"
            }
          },
          "blogPost": blogPosts.map(post => ({
            "@type": "BlogPosting",
            "headline": post.title,
            "url": `https://tinyyourl.com/blog/${post.id}`,
            "datePublished": new Date(post.date).toISOString(),
            "author": {
              "@type": "Person",
              "name": post.author
            }
          }))
        })
      }} />

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <RouterLink href="/">
              <div className="flex items-center space-x-2 cursor-pointer">
                <Logo size="sm" />
              </div>
            </RouterLink>
            <RouterLink href="/">
              <Button variant="outline" size="sm" className="flex items-center space-x-2">
                <span>Back to Home</span>
              </Button>
            </RouterLink>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              TinyYOUrl Blog
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Expert insights on URL shortening, QR codes, link analytics, and digital marketing. 
              Learn best practices, tutorials, and industry tips from real experience.
            </p>
          </div>
        </div>
      </div>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Featured Articles</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <RouterLink key={post.id} href={`/blog/${post.id}`}>
                  <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="h-48 bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-600/20"></div>
                  </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {post.date}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {post.readTime}
                        </div>
                        <div className="flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {post.author}
                        </div>
                      </div>
                      <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mb-3">
                        {post.category}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">
                        {post.description}
                      </p>
                      <div className="flex items-center text-blue-600 font-medium">
                        Read More
                        <ArrowRight className="h-4 w-4 ml-1" />
                      </div>
                    </div>
                  </div>
                </RouterLink>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* All Posts */}
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-200/50 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">All Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogPosts.map((post) => (
              <RouterLink key={post.id} href={`/blog/${post.id}`}>
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-32 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-400/20 to-gray-600/20"></div>
                </div>
                  <div className="p-4">
                    <div className="flex items-center space-x-3 text-xs text-gray-500 mb-2">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    <div className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 mb-2">
                      {post.category}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                </div>
              </RouterLink>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Shortening URLs?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of users who trust TinyYOUrl for their link management needs.
          </p>
          <RouterLink href="/">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Get Started Free
            </Button>
          </RouterLink>
        </div>
      </div>
    </div>
  );
}
