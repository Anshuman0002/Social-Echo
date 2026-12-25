import { HiOutlineEnvelope, HiOutlinePhone } from "react-icons/hi2";

const ContactLinks = ({ contact, profile = false }) => {
  const phone = contact?.phone?.trim();
  const email = contact?.email?.trim();
  if (!phone && !email) return null;

  const linkStyle =
    "flex min-w-0 items-center gap-2 py-2 text-[#135ca6] hover:underline";

  return (
    <div className={profile
      ? "flex w-full flex-wrap justify-center gap-x-5 text-sm"
      : "flex flex-wrap gap-x-5 border-t border-slate-200 text-sm"
    }>
      {phone && (
        <a className={linkStyle} href={`tel:${phone.replace(/\s/g, "")}`}>
          <HiOutlinePhone aria-hidden="true" className="shrink-0" />
          <span className="break-words">{phone}</span>
        </a>
      )}
      {email && (
        <a className={linkStyle} href={`mailto:${email}`}>
          <HiOutlineEnvelope aria-hidden="true" className="shrink-0" />
          <span className="break-all">{email}</span>
        </a>
      )}
    </div>
  );
};

export default ContactLinks;
