'use client'

import { motion } from 'framer-motion'
import { Code, Smartphone, Database, Cloud, Settings, Lightbulb, Shield, Zap } from 'lucide-react'

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Modern, responsive web applications built with cutting-edge technologies and best practices.',
    features: [
      'React, Next.js, Vue.js development',
      'Progressive Web Applications (PWA)',
      'E-commerce platforms',
      'Content Management Systems',
      'Performance optimization',
      'SEO and accessibility compliance'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL']
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile solutions for iOS and Android platforms.',
    features: [
      'Native iOS and Android development',
      'React Native cross-platform apps',
      'Flutter development',
      'Mobile UI/UX design',
      'App Store optimization',
      'Push notifications and analytics'
    ],
    technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase']
  },
  {
    icon: Database,
    title: 'Custom Software Development',
    description: 'Tailored software solutions designed specifically for your business requirements.',
    features: [
      'Enterprise software solutions',
      'API development and integration',
      'Database design and optimization',
      'Legacy system modernization',
      'Third-party integrations',
      'Custom workflow automation'
    ],
    technologies: ['Python', 'Java', '.NET', 'PostgreSQL', 'MongoDB']
  },
  {
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure and automated deployment pipelines for modern applications.',
    features: [
      'Cloud migration and architecture',
      'CI/CD pipeline setup',
      'Container orchestration',
      'Infrastructure as Code',
      'Monitoring and logging',
      'Security and compliance'
    ],
    technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform']
  },
  {
    icon: Settings,
    title: 'IT Consulting',
    description: 'Strategic technology consulting to drive digital transformation and business growth.',
    features: [
      'Digital transformation strategy',
      'Technology architecture design',
      'IT infrastructure assessment',
      'Process optimization',
      'Technology roadmap planning',
      'Vendor selection and management'
    ],
    technologies: ['Enterprise Architecture', 'TOGAF', 'ITIL', 'Agile', 'Lean']
  },
  {
    icon: Lightbulb,
    title: 'Emerging Technologies',
    description: 'Cutting-edge solutions leveraging AI, machine learning, and blockchain technologies.',
    features: [
      'AI and machine learning solutions',
      'Blockchain development',
      'IoT applications',
      'Data analytics and visualization',
      'Automation and RPA',
      'AR/VR experiences'
    ],
    technologies: ['TensorFlow', 'PyTorch', 'Ethereum', 'Solidity', 'Power BI']
  }
]

export function ServicesList() {
  return (
    <section className="py-24 bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-xl flex items-center justify-center mr-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-3xl text-white">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-lg text-dark-muted mb-8 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start">
                      <div className="w-2 h-2 bg-accent-cyan rounded-full mr-3 mt-2 flex-shrink-0" />
                      <span className="text-dark-muted text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-dark-surface border border-dark-border rounded-full text-sm text-accent-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="glass-effect rounded-2xl p-8 h-80 flex items-center justify-center">
                  <service.icon className="w-32 h-32 text-accent-cyan/20" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}