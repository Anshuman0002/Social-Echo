import { Link } from "react-router-dom";

const EmptyState = ({ icon: Icon, title, description, actionLabel, actionTo }) => (
  <div className="workspace-panel flex flex-col items-center px-5 py-10 text-center sm:py-12">
    {Icon && (
      <span className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-[#e8f1f9] text-[#135ca6]" aria-hidden="true">
        <Icon className="h-6 w-6" />
      </span>
    )}
    <h2 className="text-lg font-semibold">{title}</h2>
    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{description}</p>
    {actionTo && <Link className="workspace-primary mt-5" to={actionTo}>{actionLabel}</Link>}
  </div>
);

export default EmptyState;
