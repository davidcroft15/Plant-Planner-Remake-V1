import Link from 'next/link';
import { Check, X, ArrowRight, Star } from 'lucide-react';
import { getPageContent } from '@/lib/content';

export default async function PricingPage() {
  const content = await getPageContent('pricing') as any;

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
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding bg-white -mt-16 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {content.tiers.map((tier: any, index: number) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl border-2 transition-all duration-300 hover:-translate-y-2 ${
                  tier.popular
                    ? 'border-primary-500 shadow-2xl shadow-primary-100/50'
                    : 'border-gray-200 hover:border-primary-200 card-shadow'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                    <p className="text-gray-600 mb-4">{tier.description}</p>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                      {tier.price !== 'Free' && (
                        <span className="text-gray-600 ml-1">/{tier.period}</span>
                      )}
                    </div>
                    <Link
                      href={tier.ctaLink}
                      className={`w-full inline-flex items-center justify-center py-3 px-6 rounded-lg font-medium transition-colors duration-200 ${
                        tier.popular
                          ? 'bg-primary-600 hover:bg-primary-700 text-white'
                          : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                      }`}
                    >
                      {tier.ctaText}
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">What's included:</h4>
                      <ul className="space-y-3">
                        {tier.features.map((feature: any, featureIndex: number) => (
                          <li key={featureIndex} className="flex items-start space-x-3">
                            <div className="w-5 h-5 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-gray-700 text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {tier.limitations.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-3">Limitations:</h4>
                        <ul className="space-y-3">
                          {tier.limitations.map((limitation: any, limitationIndex: number) => (
                            <li key={limitationIndex} className="flex items-start space-x-3">
                              <div className="w-5 h-5 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <X className="w-3 h-3 text-gray-600" />
                              </div>
                              <span className="text-gray-600 text-sm">{limitation}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="heading-lg mb-4">Frequently Asked Questions</h2>
              <p className="text-body">
                Have questions about our pricing? We've got answers.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "Can I change my plan anytime?",
                  answer: "Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
                },
                {
                  question: "Is there a free trial?",
                  answer: "Yes, we offer a 14-day free trial for both our Gardener and Master Gardener plans. No credit card required to start."
                },
                {
                  question: "What happens if I cancel?",
                  answer: "You can cancel anytime. Your account will remain active until the end of your current billing period, and you'll retain access to all your data."
                },
                {
                  question: "Do you offer refunds?",
                  answer: "We offer a 30-day money-back guarantee. If you're not satisfied with Plant Planner, contact us for a full refund."
                },
                {
                  question: "Is my data secure?",
                  answer: "Absolutely. We use industry-standard encryption and security practices to protect your data. Your garden information is always safe with us."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-xl p-6 card-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-lg text-white mb-6">
              Still Have Questions?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Our team is here to help you choose the perfect plan for your gardening needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center">
                Contact Sales
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/signup" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}