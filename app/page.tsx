'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Menu, X, ArrowRight, Mail, Phone, Github, Linkedin, Star, Zap, Shield, Smartphone } from 'lucide-react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50 text-slate-900">
      {/* Header */}
      <motion.header 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? 'glass-effect shadow-lg' : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-4"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg text-white font-bold text-xl">
              B
            </div>
            <div>
              <h1 className="text-xl font-semibold">Brainlow</h1>
              <p className="text-sm text-slate-500">Modern websites & brand experiences</p>
            </div>
          </motion.div>

          <nav className="hidden md:flex gap-6 items-center text-sm">
            {['Services', 'Work', 'About', 'Contact'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-indigo-600 transition-colors"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="py-2 px-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get started
            </motion.a>
          </nav>

          <motion.button
            className="md:hidden p-2 rounded-md bg-slate-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden glass-effect border-t"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="p-6 space-y-4">
              {['Services', 'Work', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block hover:text-indigo-600 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.header>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
            >
              <motion.h2
                className="text-4xl md:text-6xl font-extrabold leading-tight"
                variants={fadeInUp}
                transition={{ duration: 0.6 }}
              >
                Beautifully crafted{' '}
                <span className="gradient-text">websites</span>{' '}
                for forward-thinking brands
              </motion.h2>
              
              <motion.p
                className="mt-6 text-slate-600 text-lg max-w-xl"
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Brainlow builds modern, conversion-first websites with a focus on speed, accessibility and delightful design. Handled by{' '}
                <strong>NateshKannaR</strong>.
              </motion.p>

              <motion.div
                className="mt-8 flex gap-4"
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-indigo-600 text-white py-3 px-6 rounded-lg shadow-lg hover:bg-indigo-700 transition-colors"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Hire Brainlow <ArrowRight size={16} />
                </motion.a>
                <motion.a
                  href="#work"
                  className="inline-flex items-center gap-2 py-3 px-6 rounded-lg border border-slate-200 hover:border-indigo-300 transition-colors"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View portfolio
                </motion.a>
              </motion.div>

              <motion.div
                className="mt-10 grid grid-cols-2 gap-6 text-sm"
                variants={fadeInUp}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide">Handled by</div>
                  <div className="font-semibold text-slate-700">NateshKannaR</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wide">Contact</div>
                  <div className="font-semibold text-slate-700">+91 78068 69597</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6">
                  <h3 className="font-semibold text-lg">Quick project brief</h3>
                  <p className="text-slate-600 mt-2">Tell us what you need and we'll reply with a scoped proposal, timeline and fixed price.</p>

                  <div className="mt-6 space-y-3">
                    {[
                      { icon: <Star size={16} />, text: 'Custom UI & branding' },
                      { icon: <Zap size={16} />, text: 'Responsive builds (React / Next.js)' },
                      { icon: <Shield size={16} />, text: 'Performance & SEO-first' }
                    ].map((item, i) => (
                      <motion.div
                        key={i}
                        className="flex items-center gap-3 text-sm"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <span className="text-indigo-600">{item.icon}</span>
                        {item.text}
                      </motion.div>
                    ))}
                  </div>

                  <motion.a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Start with a quick message <ArrowRight size={14} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Services */}
        <motion.section
          id="services"
          className="max-w-6xl mx-auto px-6 py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold">Services</h3>
            <p className="text-slate-600 mt-4 max-w-2xl mx-auto">End-to-end website design & development for startups, agencies and solo founders.</p>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { title: 'Design System & Branding', desc: 'Atomic UI, Figma prototypes, brand guidelines.', icon: <Star /> },
              { title: 'Custom Development', desc: 'React / Next.js, headless CMS, SSR when needed.', icon: <Zap /> },
              { title: 'Performance & SEO', desc: 'Lighthouse-optimized, semantic HTML and fast load.', icon: <Shield /> },
              { title: 'E-commerce', desc: 'Shopify/Commerce.js integration & fast checkout flows.', icon: <Smartphone /> },
              { title: 'CMS & Content', desc: 'Sanity/Contentful/Strapi setups with editorial workflows.', icon: <Mail /> },
              { title: 'Maintenance', desc: 'Monitoring, updates, and feature iterations.', icon: <Phone /> }
            ].map((service, i) => (
              <motion.div
                key={service.title}
                className="group p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
                variants={fadeInUp}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h4 className="font-semibold text-lg mb-2">{service.title}</h4>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Work Portfolio */}
        <motion.section
          id="work"
          className="max-w-6xl mx-auto px-6 py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-bold">Selected work</h3>
            <a href="#contact" className="text-sm text-indigo-600 hover:text-indigo-700 transition-colors">
              See all projects →
            </a>
          </div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <motion.article
                key={i}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
                variants={fadeInUp}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -5 }}
              >
                <div className="h-48 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-slate-400 group-hover:from-indigo-200 group-hover:to-purple-200 transition-colors">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg">
                      <Zap className="text-indigo-600" size={24} />
                    </div>
                    Project {i + 1}
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-semibold text-lg mb-2">Project Title {i + 1}</h4>
                  <p className="text-slate-600 text-sm mb-4">Brief description of the project, objective and outcome. Clean UI, accessible and high-performance.</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="px-2 py-1 bg-slate-100 rounded">React</span>
                    <span className="px-2 py-1 bg-slate-100 rounded">Design</span>
                    <span className="px-2 py-1 bg-slate-100 rounded">SEO</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        {/* About */}
        <motion.section
          id="about"
          className="max-w-6xl mx-auto px-6 py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6">About Brainlow</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              <strong>Brainlow</strong> is a small, design-led studio focused on building websites that look great and perform even better. Projects are handled by <strong>NateshKannaR</strong> — a designer-developer who values clarity, speed and measurable results.
            </p>
          </div>
        </motion.section>

        {/* Contact */}
        <motion.section
          id="contact"
          className="max-w-6xl mx-auto px-6 py-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <motion.div variants={fadeInUp} transition={{ duration: 0.6 }}>
              <h3 className="text-3xl font-bold mb-4">Let's build something together</h3>
              <p className="text-slate-600 mb-8">Drop a message with your project details and I'll respond with an estimate and timeline.</p>

              <div className="space-y-4">
                {[
                  { icon: <Phone size={20} />, label: 'Phone', value: '+91 78068 69597' },
                  { icon: <Mail size={20} />, label: 'Email', value: 'nateshnkraja@gmail.com', href: 'mailto:nateshnkraja@gmail.com' },
                  { icon: <Github size={20} />, label: 'GitHub', value: 'github.com/NateshKannaR', href: 'https://github.com/NateshKannaR' },
                  { icon: <Linkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/natesh-kanna-r', href: 'https://www.linkedin.com/in/natesh-kanna-r-a97170276' }
                ].map((contact, i) => (
                  <motion.div
                    key={contact.label}
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    <div className="text-indigo-600">{contact.icon}</div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wide">{contact.label}</div>
                      {contact.href ? (
                        <a href={contact.href} className="font-medium hover:text-indigo-600 transition-colors" target="_blank" rel="noreferrer">
                          {contact.value}
                        </a>
                      ) : (
                        <div className="font-medium">{contact.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.form
              className="bg-white p-8 rounded-2xl shadow-xl"
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full border border-slate-200 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="you@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    className="w-full border border-slate-200 rounded-lg p-3 h-32 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                    placeholder="Brief project description"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-3 px-6 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Send message
                </motion.button>
              </div>
            </motion.form>
          </div>
        </motion.section>

        {/* Footer */}
        <footer className="border-t border-slate-200 mt-16">
          <div className="max-w-6xl mx-auto px-6 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-500">
              <div>© {new Date().getFullYear()} Brainlow — Handled by NateshKannaR</div>
              <div className="flex items-center gap-6">
                <a href="mailto:nateshnkraja@gmail.com" className="hover:text-indigo-600 transition-colors">
                  Email
                </a>
                <a href="https://github.com/NateshKannaR" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/natesh-kanna-r-a97170276" target="_blank" rel="noreferrer" className="hover:text-indigo-600 transition-colors">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}