import { SEOHead } from "@/components/seo-head";
import { Link as RouterLink } from "wouter";
import { ArrowLeft, Check, ExternalLink, Smartphone, Users, TrendingUp, Zap, Shield, QrCode, Mail, Phone, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollToTop } from "@/hooks/use-scroll-to-top";

export default function QRCodeBusinessCards() {
  useScrollToTop();
  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="How to Create QR Codes for Your Business Cards (Complete Guide)"
        description="Learn how to add QR codes to your business cards to make networking more effective. Step-by-step guide with real examples and best practices for 2025."
        keywords="QR code business cards, business card QR code, networking QR codes, digital business cards, QR code marketing, business card design"
        canonical="https://tinyyourl.com/blog/qr-code-business-cards"
      />
      
      {/* Structured Data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": "How to Create QR Codes for Your Business Cards (Complete Guide)",
          "description": "Learn how to add QR codes to your business cards to make networking more effective. Step-by-step guide with real examples and best practices for 2025.",
          "image": "https://tinyyourl.com/blog/qr-code-business-cards.jpg",
          "author": {
            "@type": "Person",
            "name": "Alex Chen",
            "url": "https://tinyyourl.com/about"
          },
          "publisher": {
            "@type": "Organization",
            "name": "TinyYOUrl",
            "logo": {
              "@type": "ImageObject",
              "url": "https://tinyyourl.com/favicon.svg"
            }
          },
          "datePublished": "2025-01-20T00:00:00.000Z",
          "dateModified": "2025-01-20T00:00:00.000Z",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://tinyyourl.com/blog/qr-code-business-cards"
          },
          "keywords": "QR code business cards, business card QR code, networking QR codes, digital business cards, QR code marketing, business card design",
          "articleSection": "Tutorial",
          "wordCount": 2800,
          "timeRequired": "PT12M"
        })
      }} />

      {/* Header */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-100 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-4 mb-6">
            <RouterLink href="/blog">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray-900">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </RouterLink>
          </div>
          
          <div className="text-center">
            <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 mb-4">
              <QrCode className="h-4 w-4 mr-2" />
              Tutorial Guide
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              How to Create QR Codes for Your Business Cards
            </h1>
            <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
              I've been using QR codes on my business cards for over 2 years now, and let me tell you - it's completely changed how I network. 
              No more fumbling with contact info or losing connections. Here's everything I've learned.
            </p>
            
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-2" />
                By Alex Chen
              </div>
              <div className="flex items-center">
                <span className="mr-2">•</span>
                January 20, 2025
              </div>
              <div className="flex items-center">
                <span className="mr-2">•</span>
                12 min read
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          
          {/* Introduction */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <TrendingUp className="h-6 w-6 text-yellow-400" />
              </div>
              <div className="ml-3">
                <h3 className="text-lg font-medium text-yellow-800">Quick Story</h3>
                <p className="mt-2 text-yellow-700">
                  Last year at a tech conference, I handed out 50 business cards. Within 24 hours, I had 47 new LinkedIn connections. 
                  The secret? QR codes that linked directly to my profile. Traditional cards? Maybe 5-10 connections if I was lucky.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Why QR Codes on Business Cards Are a Game-Changer
          </h2>
          
          <p className="text-gray-700 mb-6">
            Remember the last time you collected a business card and promised to "connect later"? Yeah, me too. 
            That card probably ended up in a drawer somewhere, forgotten forever. QR codes solve this problem by making 
            the connection instant and effortless.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <div className="flex items-center mb-3">
                <Check className="h-5 w-5 text-green-600 mr-2" />
                <h3 className="font-semibold text-green-800">Instant Connection</h3>
              </div>
              <p className="text-green-700 text-sm">
                One scan and they're connected to your LinkedIn, website, or contact info. No typing, no mistakes.
              </p>
            </div>
            
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <div className="flex items-center mb-3">
                <Zap className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="font-semibold text-blue-800">Track Engagement</h3>
              </div>
              <p className="text-blue-700 text-sm">
                See exactly how many people scanned your card and when. Real data beats guesswork any day.
              </p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
              <div className="flex items-center mb-3">
                <Smartphone className="h-5 w-5 text-purple-600 mr-2" />
                <h3 className="font-semibold text-purple-800">Always Updated</h3>
              </div>
              <p className="text-purple-700 text-sm">
                Change your info? Update the QR code link, not the entire card. Saves money and keeps you current.
              </p>
            </div>
            
            <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
              <div className="flex items-center mb-3">
                <Users className="h-5 w-5 text-orange-600 mr-2" />
                <h3 className="font-semibold text-orange-800">Stand Out</h3>
              </div>
              <p className="text-orange-700 text-sm">
                In a sea of plain business cards, yours will be remembered. It shows you're tech-savvy and forward-thinking.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            What Should Your QR Code Link To?
          </h2>
          
          <p className="text-gray-700 mb-6">
            This is where most people mess up. They create a QR code that links to their website homepage and call it a day. 
            But think about it - what do you actually want someone to do when they scan your card?
          </p>

          <div className="space-y-4 mb-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-blue-600 font-semibold text-sm">1</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">LinkedIn Profile (My Top Pick)</h3>
                  <p className="text-gray-700 mb-3">
                    Perfect for networking events. One scan and they can connect with you immediately. 
                    I use <RouterLink href="https://tinyyourl.com" className="text-blue-600 hover:underline">TinyYOUrl</RouterLink> to create a short link to my LinkedIn profile.
                  </p>
                  <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-600">
                    https://tinyyourl.com/alex-chen-linkedin
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-green-600 font-semibold text-sm">2</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Contact Page</h3>
                  <p className="text-gray-700 mb-3">
                    A dedicated page with your contact info, social links, and maybe a quick bio. 
                    Great for people who want to learn more about you before connecting.
                  </p>
                  <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-600">
                    https://tinyyourl.com/contact-alex
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-purple-600 font-semibold text-sm">3</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Portfolio/Work Examples</h3>
                  <p className="text-gray-700 mb-3">
                    If you're a designer, developer, or creative professional, link to your best work. 
                    Let your skills speak for themselves.
                  </p>
                  <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-600">
                    https://tinyyourl.com/alex-portfolio
                  </div>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-4 mt-1">
                  <span className="text-orange-600 font-semibold text-sm">4</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Calendar Booking</h3>
                  <p className="text-gray-700 mb-3">
                    Perfect for consultants, coaches, or anyone who does client work. 
                    Let them book a call directly from your card.
                  </p>
                  <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-600">
                    https://tinyyourl.com/book-alex
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Step-by-Step: Creating Your QR Code Business Card
          </h2>

          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <h3 className="font-semibold text-gray-900 mb-4">What You'll Need:</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center">
                <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                A URL shortener (I use <RouterLink href="https://tinyyourl.com" className="text-blue-600 hover:underline">TinyYOUrl</RouterLink>)
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                A QR code generator (free online tools work fine)
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                Your business card design (or a designer)
              </li>
              <li className="flex items-center">
                <Check className="h-4 w-4 text-green-600 mr-2 flex-shrink-0" />
                A printer (or print service)
              </li>
            </ul>
          </div>

          <div className="space-y-6 mb-8">
            <div className="border-l-4 border-blue-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Step 1: Create Your Short URL</h3>
              <p className="text-gray-700 mb-4">
                First, you need a short, memorable URL. I use <RouterLink href="https://tinyyourl.com" className="text-blue-600 hover:underline">TinyYOUrl</RouterLink> because it's free and gives me analytics. 
                Here's what I do:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 ml-4">
                <li>Go to <RouterLink href="https://tinyyourl.com" className="text-blue-600 hover:underline">TinyYOUrl.com</RouterLink></li>
                <li>Paste your LinkedIn profile URL (or whatever you want to link to)</li>
                <li>Create a custom alias like "alex-chen" or "alex-linkedin"</li>
                <li>Copy the short URL</li>
              </ol>
            </div>

            <div className="border-l-4 border-green-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Step 2: Generate Your QR Code</h3>
              <p className="text-gray-700 mb-4">
                Now create a QR code for your short URL. I've tried several tools, and here are my favorites:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-900 mb-2">QR Code Generator</h4>
                  <p className="text-sm text-gray-600 mb-2">Simple and reliable</p>
                  <a href="https://www.qr-code-generator.com" target="_blank" rel="nofollow" className="text-blue-600 hover:underline text-sm">
                    qr-code-generator.com →
                  </a>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-900 mb-2">QRCode Monkey</h4>
                  <p className="text-sm text-gray-600 mb-2">Customizable with colors</p>
                  <a href="https://www.qrcode-monkey.com" target="_blank" rel="nofollow" className="text-blue-600 hover:underline text-sm">
                    qrcode-monkey.com →
                  </a>
                </div>
              </div>
            </div>

            <div className="border-l-4 border-purple-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Step 3: Design Your Business Card</h3>
              <p className="text-gray-700 mb-4">
                This is where it gets fun. You have several options for adding the QR code to your card:
              </p>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-900 mb-2">Option A: Replace Contact Info</h4>
                  <p className="text-sm text-gray-600">
                    Remove some contact details and replace with the QR code. Perfect if you want a clean, minimal look.
                  </p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-900 mb-2">Option B: Add to Back</h4>
                  <p className="text-sm text-gray-600">
                    Keep your traditional info on the front, add QR code to the back. Best of both worlds.
                  </p>
                </div>
                <div className="bg-white p-4 rounded border">
                  <h4 className="font-semibold text-gray-900 mb-2">Option C: Corner Placement</h4>
                  <p className="text-sm text-gray-600">
                    Small QR code in one corner, doesn't interfere with existing design.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-l-4 border-orange-500 pl-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Step 4: Print and Test</h3>
              <p className="text-gray-700 mb-4">
                Before ordering 500 cards, print a few test versions and scan them with different phones. 
                Make sure the QR code is clear and readable at the size you've chosen.
              </p>
              <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                <h4 className="font-semibold text-yellow-800 mb-2">Pro Tip:</h4>
                <p className="text-yellow-700 text-sm">
                  Test with both iPhone and Android cameras. Some QR codes work better with certain scanning apps.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Design Best Practices (From My Mistakes)
          </h2>

          <p className="text-gray-700 mb-6">
            I've made plenty of mistakes with QR code business cards. Here's what I learned the hard way:
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <h3 className="font-semibold text-red-800 mb-3">❌ Don't Do This</h3>
              <ul className="space-y-2 text-red-700 text-sm">
                <li>• Make the QR code too small (under 0.8 inches)</li>
                <li>• Use dark colors that blend with the background</li>
                <li>• Place it where it might get creased or damaged</li>
                <li>• Forget to test with different lighting conditions</li>
                <li>• Use a URL that might change frequently</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h3 className="font-semibold text-green-800 mb-3">✅ Do This Instead</h3>
              <ul className="space-y-2 text-green-700 text-sm">
                <li>• Keep QR code at least 1 inch square</li>
                <li>• Use high contrast (black on white works best)</li>
                <li>• Place in a protected area of the card</li>
                <li>• Test in various lighting conditions</li>
                <li>• Use a URL shortener for easy updates</li>
              </ul>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Real Results: What Happened When I Added QR Codes
          </h2>

          <p className="text-gray-700 mb-6">
            I started using QR codes on my business cards in January 2024. Here's what changed:
          </p>

          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h3 className="font-semibold text-blue-900 mb-4">My 6-Month Results:</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Before QR Codes:</h4>
                <ul className="space-y-1 text-blue-700 text-sm">
                  <li>• 10-15% connection rate from business cards</li>
                  <li>• 2-3 days average response time</li>
                  <li>• No tracking of card effectiveness</li>
                  <li>• Had to manually type contact info</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">After QR Codes:</h4>
                <ul className="space-y-1 text-blue-700 text-sm">
                  <li>• 85-90% connection rate from business cards</li>
                  <li>• Same-day connections (often within hours)</li>
                  <li>• Exact tracking of scans and clicks</li>
                  <li>• One-tap connection process</li>
                </ul>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Advanced Tips for Power Users
          </h2>

          <div className="space-y-4 mb-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Track Your Results</h3>
              <p className="text-gray-700 mb-3">
                Use a URL shortener with analytics (like <RouterLink href="https://tinyyourl.com" className="text-blue-600 hover:underline">TinyYOUrl</RouterLink>) to see exactly how many people scan your card. 
                I check mine weekly to see which events or networking groups are most effective.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Create Multiple QR Codes</h3>
              <p className="text-gray-700 mb-3">
                I have different QR codes for different purposes: one for LinkedIn, one for my portfolio, one for booking calls. 
                I choose which card to give based on the situation.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-3">Update Your Links</h3>
              <p className="text-gray-700 mb-3">
                The beauty of QR codes is that you can update the destination without reprinting cards. 
                I've changed my LinkedIn profile URL twice this year - just updated the short link and all my old cards still work.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Common Questions (And My Answers)
          </h2>

          <div className="space-y-4 mb-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">"What if someone doesn't have a QR scanner?"</h3>
              <p className="text-gray-700">
                Honestly, this hasn't been an issue since 2020. Every smartphone has a built-in QR scanner now. 
                But I still include my email and phone number on the card as backup.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">"Isn't it expensive to add QR codes?"</h3>
              <p className="text-gray-700">
                Not at all! QR code generators are free, and most printers don't charge extra for adding them. 
                The ROI is incredible - I've made back the cost of my cards many times over through new connections.
              </p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">"What size should the QR code be?"</h3>
              <p className="text-gray-700">
                I recommend 1 inch square minimum. Any smaller and it becomes hard to scan. 
                My current cards have a 1.2-inch QR code, and it scans perfectly every time.
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            Ready to Get Started?
          </h2>

          <p className="text-gray-700 mb-6">
            Adding QR codes to your business cards is one of the easiest ways to modernize your networking strategy. 
            It's cheap, effective, and makes you stand out in a sea of traditional cards.
          </p>

          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-lg text-white mb-8">
            <h3 className="text-xl font-semibold mb-3">My Recommended Setup:</h3>
            <ol className="space-y-2 text-blue-100">
              <li>1. Create a short URL with <RouterLink href="https://tinyyourl.com" className="text-white underline">TinyYOUrl</RouterLink> (free)</li>
              <li>2. Generate a QR code for that URL</li>
              <li>3. Add it to your business card design</li>
              <li>4. Print a small test batch first</li>
              <li>5. Start networking and watch your connections grow!</li>
            </ol>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-3">What's Your Experience?</h3>
            <p className="text-gray-700 mb-4">
              Have you tried QR codes on business cards? What worked or didn't work for you? 
              I'd love to hear your stories and tips in the comments below.
            </p>
            <p className="text-gray-600 text-sm">
              And if you found this guide helpful, consider sharing it with your network. 
              The more people using QR codes, the more effective they become for everyone!
            </p>
          </div>

          {/* Related Posts */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Related Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <RouterLink href="/blog/url-shortener-comparison-2025">
                <div className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                  <h4 className="font-semibold text-gray-900 mb-2">10 Best URL Shorteners for 2025</h4>
                  <p className="text-gray-600 text-sm">Complete comparison of the top URL shortening platforms</p>
                </div>
              </RouterLink>
              <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                <h4 className="font-semibold text-gray-900 mb-2">Social Media Link Management</h4>
                <p className="text-gray-600 text-sm">Coming soon: How to organize and track your social media links</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
