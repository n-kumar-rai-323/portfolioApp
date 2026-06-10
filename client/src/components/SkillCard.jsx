const SkillCard = ({ skill }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-slate-900 dark:text-white">{skill.name}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{skill.category}</p>
        </div>
        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{skill.level}%</span>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500" style={{ width: `${skill.level}%` }} />
      </div>
    </div>
  );
};

export default SkillCard;
