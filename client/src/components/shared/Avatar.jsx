import { useState } from "react";

const colors = [
  "bg-blue-100 text-blue-900",
  "bg-teal-100 text-teal-900",
  "bg-violet-100 text-violet-900",
  "bg-orange-100 text-orange-900",
];

const Avatar = ({ user, className }) => {
  const [failedUrl, setFailedUrl] = useState(null);
  const { name, avatar } = user;
  const hasPhoto = avatar && avatar !== failedUrl &&
    avatar !== "https://raw.githubusercontent.com/nz-m/public-files/main/dp.jpg";
  const shape = `shrink-0 rounded-full ${className}`;

  if (hasPhoto) {
    return (
      <img src={avatar} alt="" loading="lazy" className={`${shape} object-cover`}
        onError={() => setFailedUrl(avatar)} />
    );
  }

  const words = name?.trim().split(/\s+/) || [];
  const initials = words.slice(0, 2).map((word) => word.charAt(0)).join("");
  const color = colors[(name?.length || 0) % colors.length];
  return (
    <span aria-hidden="true" className={`${shape} ${color} grid place-items-center font-semibold uppercase`}>
      {initials || "?"}
    </span>
  );
};

export default Avatar;
