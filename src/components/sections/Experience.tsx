import { motion } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { experience, education, certifications } from '@/data/portfolio';

interface TimelineItemProps {
  children: React.ReactNode;
  date: string;
  current?: boolean;
  index: number;
}

function TimelineItem({ children, date, current, index }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      <div className="absolute left-0 top-1">
        <div className={cn(
          'w-4 h-4 rounded-full border-4 border-white dark:border-dark-950 z-10',
          current
            ? 'bg-primary-500 border-primary-500 animate-pulse'
            : 'bg-dark-300 dark:bg-dark-600'
        )} />
        {!current && (
          <div className="absolute left-1.5 top-5 h-full w-0.5 bg-dark-200 dark:bg-dark-700" />
        )}
      </div>
      <div className="ml-4">{children}</div>
    </motion.div>
  );
}

function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-dark-50 dark:bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
            Experience & Education
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            A timeline of academic achievements, certifications, and practical experience building ML systems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-8 flex items-center gap-2">
              <Icon name="briefcase" size={22} className="text-primary-600 dark:text-primary-400" />
              Experience & Certifications
            </h3>
            <div className="relative">
              <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-700" />
              {experience.map((exp, index) => (
                <TimelineItem key={exp.id} date={`${exp.startDate} – ${exp.endDate}`} current={exp.current} index={index}>
                  <Card variant="outlined" padding="lg" className="h-full">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h4 className="font-semibold text-dark-900 dark:text-dark-50">{exp.role}</h4>
                        <p className="text-primary-600 dark:text-primary-400 text-sm mt-1">{exp.company}</p>
                      </div>
                      <span className="text-sm text-dark-500 dark:text-dark-400 whitespace-nowrap flex-shrink-0">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    <p className="text-sm text-dark-600 dark:text-dark-400 mb-3">{exp.location}</p>
                    <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400 mb-4">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Icon name="check" size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" size="sm" className="text-xs">{tech}</Badge>
                      ))}
                    </div>
                  </Card>
                </TimelineItem>
              ))}
              {certifications.map((cert, index) => (
                <TimelineItem key={cert.id} date={cert.date} index={experience.length + index}>
                  <Card variant="outlined" padding="lg" className="h-full border-primary-200 dark:border-primary-800">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                        <Icon name="award" size={20} className="text-primary-600 dark:text-primary-400" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-dark-900 dark:text-dark-50">{cert.name}</h4>
                        <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{cert.issuer}</p>
                        <p className="text-xs text-dark-400 dark:text-dark-500 mt-1">{cert.date}</p>
                      </div>
                    </div>
                  </Card>
                </TimelineItem>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="text-xl font-semibold text-dark-900 dark:text-dark-50 mb-8 flex items-center gap-2">
              <Icon name="graduationCap" size={22} className="text-primary-600 dark:text-primary-400" />
              Education
            </h3>
            <div className="relative">
              <div className="absolute left-1.5 top-0 bottom-0 w-0.5 bg-dark-200 dark:bg-dark-700" />
              {education.map((edu, index) => (
                <TimelineItem key={edu.id} date={edu.graduationYear} index={index}>
                  <Card variant="elevated" padding="lg" className="h-full">
                    <div className="mb-4">
                      <h4 className="font-semibold text-dark-900 dark:text-dark-50">{edu.degree}</h4>
                      <p className="text-primary-600 dark:text-primary-400 text-sm mt-1">{edu.institution}</p>
                      <p className="text-sm text-dark-500 dark:text-dark-400 mt-1">{edu.location} • {edu.graduationYear}</p>
                    </div>
                    {edu.gpa && (
                      <div className="flex items-center gap-3 mb-4 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">{edu.gpa}</div>
                        <div>
                          <div className="text-sm font-medium text-dark-900 dark:text-dark-50">GPA</div>
                          <div className="text-xs text-dark-500 dark:text-dark-400">{edu.honors}</div>
                        </div>
                      </div>
                    )}
                    {edu.description && (
                      <ul className="space-y-2 text-sm text-dark-600 dark:text-dark-400">
                        {edu.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Icon name="check" size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </Card>
                </TimelineItem>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}