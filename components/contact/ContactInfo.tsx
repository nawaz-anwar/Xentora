'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Calendar } from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    details: 'hello@xentora.com',
    description: 'Send us an email anytime'
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: '+1 (555) 123-4567',
    description: 'Mon-Fri from 8am to 6pm EST'
  },
  {
    icon: MapPin,
    title: 'Global Presence',
    details: 'Multiple Locations',
    description: 'Serving clients worldwide'
  },
  {
    icon: Clock,
    title: 'Response Time',
    details: '< 24 Hours',
    description: 'We respond quickly to all inquiries'
  }
]

const benefits = [
  'Free initial consultation',
  'No-obligation project estimate',
  'Dedicated project manager',
  'Agile development process',
  '24/7 technical support',
  'Transparent communication'
]

export function ContactInfo() {
  return (
    <div className="bg-dark-surface p-8 lg:p-12">
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-display font-bold text-3xl text-white mb-8">
          Let's Build Something Amazing Together
        </h2>
        
        <p className="text-lg text-dark-muted mb-12 leading-relaxed">
          Ready to transform your business with cutting-edge technology? 
          Our team of experts is here to help you every step of the way.
        </p>
        
        {/* Contact Methods */}
        <div className="space-y-6 mb-12">
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start space-x-4"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-lg flex items-center justify-center flex-shrink-0">
                <method.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">
                  {method.title}
                </h3>
                <p className="text-accent-cyan font-medium mb-1">
                  {method.details}
                </p>
                <p className="text-sm text-dark-muted">
                  {method.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* What You Get */}
        <div className="glass-effect rounded-xl p-6 mb-8">
          <h3 className="font-display font-bold text-xl text-white mb-4">
            What You Get
          </h3>
          <ul className="space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center text-dark-muted">
                <div className="w-2 h-2 bg-accent-cyan rounded-full mr-3 flex-shrink-0" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
        
        {/* Schedule Meeting */}
        <div className="text-center">
          <button className="group glass-effect text-white px-6 py-3 rounded-lg font-medium hover:bg-white/10 transition-all duration-300 flex items-center space-x-2 mx-auto">
            <Calendar className="w-5 h-5" />
            <span>Schedule a Call</span>
          </button>
          <p className="text-sm text-dark-muted mt-2">
            Prefer to talk? Book a 30-minute consultation
          </p>
        </div>
      </motion.div>
    </div>
  )
}