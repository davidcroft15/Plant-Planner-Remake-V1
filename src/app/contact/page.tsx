import { Mail, Phone, MapPin } from 'lucide-react';
import { getPageContent } from '@/lib/content';
import ContactForm from '@/components/ContactForm';

export default async function ContactPage() {
  const content = await getPageContent('contact') as any;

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

      {/* Contact Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="heading-md mb-8">Get in Touch</h2>
              <p className="text-body mb-12">
                We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">{content.email}</p>
                    <p className="text-sm text-gray-500 mt-1">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">{content.phone}</p>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri 9am-5pm PST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                    <p className="text-gray-600">{content.address}</p>
                  </div>
                </div>
              </div>

              {/* FAQ Links */}
              <div className="mt-12 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-4">Common Questions</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-gray-900">Need help getting started?</h4>
                    <p className="text-sm text-gray-600">Check out our documentation and tutorials.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Billing questions?</h4>
                    <p className="text-sm text-gray-600">Visit our pricing page for detailed information.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Technical support?</h4>
                    <p className="text-sm text-gray-600">Use the form to describe your issue in detail.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-2xl border border-gray-200 p-8 card-shadow">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                <ContactForm />
              </div>
            </div>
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
                Quick answers to common questions about Plant Planner.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  question: "How do I get started with Plant Planner?",
                  answer: "Simply sign up for a free account and you can start planning your first garden immediately. Our intuitive interface will guide you through the process."
                },
                {
                  question: "Can I use Plant Planner on mobile devices?",
                  answer: "Yes! Plant Planner is fully responsive and works great on phones, tablets, and desktop computers."
                },
                {
                  question: "Do you offer customer support?",
                  answer: "Absolutely. We provide email support for all users and priority phone support for paid plan subscribers."
                },
                {
                  question: "Can I import my existing garden data?",
                  answer: "Yes, we support importing data from CSV files and several other gardening apps. Contact us for assistance with data migration."
                },
                {
                  question: "Is there a limit to how many plants I can track?",
                  answer: "Free accounts can track up to 50 plants. Paid plans offer unlimited plant tracking along with advanced features."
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
    </>
  );
}