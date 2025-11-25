import Link from 'next/link';
import { Twitter, Linkedin, Github, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const navigation = {
    product: [
      { name: 'Features', href: '#services' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Testimonials', href: '#testimonials' },
      { name: 'Contact', href: '#contact' }
    ],
    company: [
      { name: 'About', href: '#about' },
      { name: 'Blog', href: '#contact' },
      { name: 'Careers', href: '#contact' },
      { name: 'Press', href: '#contact' }
    ],
    legal: [
      { name: 'Privacy', href: '#contact' },
      { name: 'Terms', href: '#contact' },
      { name: 'Security', href: '#contact' },
      { name: 'Cookies', href: '#contact' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: '#contact' },
    { name: 'LinkedIn', icon: Linkedin, href: '#contact' },
    { name: 'GitHub', icon: Github, href: '#contact' }
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column - Wider */}
            <div className="lg:col-span-5">
              <Link href="/" className="inline-block group">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center group-hover:bg-violet-700 transition-colors duration-300">
                    <span className="text-white font-bold text-xl">C</span>
                  </div>
                  <span className="text-2xl font-bold text-white font-['Sora']">ChantSense</span>
                </div>
              </Link>
              <p className="mt-6 text-slate-400 leading-relaxed max-w-md">
                Transform stadium energy into actionable insights. Real-time crowd sentiment analysis for the modern sports era.
              </p>
              
              {/* Contact Info */}
              <div className="mt-8 space-y-3">
                <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">hello@chantsense.com</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-slate-400 hover:text-emerald-400 transition-colors duration-300">
                  <MapPin className="w-5 h-5" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8 flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-emerald-400 hover:border-emerald-400 hover:bg-slate-800 transition-all duration-300"
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
              {/* Product */}
              <div>
                <h3 className="text-white font-semibold font-['Sora'] text-sm uppercase tracking-wider mb-4">
                  Product
                </h3>
                <ul className="space-y-3">
                  {navigation.product.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-white font-semibold font-['Sora'] text-sm uppercase tracking-wider mb-4">
                  Company
                </h3>
                <ul className="space-y-3">
                  {navigation.company.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="text-white font-semibold font-['Sora'] text-sm uppercase tracking-wider mb-4">
                  Legal
                </h3>
                <ul className="space-y-3">
                  {navigation.legal.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.href}
                        className="text-slate-400 hover:text-violet-400 transition-colors duration-300 text-sm"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} ChantSense. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a href="#contact" className="text-slate-500 hover:text-violet-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </a>
              <a href="#contact" className="text-slate-500 hover:text-violet-400 transition-colors duration-300 text-sm">
                Terms of Service
              </a>
              <a href="#contact" className="text-slate-500 hover:text-violet-400 transition-colors duration-300 text-sm">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
