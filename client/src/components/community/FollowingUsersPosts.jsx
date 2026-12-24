import { memo, useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getFollowingUsersPostsAction } from "../../redux/actions/postActions";
import CommonLoading from "../loader/CommonLoading";
import Post from "../post/Post";
import EmptyState from "../shared/EmptyState";

const MemoizedPost = memo(Post);

const FollowingUsersPosts = ({ communityData }) => {
  const dispatch = useDispatch();

  const followingUsersPosts = useSelector(
    (state) => state.posts?.followingUsersPosts
  );

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchInitialPosts = async () => {
      setIsLoading(true);
      if (communityData?._id) {
        await dispatch(getFollowingUsersPostsAction(communityData._id));
      }
      setIsLoading(false);
    };
    fetchInitialPosts();
  }, [dispatch, communityData]);

  const memoizedFollowingUsersPost = useMemo(() => {
    return followingUsersPosts.map((post) => (
      <MemoizedPost key={post._id} post={post} />
    ));
  }, [followingUsersPosts]);

  return (
    <div className="min-w-0">
      {isLoading || !communityData ? (
        <div className="flex items-center justify-center">
          <CommonLoading />
        </div>
      ) : (
        <>
          {followingUsersPosts.length > 0 ? (
            <div className="space-y-4">{memoizedFollowingUsersPost}</div>
          ) : (
            <EmptyState
              title="No posts yet"
              description="Posts from people you follow in this community will appear here."
            />
          )}
        </>
      )}
    </div>
  );
};

export default FollowingUsersPosts;
