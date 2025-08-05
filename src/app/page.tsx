import Link from 'next/link';
import { ArrowRight, Brain, Calendar, TrendingUp, Check, Star } from 'lucide-react';
import { getPageContent } from '@/lib/content';

export default async function HomePage() {
  const content = await getPageContent('homepage') as any;

  const iconMap = {
    brain: Brain,
    calendar: Calendar,
    'trending-up': TrendingUp,
  };

  return (
    <>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-balance">
              {content.hero.headline}
            </h1>
            <p className="text-body mb-8 max-w-2xl mx-auto">
              {content.hero.subheading}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={content.hero.ctaLink} className="btn-primary inline-flex items-center">
                {content.hero.ctaText}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/pricing" className="btn-secondary">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">{content.features.title}</h2>
            <p className="text-body max-w-3xl mx-auto">
              Discover the powerful features that make Plant Planner the perfect companion for gardeners of all levels.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.features.items.map((feature: any, index: number) => {
              const IconComponent = iconMap[feature.icon as keyof typeof iconMap] || Brain;
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-primary-200 transition-colors duration-300">
                    <IconComponent className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">{content.benefits.title}</h2>
              <p className="text-body mb-8">{content.benefits.subtitle}</p>
              
              <div className="space-y-4">
                {content.benefits.items.map((benefit: any, index: number) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <p className="text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link href="/features" className="btn-primary inline-flex items-center">
                  Explore All Features
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8">
                <div className="text-center mb-6">
                  <div className="flex justify-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-lg text-gray-700 italic mb-4">
                    "Plant Planner transformed my gardening experience. I've never had such a successful harvest!"
                  </blockquote>
                  <cite className="text-gray-600 font-medium">— Sarah Johnson, Home Gardener</cite>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-200 rounded-full opacity-50"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-earth-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-lg text-white mb-6">
              Ready to Transform Your Garden?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Join thousands of successful gardeners who trust Plant Planner to grow better gardens.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/features" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}