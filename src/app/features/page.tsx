import Link from 'next/link';
import { ArrowRight, Check, LayoutGrid, Database, Calendar, BarChart3 } from 'lucide-react';
import { getPageContent } from '@/lib/content';

export default async function FeaturesPage() {
  const content = await getPageContent('features') as any;

  const featureIcons = [LayoutGrid, Database, Calendar, BarChart3];

  return (
    <>
      {/* Hero Section */}
      <section className="gradient-bg section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl mb-6 text-balance">
              {content.title}
            </h1>
            <p className="text-body mb-8 max-w-2xl mx-auto">
              {content.subtitle}
            </p>
            <Link href="/pricing" className="btn-primary inline-flex items-center">
              Start Your Free Trial
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {content.features.map((feature: any, index: number) => {
              const IconComponent = featureIcons[index] || LayoutGrid;
              const isEven = index % 2 === 0;
              
              return (
                <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
                      <IconComponent className="w-8 h-8 text-primary-600" />
                    </div>
                    <h2 className="heading-md mb-6">{feature.title}</h2>
                    <p className="text-body mb-8">{feature.description}</p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {feature.benefits.map((benefit: any, benefitIndex: number) => (
                        <div key={benefitIndex} className="flex items-center space-x-3">
                          <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-white" />
                          </div>
                          <span className="text-gray-700 text-sm">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="relative">
                      <div className="bg-gradient-to-br from-primary-50 to-earth-50 rounded-2xl p-8 aspect-video flex items-center justify-center">
                        <div className="text-center">
                          <IconComponent className="w-16 h-16 text-primary-600 mx-auto mb-4" />
                          <p className="text-gray-600">Feature Demo Image</p>
                          <p className="text-sm text-gray-500 mt-2">{feature.image}</p>
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary-200 rounded-full opacity-50"></div>
                      <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-earth-200 rounded-full opacity-40"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="heading-lg mb-6">See Plant Planner in Action</h2>
            <p className="text-body mb-12">
              Watch how easy it is to plan and manage your garden with our intuitive interface and powerful features.
            </p>
            
            <div className="bg-white rounded-2xl shadow-2xl p-8 aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-0 h-0 border-l-8 border-l-primary-600 border-t-4 border-t-transparent border-b-4 border-b-transparent ml-1"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Demo Video</h3>
                <p className="text-gray-600">Coming Soon - Interactive product demonstration</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-lg text-white mb-6">
              Ready to Start Growing?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Experience all these powerful features with a free 14-day trial. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/pricing" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}