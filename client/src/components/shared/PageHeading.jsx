const PageHeading = ({ title, description, action }) => (
  <header className="page-heading mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl px-5 py-5 sm:px-6 sm:py-6">
    <div aria-hidden="true" className="page-echo">
      <span /><span /><span /><span /><span />
    </div>
    <div className="min-w-0">
      <h1 className="text-2xl font-semibold tracking-tight break-words text-white sm:text-3xl">{title}</h1>
      {description && <p className="mt-1 text-sm leading-6 text-blue-100">{description}</p>}
    </div>
    {action}
  </header>
);

export default PageHeading;
