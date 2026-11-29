import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { projects, projectTags, Project } from '@/data/portfolio';
import { cn } from '@/utils/cn';

interface ProjectCardProps {
  project: Project;
  index: number;
}

function ProjectCard({ project, index }: ProjectCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <Card variant="elevated" padding="none" className="h-full group overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-dark-100 dark:bg-dark-800">
          {!imageError && project.coverImage ? (
            <img
              src={project.coverImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-500/10 to-purple-500/10">
              <Icon name="fileText" size={48} className="text-primary-300 dark:text-primary-700" />
            </div>
          )}
          <div className="absolute top-3 right-3 flex gap-2">
            {project.githubUrl && (
              <Button variant="ghost" size="sm" className="bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm" onClick={(e) => { e.stopPropagation(); window.open(project.githubUrl!, '_blank'); }}>
                <Icon name="github" size={16} />
              </Button>
            )}
            {project.liveDemoUrl && (
              <Button variant="ghost" size="sm" className="bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm" onClick={(e) => { e.stopPropagation(); window.open(project.liveDemoUrl!, '_blank'); }}>
                <Icon name="externalLink" size={16} />
              </Button>
            )}
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            {project.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="primary" size="sm">{tag}</Badge>
            ))}
            {project.tags.length > 3 && (
              <Badge variant="outline" size="sm">+{project.tags.length - 3}</Badge>
            )}
          </div>

          <h3 className="text-lg font-semibold text-dark-900 dark:text-dark-50 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {project.title}
          </h3>

          <p className="text-sm text-dark-600 dark:text-dark-400 line-clamp-2">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mt-2">
            {project.techStack.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="outline" size="sm" className="text-xs">{tech}</Badge>
            ))}
            {project.techStack.length > 5 && (
              <Badge variant="outline" size="sm" className="text-xs">+{project.techStack.length - 5}</Badge>
            )}
          </div>

          <div className="pt-2 border-t border-dark-100 dark:border-dark-800 flex items-center justify-between">
            <Button variant="ghost" size="sm" className="text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20" onClick={(e) => { e.stopPropagation(); }}>
              View Details
              <Icon name="arrowRight" size={14} className="ml-1" />
            </Button>
            {project.featured && (
              <Badge variant="success" size="sm" className="text-xs">Featured</Badge>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project || !isOpen) return null;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const allImages = [project.coverImage, ...(project.gallery || [])].filter(Boolean);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-dark-950 rounded-2xl shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="absolute top-4 right-4 z-10">
            <Button variant="ghost" size="sm" className="bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm rounded-full" onClick={onClose} aria-label="Close modal">
              <Icon name="x" size={20} />
            </Button>
          </div>

          {allImages.length > 0 && (
            <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-dark-100 dark:bg-dark-800">
              <img
                src={allImages[currentImageIndex]!}
                alt={`${project.title} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentImageIndex((currentImageIndex - 1 + allImages.length) % allImages.length)}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm hover:bg-white dark:hover:bg-dark-800 transition-colors"
                    aria-label="Previous image"
                  >
                    <Icon name="chevronRight" size={20} className="rotate-180" />
                  </button>
                  <button
                    onClick={() => setCurrentImageIndex((currentImageIndex + 1) % allImages.length)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 dark:bg-dark-900/90 backdrop-blur-sm hover:bg-white dark:hover:bg-dark-800 transition-colors"
                    aria-label="Next image"
                  >
                    <Icon name="chevronRight" size={20} />
                  </button>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {allImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentImageIndex(i)}
                        className={cn(
                          'w-2 h-2 rounded-full transition-all',
                          i === currentImageIndex
                            ? 'bg-white dark:bg-dark-50 w-6'
                            : 'bg-white/50 dark:bg-dark-50/50 hover:bg-white/75'
                        )}
                        aria-label={`Go to image ${i + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          )}

          <div className="p-6 lg:p-8 space-y-6">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="primary" size="sm">{tag}</Badge>
              ))}
            </div>

            <h2 id="project-modal-title" className="text-2xl lg:text-3xl font-bold text-dark-900 dark:text-dark-50">
              {project.title}
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm">
                    <Icon name="github" size={16} />
                    GitHub
                  </Button>
                </a>
              )}
              {project.liveDemoUrl && (
                <a href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="sm">
                    <Icon name="externalLink" size={16} />
                    Live Demo
                  </Button>
                </a>
              )}
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3 flex items-center gap-2">
                  <Icon name="helpCircle" size={18} className="text-primary-600 dark:text-primary-400" />
                  Problem & Objective
                </h3>
                <p className="text-dark-600 dark:text-dark-400 leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3 flex items-center gap-2">
                  <Icon name="cpu" size={18} className="text-primary-600 dark:text-primary-400" />
                  Approach & Architecture
                </h3>
                <p className="text-dark-600 dark:text-dark-400 leading-relaxed">{project.approach}</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3 flex items-center gap-2">
                <Icon name="code" size={18} className="text-primary-600 dark:text-primary-400" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <Badge key={tech} variant="outline" size="sm">{tech}</Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-3 flex items-center gap-2">
                <Icon name="barChart" size={18} className="text-primary-600 dark:text-primary-400" />
                Key Results & Metrics
              </h3>
              <ul className="space-y-2">
                {project.keyResults.map((result, i) => (
                  <li key={i} className="flex items-start gap-3 text-dark-600 dark:text-dark-400">
                    <Icon name="check" size={18} className="text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Projects() {
  const [activeTag, setActiveTag] = useState('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filteredProjects, setFilteredProjects] = useState(projects);

  useEffect(() => {
    if (activeTag === 'all') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(p => p.tags.includes(activeTag)));
    }
  }, [activeTag]);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-white dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-50 mb-4">
            Real-World ML Systems & Data Solutions
          </h2>
          <p className="text-lg text-dark-600 dark:text-dark-300 leading-relaxed">
            End-to-end projects spanning Deep Learning, Computer Vision, MLOps, and Business Intelligence.
            Each project demonstrates production-ready engineering practices.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex flex-wrap gap-2 justify-center" role="tablist" aria-label="Project filters">
            {projectTags.map((tag) => (
              <button
                key={tag.id}
                role="tab"
                aria-selected={activeTag === tag.id}
                onClick={() => setActiveTag(tag.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  activeTag === tag.id
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/25'
                    : 'bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 hover:text-primary-600 dark:hover:text-primary-400'
                )}
              >
                {tag.label} <span className="ml-1 opacity-60">({tag.count})</span>
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          key={activeTag}
          transition={{ duration: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
          {filteredProjects.length === 0 && (
            <div className="col-span-full text-center py-12">
              <Icon name="filter" size={48} className="text-dark-300 dark:text-dark-700 mx-auto mb-4" />
              <p className="text-dark-500 dark:text-dark-400">No projects found for this filter.</p>
            </div>
          )}
        </motion.div>

        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}