'use client'

import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Users, Zap } from 'lucide-react'

const caseStudies = [
  {
    title: 'FinTech Platform Modernization',
    industry: 'Financial Services',
    challenge: 'Legacy system causing performance bottlenecks and compliance issues',
    solution: 'Complete platform rebuild with microservices architecture and real-time processing',
    results: [
      { icon: TrendingUp, metric: '300%', description: 'Performance improvement' },
      { icon: Users, metric: '50K+', description: 'Daily active users' },
      { icon: Zap, metric: '99.9%', description: 'System uptime' }
    ],
    technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'Redis'],
    timeline: '8 months',
    teamSize: '6 developers'
  },
  {
    title: 'E-commerce Mobile App',
    industry: 'Retail',
    challenge: 'Need for mobile-first shopping experience with offline capabilities',
    solution: 'React Native app with progressive web features and offline-first architecture',
    results: [
      { icon: TrendingUp, metric: '250%', description: 'Mobile conversion rate' },
      { icon: Users, metric: '100K+', description: 'App downloads' },
      { icon: Zap, metric: '4.8/5', description: 'App store rating' }
    ],
    technologies: ['React Native', 'Redux', 'Firebase', 'Stripe', 'PWA'],
    timeline: '5 months',
    teamSize: '4 developers'
  },
  {
    title: 'Healthcare Management System',
    industry: 'Healthcare',
    challenge: 'HIPAA-compliant patient management with telemedicine integration',
    solution: 'Secure web platform with video conferencing and electronic health records',
    results: [
      { icon: TrendingUp, metric: '400%', description: 'Patient engagement' },
      { icon: Users, metric: '10K+', description: 'Healthcare providers' },
      { icon: Zap, metric: '100%', description: 'HIPAA compliance' }
    ],
    technologies: ['Vue.js', 'Python', 'Django', 'WebRTC', 'AWS'],
    timeline: '12 months',
    teamSize: '8 developers'
  },
  {
    title: 'SaaS Analytics Platform',
    industry: 'Technology',
    challenge: 'Real-time data processing and visualization for enterprise clients',
    solution: 'Scalable analytics platform with custom dashboards and API integrations',
    results: [
      { icon: TrendingUp, metric: '1M+', description: 'Data points processed daily' },
      { icon: Users, metric: '500+', description: 'Enterprise clients' },
      { icon: Zap, metric: '<100ms', description: 'Query response time' }
    ],
    technologies: ['Next.js', 'TypeScript', 'GraphQL', 'ClickHouse', 'Kubernetes'],
    timeline: '10 months',
    teamSize: '7 developers'
  }
]

export function CaseStudiesList() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-2xl p-8 md:p-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Project Details */}
                <div>
                  <div className="mb-6">
                    <span className="px-3 py-1 bg-accent-cyan/20 text-accent-cyan rounded-full text-sm font-medium">
                      {study.industry}
                    </span>
                  </div>
                  
                  <h3 className="font-display font-bold text-3xl text-white mb-6">
                    {study.title}
                  </h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-lg text-white mb-2">Challenge</h4>
                      <p className="text-dark-muted">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-lg text-white mb-2">Solution</h4>
                      <p className="text-dark-muted">{study.solution}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-dark-muted">Timeline:</span>
                        <span className="text-white ml-2">{study.timeline}</span>
                      </div>
                      <div>
                        <span className="text-dark-muted">Team:</span>
                        <span className="text-white ml-2">{study.teamSize}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-dark-surface border border-dark-border rounded-full text-sm text-dark-muted"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Results */}
                <div>
                  <h4 className="font-display font-bold text-2xl text-white mb-8">
                    Key Results
                  </h4>
                  
                  <div className="space-y-6">
                    {study.results.map((result, resultIndex) => (
                      <div key={resultIndex} className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-lg flex items-center justify-center flex-shrink-0">
                          <result.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="text-2xl font-bold gradient-text">
                            {result.metric}
                          </div>
                          <div className="text-dark-muted">
                            {result.description}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <button className="mt-8 group flex items-center space-x-2 text-accent-cyan hover:text-white transition-colors duration-200">
                    <span>View Full Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}