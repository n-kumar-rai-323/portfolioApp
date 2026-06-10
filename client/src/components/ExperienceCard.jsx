const ExperienceCard = ({ experience }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{experience.position}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{experience.company}</p>
        </div>
        <span className="text-sm text-slate-600 dark:text-slate-300">{experience.duration}</span>
      </div>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600 dark:text-slate-300">
        {experience.responsibilities?.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceCard;
