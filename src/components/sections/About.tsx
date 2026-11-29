import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { personalInfo } from '@/data/portfolio';

const highlights = [
  {
    icon: 'brain',
    title: 'Deep Learning & GenAI',
    description: 'Architecting and deploying cutting-edge models including GANs, Transformers, LLMs, and RAG pipelines for real-world applications.',
  },
  {
    icon: 'code',
    title: 'Production Engineering',
    description: 'Building scalable ML systems with FastAPI, Docker containerization, and robust deployment pipelines for high-performance inference.',
  },
  {
    icon: 'database',
    title: 'Data Science & Analytics',
    description: 'End-to-end data workflows: profiling, feature engineering, statistical modeling, and interactive BI dashboards (Power BI, Tableau).',
  },
  {
    icon: 'rocket',
    title: 'Continuous Learning',
    description: 'Committed to staying at the forefront of AI research with certifications in Data Analysis (DEPI), ML, and networking (CCNA).',
  },
];

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
            Turning Data into Intelligent Solutions
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            {personalInfo.bio}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          <Card variant="outlined" padding="lg" className="h-full">
            <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6 flex items-center gap-2">
              <Icon name="graduationCap" size={22} className="text-primary-600 dark:text-primary-400" />
              Education
            </h3>
            <div className="space-y-5">
              <div className="p-4 bg-dark-50 dark:bg-dark-900 rounded-xl">
                <div className="font-medium text-dark-900 dark:text-dark-50">
                  Bachelor's in Computer Science (AI Major)
                </div>
                <div className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                  Benha National University, Egypt
                </div>
                <div className="text-sm text-dark-500 dark:text-dark-400 mt-1">
                  Graduation: 2026 | GPA: 3.36/4.0 | Very Good with Honors
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl text-center">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">4+</div>
                  <div className="text-xs text-dark-500 dark:text-dark-400">Years Study</div>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-xl text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">3</div>
                  <div className="text-xs text-dark-500 dark:text-dark-400">Certifications</div>
                </div>
              </div>
            </div>
          </Card>

          <Card variant="outlined" padding="lg" className="h-full">
            <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6 flex items-center gap-2">
              <Icon name="flaskConical" size={22} className="text-primary-600 dark:text-primary-400" />
              Certifications
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-dark-50 dark:bg-dark-900 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                  <Icon name="award" size={20} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <div className="font-medium text-dark-900 dark:text-dark-50">Data Analysis Track</div>
                  <div className="text-sm text-dark-500 dark:text-dark-400">Egypt Digital Pioneers (DEPI), MCIT</div>
                  <div className="text-xs text-dark-400 dark:text-dark-500 mt-1">June 2024 – Dec 2024</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-dark-50 dark:bg-dark-900 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                  <Icon name="award" size={20} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <div className="font-medium text-dark-900 dark:text-dark-50">Python for Machine Learning</div>
                  <div className="text-sm text-dark-500 dark:text-dark-400">Benha National University</div>
                  <div className="text-xs text-dark-400 dark:text-dark-500 mt-1">2024</div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 bg-dark-50 dark:bg-dark-900 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                  <Icon name="award" size={20} className="text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <div className="font-medium text-dark-900 dark:text-dark-50">CCNA Routing & Switching</div>
                  <div className="text-sm text-dark-500 dark:text-dark-400">Cisco Networking Academy</div>
                  <div className="text-xs text-dark-400 dark:text-dark-500 mt-1">2022</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-dark-900 dark:text-dark-50 text-center mb-10">
            Core Expertise
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <Card variant="elevated" padding="lg" className="h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon name={item.icon as any} size={24} className="text-primary-600 dark:text-primary-400" />
                  </div>
                  <h4 className="font-semibold text-dark-900 dark:text-dark-50 mb-2">{item.title}</h4>
                  <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16"
        >
          <Card variant="outlined" padding="lg">
            <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-6 flex items-center gap-2">
              <Icon name="users" size={22} className="text-primary-600 dark:text-primary-400" />
              Soft Skills & Languages
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-medium text-dark-900 dark:text-dark-50 mb-4">Soft Skills</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Problem Solving & Critical Thinking',
                    'Continuous & Self-directed Learning',
                    'Time Management & Accountability',
                    'Technical Report Writing & Presentation',
                    'Agile Team Collaboration',
                  ].map((skill) => (
                    <span key={skill} className="px-3 py-1.5 bg-dark-100 dark:bg-dark-800 text-dark-700 dark:text-dark-300 rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-medium text-dark-900 dark:text-dark-50 mb-4">Languages</h4>
                <div className="space-y-3">
                  {[
                    { lang: 'Arabic', level: 'Native', proficiency: 100 },
                    { lang: 'English', level: 'Intermediate (B1)', proficiency: 65 },
                  ].map((l) => (
                    <div key={l.lang}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-dark-900 dark:text-dark-50">{l.lang}</span>
                        <span className="text-dark-500 dark:text-dark-400">{l.level}</span>
                      </div>
                      <div className="h-2 bg-dark-100 dark:bg-dark-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary-600 dark:bg-primary-400 rounded-full transition-all duration-500"
                          style={{ width: `${l.proficiency}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}