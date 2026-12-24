import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { getFollowingUsersAction } from "../redux/actions/userActions";
import PublicProfileCard from "../components/profile/PublicProfileCard";
import CommonLoading from "../components/loader/CommonLoading";
import PageHeading from "../components/shared/PageHeading";
import EmptyState from "../components/shared/EmptyState";

const Following = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const followingUsers = useSelector((state) => state.user?.followingUsers);

  useEffect(() => {
    dispatch(getFollowingUsersAction()).finally(() => setLoading(false));
  }, [dispatch]);

  return (
    <section className="main-section" aria-busy={loading}>
      <PageHeading title="Following" description="People you follow on SocialEcho." />
      {loading ? (
        <div className="grid min-h-[14rem] place-items-center" role="status">
          <span className="sr-only">Loading people you follow</span>
          <CommonLoading />
        </div>
      ) : followingUsers?.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {followingUsers.map((user) => <PublicProfileCard key={user._id} user={user} />)}
        </div>
      ) : (
        <EmptyState icon={HiOutlineUserGroup} title="You aren?t following anyone yet" description="Open a person?s profile from a post or search and select Follow." actionLabel="Go to home feed" actionTo="/home" />
      )}
    </section>
  );
};

export default Following;
