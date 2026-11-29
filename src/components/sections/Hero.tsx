import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Card } from '@/components/ui/Card';
import { personalInfo, quickStats } from '@/data/portfolio';
import { cn } from '@/utils/cn';

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-transparent to-purple-500/10 dark:from-primary-900/20 dark:via-transparent dark:to-purple-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-500/5 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500" />
                </span>
                Data Scientist & ML Engineer
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-900 dark:text-dark-50 leading-tight mb-6">
                {personalInfo.name}
              </h1>

              <p className="text-lg sm:text-xl text-dark-600 dark:text-dark-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {personalInfo.bio}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
                <Button
                  size="lg"
                  onClick={() => scrollToSection('#projects')}
                  className="group"
                >
                  View Projects
                  <Icon name="arrowRight" size={18} className="transition-transform group-hover:translate-x-1" />
                </Button>
                <a href={personalInfo.cvUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg">
                    <Icon name="download" size={18} />
                    Download CV
                  </Button>
                </a>
                <Button variant="ghost" size="lg" onClick={() => scrollToSection('#contact')}>
                  <Icon name="mail" size={18} />
                  Contact Me
                </Button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 max-w-xl mx-auto lg:mx-0">
                {quickStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
                    className="text-center p-4 bg-white/50 dark:bg-dark-900/50 backdrop-blur-sm rounded-2xl border border-dark-100 dark:border-dark-800"
                  >
                    <Icon name={stat.icon as any} size={24} className="text-primary-600 dark:text-primary-400 mx-auto mb-2" />
                    <div className="text-2xl sm:text-3xl font-bold text-dark-900 dark:text-dark-50">{stat.value}</div>
                    <div className="text-sm text-dark-500 dark:text-dark-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute inset-4 bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-full blur-2xl" />

              <div className="relative rounded-full overflow-hidden border-4 border-white/20 dark:border-dark-800 shadow-2xl">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8">
                <Card variant="elevated" padding="lg" className="min-w-[200px]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                      <Icon name="brain" size={24} className="text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-dark-900 dark:text-dark-50">AI/ML Specialist</div>
                      <div className="text-sm text-dark-500 dark:text-dark-400">Deep Learning • GenAI • MLOps</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Icon name="flaskConical" size={24} className="text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-dark-900 dark:text-dark-50">Production Ready</div>
                      <div className="text-sm text-dark-500 dark:text-dark-400">FastAPI • Docker • Cloud</div>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="absolute -top-4 -left-4 lg:-top-6 lg:-left-6">
                <Card variant="elevated" padding="md" className="min-w-[180px]">
                  <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 mb-1">
                    <Icon name="sparkles" size={18} />
                    <span className="font-semibold text-dark-900 dark:text-dark-50">Featured Work</span>
                  </div>
                  <div className="space-y-1.5 text-sm">
                    <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                      <Icon name="check" size={14} className="text-green-500" />
                      SRGAN Super-Resolution
                    </div>
                    <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                      <Icon name="check" size={14} className="text-green-500" />
                      MedAI Medical Diagnosis
                    </div>
                    <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400">
                      <Icon name="check" size={14} className="text-green-500" />
                      Churn Prediction API
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-20 text-center"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#projects');
            }}
            className="inline-flex items-center gap-2 text-dark-500 dark:text-dark-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <span className="text-sm font-medium">Explore My Work</span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Icon name="chevronDown" size={20} />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}