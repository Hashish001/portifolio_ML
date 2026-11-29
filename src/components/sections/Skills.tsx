import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { skills } from '@/data/portfolio';

const categoryIcons: Record<string, string> = {
  'Programming & Data': 'code',
  'Machine Learning & Deep Learning': 'brain',
  'Frameworks & MLOps': 'layoutDashboard',
  'Business Intelligence & Analytics': 'barChart',
};

export function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-dark-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
            Technologies & Tools I Work With
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            A curated stack built through academic rigor, certifications, and hands-on project delivery.
            Each category represents deep practical experience, not just surface familiarity.
          </p>
        </motion.div>

        <div className="space-y-8">
          {skills.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: catIndex * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center">
                  <Icon name={categoryIcons[category.category] || 'code'} size={20} className="text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50">{category.category}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.items.map((skill, skillIndex) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.03, duration: 0.3 }}
                  >
                    <Badge variant="outline" size="md" className="group hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:border-primary-300 dark:hover:border-primary-700 transition-all">
                      {skill.name}
                      {skill.level && (
                        <span className="ml-2 px-2 py-0.5 text-xs font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          {skill.level}%
                        </span>
                      )}
                    </Badge>
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: skills.length * 0.1, duration: 0.5 }}
            className="mt-8"
          >
            <Card variant="outlined" padding="lg">
              <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6 flex items-center gap-2">
                <Icon name="flaskConical" size={22} className="text-primary-600 dark:text-primary-400" />
                Proficiency Scale
              </h3>
              <div className="grid sm:grid-cols-3 gap-6 text-center">
                <div className="p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">90-100%</div>
                  <div className="text-sm text-dark-600 dark:text-dark-400 mt-1">Expert / Production Ready</div>
                </div>
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 dark:text-green-400">75-89%</div>
                  <div className="text-sm text-dark-600 dark:text-dark-400 mt-1">Advanced / Deep Practical</div>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">60-74%</div>
                  <div className="text-sm text-dark-600 dark:text-dark-400 mt-1">Intermediate / Growing</div>
                </div>
              </div>
              <p className="text-sm text-dark-500 dark:text-dark-400 mt-6 text-center">
                Self-assessed proficiency based on project complexity, production deployment experience, and continuous learning.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}