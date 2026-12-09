/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioProject, Language } from '../types';

interface PortfolioProps {
  language: Language;
  projects: PortfolioProject[];
}

export default function Portfolio({ language, projects }: PortfolioProps) {
  const t = language === 'en'
    ? { title: 'Portfolio', subtitle: 'Selected Projects & Work', featured: 'Featured', view: 'View Project', all: 'View All Projects' }
    : { title: 'پرتفوی', subtitle: 'پروژه‌های انتخاب شده و کارها', featured: 'ویژه', view: 'مشاهده پروژه', all: 'مشاهده تمامی پروژه‌ها' };

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${language === 'fa' ? 'text-right' : 'text-left'}`}>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider text-[#ffd400] bg-[#ffd400]/10">
            {t.featured}
          </span>
          <h2 className="mt-3 text-3xl font-black text-white tracking-tight">{t.title}</h2>
          <p className="mt-4 text-sm text-[#9fb3da] max-w-2xl mx-auto">{t.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.length > 0 ? (
            <>
              <div className="lg:col-span-3 grid gap-8 md:grid-cols-3">
                {featured.map((project) => (
                  <ProjectCard project={project} language={language} featured />
                ))}
              </div>
            </>
          ) : null}

          <div className="grid gap-8 md:grid-cols-3">
            {rest.map((project) => (
              <ProjectCard project={project} language={language} />
            ))}
          </div>
        </div>

        {projects.length === 0 && (
          <div className="rounded-2xl border border-[#263452] bg-[#11192e]/70 p-16 text-center text-[#9fb3da]">
            No projects yet. Add your first project from the admin panel.
          </div>
        )}
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: PortfolioProject;
  language: Language;
  featured?: boolean;
}

function ProjectCard({ project, language, featured }: ProjectCardProps) {
  const title = language === 'fa' ? project.titleFa : project.titleEn;
  const description = language === 'fa' ? project.descriptionFa : project.descriptionEn;
  const category = language === 'fa' ? project.categoryFa : project.categoryEn;

  return (
    <article className="rounded-2xl border border-[#263452] bg-[#0b1020]/80 p-6 hover:border-[#ffd400]/50 transition-all group overflow-hidden">
      {project.image && (
        <div className="mb-4 rounded-xl overflow-hidden bg-[#11192e]">
          <img src={project.image} alt={title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
      )}
      <div className="flex items-start justify-between gap-3 mb-2">
        <span className="text-[10px] font-black text-[#ffd400] tracking-wider uppercase">{featured ? 'FEATURED' : category}</span>
        {project.url && (
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-xs text-[#9fb3da] hover:text-white transition-colors">
            {language === 'fa' ? 'مشاهده پروژه' : 'View Project'}
          </a>
        )}
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#ffd400] transition-colors">{title}</h3>
      <p className="text-sm text-[#c8d4ed]/70 line-clamp-3">{description}</p>
    </article>
  );
}