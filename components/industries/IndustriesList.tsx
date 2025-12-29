'use client'

import { motion } from 'framer-motion'
import { Rocket, Cloud, CreditCard, Heart, ShoppingCart } from 'lucide-react'

const industries = [
  {
    icon: Rocket,
    title: 'Startups',
    description: 'Rapid MVP development and scalable solutions to help startups launch and grow quickly.',
    challenges: [
      'Time-to-market pressure',
      'Limited resources',
      'Scalability requirements',
      'Technical debt management'
    ],
    solutions: [
      'MVP development',
      'Cloud-native architecture',
      'Agile development',
      'Technical consulting'
    ]
  },
  {
    icon: Cloud,
    title: 'SaaS',
    description: 'Multi-tenant platforms, subscription management, and scalable SaaS architectures.',
    challenges: [
      'Multi-tenancy complexity',
      'Subscription billing',
      'Performance at scale',
      'Security compliance'
    ],
    solutions: [
      'Multi-tenant architecture',
      'Payment integration',
      'Auto-scaling infrastructure',
      'Security frameworks'
    ]
  },
  {
    icon: CreditCard,
    title: 'Fintech',
    description: 'Secure financial applications with regulatory compliance and real-time processing.',
    challenges: [
      'Regulatory compliance',
      'Security requirements',
      'Real-time processing',
      'Legacy system integration'
    ],
    solutions: [
      'Compliance frameworks',
      'Encryption & security',
      'High-performance APIs',
      'System modernization'
    ]
  },
  {
    icon: Heart,
    title: 'Healthcare',
    description: 'HIPAA-compliant solutions, patient management systems, and telemedicine platforms.',
    challenges: [
      'HIPAA compliance',
      'Data privacy',
      'Interoperability',
      'Patient safety'
    ],
    solutions: [
      'Compliance architecture',
      'Secure data handling',
      'HL7/FHIR integration',
      'Quality assurance'
    ]
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce',
    description: 'High-performance online stores, inventory management, and omnichannel experiences.',
    challenges: [
      'Peak traffic handling',
      'Inventory synchronization',
      'Payment processing',
      'Customer experience'
    ],
    solutions: [
      'Scalable platforms',
      'Real-time inventory',
      'Payment gateways',
      'UX optimization'
    ]
  }
]

export function IndustriesList() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-8 md:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Industry Overview */}
                <div className="lg:col-span-1">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl flex items-center justify-center mr-4">
                      <industry.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-3xl text-white">
                      {industry.title}
                    </h3>
                  </div>
                  <p className="text-lg text-dark-muted leading-relaxed">
                    {industry.description}
                  </p>
                </div>

                {/* Challenges */}
                <div>
                  <h4 className="font-display font-semibold text-xl text-white mb-4">
                    Key Challenges
                  </h4>
                  <ul className="space-y-3">
                    {industry.challenges.map((challenge) => (
                      <li key={challenge} className="flex items-start">
                        <div className="w-2 h-2 bg-red-400 rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-dark-muted">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Solutions */}
                <div>
                  <h4 className="font-display font-semibold text-xl text-white mb-4">
                    Our Solutions
                  </h4>
                  <ul className="space-y-3">
                    {industry.solutions.map((solution) => (
                      <li key={solution} className="flex items-start">
                        <div className="w-2 h-2 bg-accent-cyan rounded-full mr-3 mt-2 flex-shrink-0" />
                        <span className="text-dark-muted">{solution}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}