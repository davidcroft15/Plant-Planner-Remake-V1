import Link from 'next/link';
import { ArrowRight, Leaf, Users, Lightbulb, Target } from 'lucide-react';
import { getPageContent } from '@/lib/content';

export default async function AboutPage() {
  const content = await getPageContent('about') as any;

  const valueIcons = [Target, Users, Lightbulb];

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
              {content.mission}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="heading-lg mb-6">Our Story</h2>
              <p className="text-body mb-8">
                {content.story}
              </p>
              <p className="text-gray-600 mb-8">
                Today, Plant Planner serves thousands of gardeners worldwide, from weekend hobbyists 
                to professional landscapers. Our team continues to innovate, bringing you the latest 
                in gardening technology while staying true to our roots in sustainable, earth-friendly practices.
              </p>
              <Link href="/features" className="btn-primary inline-flex items-center">
                Explore Our Features
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-primary-50 to-earth-50 rounded-2xl p-8 aspect-square flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Leaf className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Founded in 2020</h3>
                  <p className="text-gray-600">Born from a passion for gardening and technology</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary-200 rounded-full opacity-50"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-earth-200 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Our Values</h2>
            <p className="text-body max-w-3xl mx-auto">
              These core principles guide everything we do at Plant Planner, from product development 
              to customer support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.values.map((value: any, index: number) => {
              const IconComponent = valueIcons[index] || Target;
              return (
                <div key={index} className="bg-white rounded-2xl p-8 card-shadow text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '10,000+', label: 'Happy Gardeners' },
              { number: '50,000+', label: 'Gardens Planned' },
              { number: '1M+', label: 'Plants Tracked' },
              { number: '98%', label: 'Success Rate' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-lg mb-4">Meet Our Team</h2>
            <p className="text-body max-w-3xl mx-auto">
              Our diverse team brings together expertise in gardening, technology, and user experience 
              to create the best possible tool for gardeners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Sarah Green',
                role: 'Founder & CEO',
                bio: 'Master Gardener with 20+ years of experience in sustainable agriculture and plant science.',
              },
              {
                name: 'Mike Chen',
                role: 'CTO',
                bio: 'Software engineer passionate about using technology to solve real-world problems.',
              },
              {
                name: 'Emma Rodriguez',
                role: 'Head of Product',
                bio: 'UX designer and urban gardening enthusiast focused on creating intuitive experiences.',
              },
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 card-shadow text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-earth-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white font-semibold text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="heading-lg text-white mb-6">
              Join Our Growing Community
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Be part of a community that's passionate about growing better gardens and sharing knowledge.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center">
                Start Your Garden Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/contact" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}