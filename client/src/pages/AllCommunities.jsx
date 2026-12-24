import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { getNotJoinedCommunitiesAction } from "../redux/actions/communityActions";
import CommonLoading from "../components/loader/CommonLoading";
import CommunityCard from "../components/community/CommunityCard";
import PageHeading from "../components/shared/PageHeading";
import EmptyState from "../components/shared/EmptyState";

const AllCommunities = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const communities = useSelector((state) => state.community?.notJoinedCommunities);

  useEffect(() => {
    dispatch(getNotJoinedCommunitiesAction()).finally(() => setLoading(false));
  }, [dispatch]);

  return (
    <section className="main-section" aria-busy={loading}>
      <PageHeading
        title="Explore communities"
        description="Find a community around a topic you care about."
        action={<Link className="workspace-secondary" to="/my-communities">My communities</Link>}
      />
      {loading ? (
        <div className="grid min-h-[14rem] place-items-center" role="status">
          <span className="sr-only">Loading communities</span>
          <CommonLoading />
        </div>
      ) : communities?.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {communities.map((community) => <CommunityCard key={community._id} community={community} />)}
        </div>
      ) : (
        <EmptyState icon={HiOutlineUserGroup} title="No communities to join" description="Check your communities to revisit discussions you?ve already joined." actionLabel="My communities" actionTo="/my-communities" />
      )}
    </section>
  );
};

export default AllCommunities;
