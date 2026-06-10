const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex min-h-[240px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <p>{message}</p>
    </div>
  );
};

export default Loading;
