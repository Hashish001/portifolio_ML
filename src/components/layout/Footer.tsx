import { Icon } from '@/components/ui/Icon';
import { personalInfo } from '@/data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-950 dark:bg-dark-950 text-dark-400 dark:text-dark-500 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold text-dark-50 dark:text-dark-100 mb-4">{personalInfo.name.split(' ')[0]}.</h3>
            <p className="text-sm leading-relaxed mb-4">
              Data Scientist & Machine Learning Engineer building production-ready AI systems.
              Specialized in Deep Learning, GenAI, and MLOps.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/hassanhashish33"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 dark:text-dark-500 hover:text-primary-400 dark:hover:text-primary-400 transition-colors"
                aria-label="GitHub"
              >
                <Icon name="github" size={20} />
              </a>
              <a
                href="https://linkedin.com/in/hassan-ibrahem-0b0ab32a5"
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark-400 dark:text-dark-500 hover:text-primary-400 dark:hover:text-primary-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={20} />
              </a>
              <a
                href="mailto:hassanhashish33@gmail.com"
                className="text-dark-400 dark:text-dark-500 hover:text-primary-400 dark:hover:text-primary-400 transition-colors"
                aria-label="Email"
              >
                <Icon name="mail" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-dark-50 dark:text-dark-100 mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase() === 'home' ? 'hero' : item.toLowerCase()}`}
                  className="block text-sm text-dark-400 dark:text-dark-500 hover:text-primary-400 dark:hover:text-primary-400 transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-dark-50 dark:text-dark-100 mb-4">Connect</h4>
            <address className="not-italic text-sm space-y-2 text-dark-400 dark:text-dark-500">
              <div className="flex items-center gap-2">
                <Icon name="mail" size={16} />
                <a href="mailto:hassanhashish33@gmail.com" className="hover:text-primary-400 dark:hover:text-primary-400 transition-colors">
                  hassanhashish33@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="phone" size={16} />
                <a href="tel:+201008657745" className="hover:text-primary-400 dark:hover:text-primary-400 transition-colors">
                  +20 1008657745
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="graduationCap" size={16} />
                <span>Obour City, Cairo</span>
              </div>
            </address>
          </div>
        </div>

        <div className="pt-8 border-t border-dark-800 dark:border-dark-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-dark-500 dark:text-dark-400">
              &copy; {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            <p className="text-xs text-dark-600 dark:text-dark-400">
              Built with React, TypeScript, Tailwind CSS & Framer Motion
            </p>
            <p className="text-xs text-dark-600 dark:text-dark-400">
              Deployed on GitHub Pages
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}