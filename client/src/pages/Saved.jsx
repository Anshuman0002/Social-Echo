import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { HiOutlineBookmark } from "react-icons/hi2";
import { getSavedPostsAction } from "../redux/actions/postActions";
import Post from "../components/post/Post";
import { useNavigate } from "react-router-dom";
import CommonLoading from "../components/loader/CommonLoading";
import PageHeading from "../components/shared/PageHeading";
import EmptyState from "../components/shared/EmptyState";

const Saved = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const savedPosts = useSelector((state) => state.posts?.savedPosts);

  useEffect(() => {
    dispatch(getSavedPostsAction()).finally(() => setLoading(false));
  }, [dispatch]);

  return (
    <section className="main-section" aria-busy={loading}>
      <PageHeading
        title="Saved posts"
        action={
          <button className="workspace-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
        }
      />
      {loading ? (
        <div className="grid min-h-[14rem] place-items-center" role="status">
          <span className="sr-only">Loading saved posts</span>
          <CommonLoading />
        </div>
      ) : savedPosts?.length ? (
        <div className="space-y-4">
          {[...savedPosts].reverse().map((post) => (
            <Post showDelete={false} key={post._id} post={post} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={HiOutlineBookmark}
          title="No saved posts"
          description="Open a post and save it to find it here later."
          actionLabel="Go to home feed"
          actionTo="/home"
        />
      )}
    </section>
  );
};

export default Saved;
