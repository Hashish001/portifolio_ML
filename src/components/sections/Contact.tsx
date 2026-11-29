import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { contactLinks, personalInfo } from '@/data/portfolio';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    // Simulate form submission - replace with actual endpoint
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demo, show success. In production, integrate with Formspree, Netlify Forms, or custom backend
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
            Let's Build Something Great Together
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            I'm always open to discussing new projects, ML opportunities, or just connecting with fellow engineers.
            Feel free to reach out through any of the channels below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <Card variant="outlined" padding="lg" className="h-full">
              <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">Direct Contact</h3>
              <div className="space-y-5">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.type === 'external' ? '_blank' : undefined}
                    rel={link.type === 'external' ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-4 p-4 bg-dark-50 dark:bg-dark-900 rounded-xl hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon name={link.icon as any} size={22} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-dark-900 dark:text-dark-50">{link.label}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400 truncate">
                        {link.href.replace(/^(mailto:|tel:|https?:\/\/)/, '')}
                      </p>
                    </div>
                    <Icon name="arrowRight" size={18} className="text-dark-400 dark:text-dark-600 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors" />
                  </a>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-dark-200 dark:border-dark-800">
                <h4 className="font-medium text-dark-900 dark:text-dark-50 mb-4">Or download my CV</h4>
                <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" className="w-full">
                    <Icon name="download" size={18} />
                    Download CV (PDF)
                  </Button>
                </a>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <Card variant="elevated" padding="lg">
              <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-900 dark:text-dark-50 placeholder-dark-400 dark:placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-900 dark:text-dark-50 placeholder-dark-400 dark:placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-900 dark:text-dark-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  >
                    <option value="">Select a topic</option>
                    <option value="ml-opportunity">ML/DS Job Opportunity</option>
                    <option value="collaboration">Collaboration / Project</option>
                    <option value="consulting">Consulting / Freelance</option>
                    <option value="speaking">Speaking / Workshop</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-xl text-dark-900 dark:text-dark-50 placeholder-dark-400 dark:placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-y min-h-[120px]"
                    placeholder="Tell me about your project, opportunity, or just say hi..."
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" loading={status === 'submitting'}>
                  {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                  {status !== 'submitting' && status !== 'success' && <Icon name="arrowRight" size={18} />}
                </Button>

                {status === 'success' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-green-600 dark:text-green-400 text-sm"
                  >
                    Thanks for reaching out! I'll get back to you soon.
                  </motion.p>
                )}

                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center text-red-600 dark:text-red-400 text-sm"
                  >
                    Something went wrong. Please try again or email me directly.
                  </motion.p>
                )}

                <p className="text-xs text-center text-dark-500 dark:text-dark-400">
                  By submitting this form, you agree to your data being processed for communication purposes.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="https://github.com/hassanhashish33"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-xl bg-dark-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
              <Icon name="github" size={20} className="text-dark-600 dark:text-dark-400" />
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/hassan-ibrahem-0b0ab32a5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 p-3 rounded-xl bg-dark-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
              <Icon name="linkedin" size={20} className="text-dark-600 dark:text-dark-400" />
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">LinkedIn</span>
            </a>
            <a
              href="mailto:hassanhashish33@gmail.com"
              className="flex items-center gap-2 p-3 rounded-xl bg-dark-100 dark:bg-dark-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            >
              <Icon name="mail" size={20} className="text-dark-600 dark:text-dark-400" />
              <span className="text-sm font-medium text-dark-700 dark:text-dark-300">Email</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}