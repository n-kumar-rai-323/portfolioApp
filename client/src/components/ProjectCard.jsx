const imageMap = {
  'RAG AI Document Assistant': '/images/rag-ai-document-assistant.svg',
  'Blood Donation Platform': '/images/blood-donation-platform.svg',
  'EasyMart Backend System': '/images/easymart-backend-system.svg',
  'Job Board Web Application': '/images/job-board-web-application.svg',
};

const ProjectCard = ({ project }) => {
  const imageSrc = project.image || imageMap[project.title] || '/images/project-default.svg';

  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-0 shadow-soft transition hover:-translate-y-1 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900">
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={imageSrc}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="mt-6 space-y-3 px-6 pb-6 pt-4">
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.technologies?.map((tech) => (
            <span key={tech} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveLink && (
            <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-900 transition hover:text-slate-700 dark:text-slate-100 dark:hover:text-slate-300">
              Live demo
            </a>
          )}
          {project.repoLink && (
            <a href={project.repoLink} target="_blank" rel="noreferrer" className="text-sm font-semibold text-slate-900 transition hover:text-slate-700 dark:text-slate-100 dark:hover:text-slate-300">
              GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
