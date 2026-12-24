import { memo, useMemo, useEffect, useState, useCallback } from "react";
import {
  getPostsAction,
  clearPostsAction,
} from "../../redux/actions/postActions";
import { useSelector, useDispatch } from "react-redux";
import Post from "../post/Post";
import CommonLoading from "../loader/CommonLoading";
import PageHeading from "../shared/PageHeading";
import EmptyState from "../shared/EmptyState";

const MemoizedPost = memo(Post);

const LoadMoreButton = ({ onClick, isLoading }) => (
  <button
    className="workspace-secondary my-4 w-full"
    onClick={onClick}
    disabled={isLoading}
  >
    {isLoading ? "Loading..." : "Load more posts"}
  </button>
);

const MainSection = ({ userData }) => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const posts = useSelector((state) => state.posts?.posts);
  const totalPosts = useSelector((state) => state.posts?.totalPosts);
  const [isLoadMoreLoading, setIsLoadMoreLoading] = useState(false);

  const LIMIT = 10;

  useEffect(() => {
    if (userData) {
      dispatch(getPostsAction(LIMIT, 0)).finally(() => {
        setIsLoading(false);
      });
    }

    return () => {
      dispatch(clearPostsAction());
    };
  }, [userData, dispatch, LIMIT]);

  const handleLoadMore = useCallback(() => {
    setIsLoadMoreLoading(true);
    dispatch(getPostsAction(LIMIT, posts.length)).finally(() => {
      setIsLoadMoreLoading(false);
    });
  }, [dispatch, LIMIT, posts.length]);

  const memoizedPosts = useMemo(() => {
    return posts.map((post) => <MemoizedPost key={post._id} post={post} />);
  }, [posts]);

  return (
    <section aria-label="Home feed" aria-busy={isLoading || isLoadMoreLoading}>
      <PageHeading title="Home feed" />
      {isLoading ? (
        <div className="grid min-h-[16rem] place-items-center" role="status">
          <span className="sr-only">Loading posts</span>
          <CommonLoading />
        </div>
      ) : (
        <>
          <div className="space-y-4">{memoizedPosts}</div>
          {posts.length > 0 && posts.length < totalPosts && (
            <LoadMoreButton
              onClick={handleLoadMore}
              isLoading={isLoadMoreLoading}
            />
          )}
          {posts.length === 0 && (
            <EmptyState
              title="No posts yet"
              description="Join a community to find conversations and share your own posts."
              actionLabel="Browse communities"
              actionTo="/communities"
            />
          )}
        </>
      )}
    </section>
  );
};

export default MainSection;
