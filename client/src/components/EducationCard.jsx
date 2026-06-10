const EducationCard = ({ education }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{education.degree}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{education.institute}</p>
        </div>
        <span className="text-sm text-slate-600 dark:text-slate-300">{education.year}</span>
      </div>
      {education.summary && <p className="mt-4 text-slate-600 dark:text-slate-300">{education.summary}</p>}
    </div>
  );
};

export default EducationCard;
