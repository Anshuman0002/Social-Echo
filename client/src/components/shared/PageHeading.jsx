const PageHeading = ({ title, description, action }) => (
  <header className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-slate-200 pb-4">
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
      {description && <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>}
    </div>
    {action}
  </header>
);

export default PageHeading;
