import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link as RouterLink } from "wouter";
import PublicShortenForm from "@/components/public-shorten-form";
import { Button } from "@/components/ui/button";
import { Link, BarChart3, Shield, Zap, Users, Crown, QrCode, Star, CheckCircle, ArrowRight, Sparkles, Globe, TrendingUp, Share2, Upload, Briefcase, Check } from "lucide-react";

import Logo from "@/components/logo";
import MobileNav from "@/components/mobile-nav";
import { navigateWithScrollTop } from "@/lib/navigation";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";
import { SEOHead } from "@/components/seo-head";




export default function HomePage() {
  useScrollToTop();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <SEOHead 
        title="TinyYOUrl - Free URL Shortener with QR Codes & Analytics"
        description="Create short, memorable links for free. Track clicks, generate QR codes, and manage your URLs with our powerful platform. Perfect for social media, marketing, and business use."
        keywords="URL shortener, link shortener, QR code generator, link analytics, social media links, marketing tools, business links, tinyyourl"
        canonical="https://tinyyourl.com/"
      />
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <RouterLink href="/">
              <div className="cursor-pointer">
                <Logo size="md" />
              </div>
            </RouterLink>
            
            {/* Navigation Links - Desktop Only */}
            <div className="hidden md:flex items-center space-x-6">
              <RouterLink href="/features" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Features
              </RouterLink>
              <RouterLink href="/how-it-works" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                How It Works
              </RouterLink>
              <RouterLink href="/blog" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Blog
              </RouterLink>
              <RouterLink href="/about" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                About
              </RouterLink>
              <RouterLink href="/contact" className="text-gray-600 hover:text-gray-900 transition-colors font-medium">
                Contact
              </RouterLink>
              
              {/* Desktop Auth Buttons */}
              {!user && (
                <RouterLink href="/auth">
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all duration-200">
                    Sign In
                  </Button>
                </RouterLink>
              )}
              
              {user && (
                <div className="flex items-center space-x-2">
                  {user.isPremium && (
                    <div className="flex items-center space-x-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-sm">
                      <Crown className="h-3 w-3" />
                      <span>PRO</span>
                    </div>
                  )}
                  <RouterLink href="/dashboard">
                    <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300 transition-all duration-200">
                      Dashboard
                    </Button>
                  </RouterLink>
                </div>
              )}
            </div>
            
            {/* Mobile Layout */}
            <div className="md:hidden flex items-center space-x-3">
              {/* Mobile Sign In Button */}
              {!user && (
                <RouterLink href="/auth">
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md transition-all duration-200 text-xs px-3 py-1.5">
                    Sign In
                  </Button>
                </RouterLink>
              )}
              
              {/* Mobile User Info */}
              {user && (
                <div className="flex items-center space-x-2">
                  {user.isPremium && (
                    <div className="flex items-center space-x-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-sm">
                      <Crown className="h-3 w-3" />
                      <span>PRO</span>
                    </div>
                  )}
                  <RouterLink href="/dashboard">
                    <Button variant="outline" size="sm" className="hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 text-xs px-3 py-1.5">
                      Dashboard
                    </Button>
                  </RouterLink>
                </div>
              )}
              
              {/* Mobile Navigation */}
              <MobileNav />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content with Sidebar Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2 mb-6">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Free QR Codes Included</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Shorten URLs, Share
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Anywhere</span>
              </h1>
              <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Create short, memorable links for free. Track clicks, generate QR codes, and manage your URLs with our powerful platform.
              </p>
            </div>

            {/* URL Shortener Form */}
            <div className="max-w-2xl mx-auto mb-20">
              <PublicShortenForm />
            </div>



            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              <div className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Link className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">10M+ Links</h2>
                  <p className="text-gray-600">Shortened and shared worldwide</p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <QrCode className="h-6 w-6 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Free QR Codes</h2>
                  <p className="text-gray-600">Generate QR codes instantly</p>
                </div>
              </div>
              
              <div className="text-center">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">99.9% Uptime</h2>
                  <p className="text-gray-600">Reliable service you can trust</p>
                </div>
              </div>
            </div>



            {/* Features Section */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Powerful Features for Everyone</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Analytics</h3>
                  <p className="text-gray-600 mb-4">Track clicks, geographic data, and device information to understand your audience better.</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Click tracking and analytics
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Geographic data insights
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Device and browser stats
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <QrCode className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">QR Code Generation</h3>
                  <p className="text-gray-600 mb-4">Create QR codes instantly for easy sharing on print materials and mobile devices.</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Instant QR code generation
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      High-quality printable codes
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Customizable QR designs
                    </li>
                  </ul>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                    <Shield className="h-6 w-6 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Secure & Reliable</h3>
                  <p className="text-gray-600 mb-4">Enterprise-grade security with 99.9% uptime guarantee and spam protection.</p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      HTTPS encryption
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      Spam link detection
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 text-green-500 mr-2" />
                      99.9% uptime guarantee
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Use Cases Section */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Perfect for Every Use Case</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Share2 className="h-5 w-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Social Media</h3>
                  <p className="text-sm text-gray-600">Shorten links for Twitter, Instagram, and other platforms</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Marketing</h3>
                  <p className="text-sm text-gray-600">Track campaign performance and engagement</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Briefcase className="h-5 w-5 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Business</h3>
                  <p className="text-sm text-gray-600">Professional link management for teams</p>
                </div>
                
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 text-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-5 w-5 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Personal</h3>
                  <p className="text-sm text-gray-600">Organize and share your favorite links</p>
                </div>
              </div>
            </div>

            {/* Premium Features Section */}
            <div className="mb-20">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
                <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold mb-4">Unlock Premium Features</h2>
                  <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                    Get advanced analytics, bulk URL shortening, custom domains, and priority support with our premium plans.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <BarChart3 className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">Advanced Analytics</h3>
                    <p className="text-blue-100 text-sm">Detailed insights and custom reports</p>
                  </div>
                  
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <Upload className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">Bulk URL Shortening</h3>
                    <p className="text-blue-100 text-sm">Shorten hundreds of URLs at once</p>
                  </div>
                  
                  <div className="bg-white/10 rounded-xl p-6 backdrop-blur-sm">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mb-4">
                      <Globe className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="font-semibold mb-2">Custom Domains</h3>
                    <p className="text-blue-100 text-sm">Use your own domain for short links</p>
                  </div>
                </div>
                
                <div className="text-center">
                  <RouterLink href="/features">
                    <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 shadow-lg transition-all duration-200">
                      View All Features
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </RouterLink>
                </div>
              </div>
            </div>



            {/* Testimonials Section */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">What Our Users Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-blue-600 font-semibold">S</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Sarah Johnson</h3>
                      <p className="text-sm text-gray-600">Marketing Manager</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    "TinyYOUrl has transformed our social media campaigns. The analytics help us understand what content performs best."
                  </p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-green-600 font-semibold">M</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Mike Chen</h3>
                      <p className="text-sm text-gray-600">Startup Founder</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    "The bulk URL shortening feature saves us hours every week. Perfect for our content marketing team."
                  </p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
                
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                      <span className="text-purple-600 font-semibold">E</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Emma Davis</h3>
                      <p className="text-sm text-gray-600">Content Creator</p>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-4">
                    "Love the QR code feature! I use it for all my business cards and marketing materials."
                  </p>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA Section */}
            <div className="text-center mb-20">
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-3xl p-12 border border-gray-200">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Ready to Start Shortening?
                </h2>
                <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                  Join thousands of users who trust TinyYOUrl for their link management needs.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <RouterLink href="/auth">
                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg transition-all duration-200">
                      Start Shortening URLs
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </RouterLink>
                  <RouterLink href="/features">
                    <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50 transition-all duration-200">
                      View All Features
                    </Button>
                  </RouterLink>
                </div>
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <Logo size="lg" className="justify-center mb-4" />
            <p className="text-gray-400 max-w-2xl mx-auto">
              The simple and powerful URL shortener for everyone. Create, track, and share your links with confidence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><RouterLink href="/features" onClick={() => navigateWithScrollTop('/features')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Features</RouterLink></li>
                <li><RouterLink href="/how-it-works" onClick={() => navigateWithScrollTop('/how-it-works')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">How It Works</RouterLink></li>
                <li><RouterLink href="/about" onClick={() => navigateWithScrollTop('/about')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">About Us</RouterLink></li>
                <li className="text-gray-500">Free URL Shortening</li>
                <li className="text-gray-500">QR Code Generation</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">For Business</h3>
              <ul className="space-y-2 text-gray-400">
                <li className="text-gray-500">Bulk URL Shortening</li>
                <li className="text-gray-500">Advanced Analytics</li>
                <li className="text-gray-500">Priority Support</li>
                <li className="text-gray-500">API Access</li>
                <li className="text-gray-500">Custom Domains</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><RouterLink href="/contact" onClick={() => navigateWithScrollTop('/contact')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Contact Us</RouterLink></li>
                <li><RouterLink href="/faq" onClick={() => navigateWithScrollTop('/faq')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">FAQ</RouterLink></li>
                <li><RouterLink href="/privacy" onClick={() => navigateWithScrollTop('/privacy')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Privacy Policy</RouterLink></li>
                <li><RouterLink href="/terms" onClick={() => navigateWithScrollTop('/terms')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Terms of Service</RouterLink></li>
                <li><RouterLink href="/dmca" onClick={() => navigateWithScrollTop('/dmca')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">DMCA & Abuse</RouterLink></li>
                <li><RouterLink href="/sitemap" onClick={() => navigateWithScrollTop('/sitemap')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Sitemap</RouterLink></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Account</h3>
              <ul className="space-y-2 text-gray-400">
                <li><RouterLink href="/auth" onClick={() => navigateWithScrollTop('/auth')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Sign In</RouterLink></li>
                <li><RouterLink href="/auth" onClick={() => navigateWithScrollTop('/auth')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Sign Up</RouterLink></li>
                <li><RouterLink href="/dashboard" onClick={() => navigateWithScrollTop('/dashboard')} className="hover:text-white transition-colors text-left text-blue-300 hover:text-blue-200">Dashboard</RouterLink></li>
                <li className="text-gray-500">Premium Plans</li>
                <li className="text-gray-500">API Documentation</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 TinyYOUrl. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
