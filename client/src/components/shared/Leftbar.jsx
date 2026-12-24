import { useEffect, memo } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { getJoinedCommunitiesAction } from "../../redux/actions/communityActions";
import {
  HiOutlineHome,
  HiOutlineUserCircle,
  HiOutlineRectangleStack,
  HiOutlineBookmark,
  HiOutlineUserGroup,
} from "react-icons/hi2";

const primaryLinks = [
  { to: "/home", label: "Home", Icon: HiOutlineHome },
  { to: "/communities", label: "Explore communities", Icon: HiOutlineUserGroup },
  { to: "/saved", label: "Saved", Icon: HiOutlineBookmark },
  { to: "/following", label: "Following", Icon: HiOutlineRectangleStack },
  { to: "/profile", label: "Profile", Icon: HiOutlineUserCircle },
];

const Leftbar = ({ showLeftbar, closeLeftbar }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const isGeneralUser = useSelector((state) => state.auth?.userData?.role === "general");
  const joinedCommunities = useSelector((state) => state.community?.joinedCommunities);

  useEffect(() => {
    dispatch(getJoinedCommunitiesAction());
  }, [dispatch]);

  return (
    <nav
      id="workspace-navigation"
      aria-label="Workspace"
      onKeyDown={(event) => {
        if (event.key === "Escape" && showLeftbar) {
          closeLeftbar();
          document.querySelector('[aria-controls="workspace-navigation"]')?.focus();
        }
      }}
      className={`${showLeftbar ? "" : "hidden"} leftbar`}
    >
      <ul className="space-y-1">
        {primaryLinks.filter(({to}) => to !== "/following" || isGeneralUser).map(({ to, label, Icon }) => {
          const isHome = to === "/home" && pathname === "/";
          return (
            <li key={to}>
              <NavLink
                to={to}
                end
                aria-current={isHome ? "page" : undefined}
                onClick={closeLeftbar}
                className={({ isActive }) => `workspace-link ${isActive || isHome ? "workspace-link-active" : ""}`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 border-t border-slate-200 px-2 pt-3">
        <Link to="/my-communities" onClick={closeLeftbar} className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#135ca6] hover:underline">
          My communities
        </Link>
        {joinedCommunities?.length > 0 ? (
          <ul>
            {joinedCommunities.slice(0, 5).map((community) => (
              <li key={community._id}>
                <NavLink
                  to={`/community/${community.name}`}
                  end
                  onClick={closeLeftbar}
                  className="flex min-h-[40px] items-center gap-2 rounded-md px-1 text-sm text-slate-700 hover:text-[#135ca6] aria-[current=page]:font-semibold aria-[current=page]:text-[#135ca6]"
                >
                  {community.banner && <img className="h-6 w-6 shrink-0 rounded object-cover" src={community.banner} alt="" loading="lazy" />}
                  <span className="break-words [overflow-wrap:anywhere]">{community.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        ) : joinedCommunities && (
          <p className="pb-2 text-sm leading-5 text-slate-600">Communities you join appear here.</p>
        )}
      </div>
    </nav>
  );
};

export default memo(Leftbar);
