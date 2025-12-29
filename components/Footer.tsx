import Link from 'next/link'

const footerLinks = {
  Services: [
    'Web Development',
    'Mobile Apps',
    'Custom Software',
    'Cloud & DevOps',
    'IT Consulting',
  ],
  Industries: [
    'Startups',
    'SaaS',
    'Fintech',
    'Healthcare',
    'E-commerce',
  ],
  Company: [
    'About Us',
    'Case Studies',
    'Careers',
    'Contact',
  ],
  Resources: [
    'Blog',
    'Documentation',
    'Support',
    'Privacy Policy',
  ],
}

export function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">X</span>
              </div>
              <span className="font-display font-bold text-xl gradient-text">
                Xentora
              </span>
            </div>
            <p className="text-dark-muted text-sm leading-relaxed">
              Engineering digital excellence for modern businesses worldwide.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-white mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-dark-muted hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-dark-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-muted text-sm">
            © 2024 Xentora. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="#" className="text-dark-muted hover:text-white transition-colors duration-200">
              Privacy
            </Link>
            <Link href="#" className="text-dark-muted hover:text-white transition-colors duration-200">
              Terms
            </Link>
            <Link href="#" className="text-dark-muted hover:text-white transition-colors duration-200">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}