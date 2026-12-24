import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { getJoinedCommunitiesAction } from "../redux/actions/communityActions";
import JoinedCommunityCard from "../components/community/JoinedCommunityCard";
import CommonLoading from "../components/loader/CommonLoading";
import PageHeading from "../components/shared/PageHeading";
import EmptyState from "../components/shared/EmptyState";

const MyCommunities = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const communities = useSelector((state) => state.community?.joinedCommunities);

  useEffect(() => {
    dispatch(getJoinedCommunitiesAction()).finally(() => setLoading(false));
  }, [dispatch]);

  return (
    <section className="main-section" aria-busy={loading}>
      <PageHeading title="My communities" action={<Link className="workspace-secondary" to="/communities">Explore communities</Link>} />
      {loading ? (
        <div className="grid min-h-[14rem] place-items-center" role="status">
          <span className="sr-only">Loading your communities</span>
          <CommonLoading />
        </div>
      ) : communities?.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {communities.map((community) => <JoinedCommunityCard key={community._id} community={community} />)}
        </div>
      ) : (
        <EmptyState icon={HiOutlineUserGroup} title="You haven?t joined a community" description="Find a topic you?re interested in and start following the discussion." actionLabel="Browse communities" actionTo="/communities" />
      )}
    </section>
  );
};

export default MyCommunities;
