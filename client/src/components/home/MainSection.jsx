import { memo, useMemo, useEffect, useState, useCallback } from "react";
import {
  getPostsAction,
  clearPostsAction,
} from "../../redux/actions/postActions";
import { useSelector, useDispatch } from "react-redux";
import Post from "../post/Post";
import CommonLoading from "../loader/CommonLoading";
import { Link } from "react-router-dom";

const MemoizedPost = memo(Post);

const LoadMoreButton = ({ onClick, isLoading }) => (
  <button
    className="my-3 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white p-2 text-sm font-semibold text-[#135ca6] hover:bg-slate-50 disabled:cursor-wait"
    onClick={onClick}
    disabled={isLoading}
  >
    {isLoading ? "Loading..." : "Load More Posts"}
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
    <section aria-labelledby="home-feed-title" aria-busy={isLoading || isLoadMoreLoading}>
      <header className="mb-4 border-b border-slate-200 px-1 pb-3">
        <h1 id="home-feed-title" className="text-2xl font-semibold tracking-tight">Home feed</h1>
      </header>
      {isLoading ? (
        <div className="grid min-h-[16rem] place-items-center" role="status">
          <span className="sr-only">Loading posts</span>
          <CommonLoading />
        </div>
      ) : (
        <>
          <div>{memoizedPosts}</div>
          {posts.length > 0 && posts.length < totalPosts && (
            <LoadMoreButton onClick={handleLoadMore} isLoading={isLoadMoreLoading} />
          )}
          {posts.length === 0 && (
            <div className="rounded-lg border border-slate-200 bg-white px-5 py-10 text-center">
              <h2 className="text-lg font-semibold">No posts yet</h2>
              <p className="mt-2 text-sm text-slate-600">Join a community to find conversations and share your own posts.</p>
              <Link to="/communities" className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-[#135ca6] px-4 text-sm font-semibold text-white hover:bg-[#104d8b]">
                Browse communities
              </Link>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default MainSection;
