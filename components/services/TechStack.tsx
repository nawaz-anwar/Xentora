'use client'

import { motion } from 'framer-motion'

const technologies = {
  'Frontend': ['React', 'Next.js', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
  'Backend': ['Node.js', 'Python', 'Java', '.NET', 'Go'],
  'Mobile': ['React Native', 'Flutter', 'Swift', 'Kotlin'],
  'Cloud': ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes'],
  'Database': ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'DynamoDB'],
  'DevOps': ['CI/CD', 'Terraform', 'Jenkins', 'GitLab', 'Monitoring']
}

export function TechStack() {
  return (
    <section className="py-24 bg-dark-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6">
            Technology <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-xl text-dark-muted max-w-3xl mx-auto">
            We leverage the latest technologies and frameworks to build robust, scalable solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(technologies).map(([category, techs], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-effect rounded-xl p-6"
            >
              <h3 className="font-display font-bold text-xl mb-4 text-white">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-dark-bg border border-dark-border rounded-full text-sm text-dark-muted hover:text-accent-cyan hover:border-accent-cyan/50 transition-colors duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}