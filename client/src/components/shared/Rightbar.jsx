import { useState, useEffect, useMemo, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getNotJoinedCommunitiesAction } from "../../redux/actions/communityActions";
import {
  getPublicUsersAction,
  followUserAndFetchData,
} from "../../redux/actions/userActions";
import { Link, useLocation, useNavigate } from "react-router-dom";
import JoinModal from "../modals/JoinModal";
import placeholder from "../../assets/placeholder.png";

const Rightbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [joinModalVisibility, setJoinModalVisibility] = useState({});
  const [notJoinedCommunitiesFetched, setNotJoinedCommunitiesFetched] =
    useState(false);
  const [publicUsersFetched, setPublicUsersFetched] = useState(false);

  const currentUser = useSelector((state) => state.auth?.userData);

  const recommendedUsers = useSelector((state) => state.user?.publicUsers);

  useEffect(() => {
    const fetchData = async () => {
      await dispatch(getNotJoinedCommunitiesAction());
      setNotJoinedCommunitiesFetched(true);
      await dispatch(getPublicUsersAction());
    };

    fetchData().then(() => {
      setPublicUsersFetched(true);
    });
  }, [dispatch]);

  const notJoinedCommunities = useSelector(
    (state) => state.community?.notJoinedCommunities
  );

  const visibleCommunities = useMemo(() => notJoinedCommunities?.slice(0, 4) || [], [notJoinedCommunities]);

  const [followLoading, setFollowLoadingState] = useState({});

  const followUserHandler = useCallback(
    async (toFollowId) => {
      setFollowLoadingState((prevState) => ({
        ...prevState,
        [toFollowId]: true,
      }));

      await dispatch(followUserAndFetchData(toFollowId, currentUser));

      setFollowLoadingState((prevState) => ({
        ...prevState,
        [toFollowId]: false,
      }));

      navigate(`/user/${toFollowId}`);
    },
    [dispatch, currentUser, navigate]
  );

  const toggleJoinModal = useCallback((communityId, visible) => {
    setJoinModalVisibility((prev) => ({
      ...prev,
      [communityId]: visible,
    }));
  }, []);

  const currentLocation = useLocation().pathname;

  return (
    <aside aria-label="Discover" className="hidden min-w-0 space-y-4 md:block">
      {currentLocation !== "/communities" && (
        <section className="workspace-panel px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <h2 className="text-sm font-semibold">Suggested communities</h2>
            <Link className="inline-flex min-h-[36px] items-center text-xs font-semibold text-[#135ca6] hover:underline" to="/communities">
              View all
            </Link>
          </div>
          {!notJoinedCommunitiesFetched && <p className="py-3 text-sm text-slate-600" role="status">Loading communities?</p>}
          {notJoinedCommunitiesFetched && visibleCommunities.length === 0 && (
            <p className="py-3 text-sm text-slate-600">No communities to join right now.</p>
          )}
          <ul className="divide-y divide-slate-100">
            {visibleCommunities.map((community) => (
              <li key={community._id} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <img src={community.banner || placeholder} className="h-8 w-8 shrink-0 rounded-lg object-cover" alt="" loading="lazy" />
                  <div className="min-w-0">
                    <p className="break-words text-sm font-medium [overflow-wrap:anywhere]">{community.name}</p>
                    <p className="text-xs text-slate-600">{community.members.length} {community.members.length === 1 ? "member" : "members"}</p>
                  </div>
                </div>
                <button type="button" className="workspace-secondary px-2.5 text-xs" aria-label={`Join ${community.name}`} onClick={() => toggleJoinModal(community._id, true)}>
                  Join
                </button>
                <JoinModal
                  show={joinModalVisibility[community._id] || false}
                  onClose={() => toggleJoinModal(community._id, false)}
                  community={community}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="workspace-panel px-4 py-3">
        <h2 className="pb-1 text-sm font-semibold">People to follow</h2>
        {!publicUsersFetched && <p className="py-3 text-sm text-slate-600" role="status">Loading people?</p>}
        {publicUsersFetched && !recommendedUsers?.length && (
          <p className="py-3 text-sm text-slate-600">No suggestions right now.</p>
        )}
        <ul className="divide-y divide-slate-100">
          {recommendedUsers?.map((user) => (
            <li key={user._id} className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <img className="h-8 w-8 shrink-0 rounded-full object-cover" src={user.avatar || placeholder} alt="" loading="lazy" />
                <div className="min-w-0">
                  <Link to={`/user/${user._id}`} className="break-words text-sm font-medium hover:text-[#135ca6] hover:underline [overflow-wrap:anywhere]">{user.name}</Link>
                  <p className="text-xs text-slate-600">{user.followerCount} {user.followerCount === 1 ? "follower" : "followers"}</p>
                </div>
              </div>
              <button
                type="button"
                disabled={followLoading[user._id]}
                onClick={() => followUserHandler(user._id)}
                aria-label={`Follow ${user.name}`}
                className="workspace-secondary px-2.5 text-xs"
              >
                {followLoading[user._id] ? "Following?" : "Follow"}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

export default Rightbar;
