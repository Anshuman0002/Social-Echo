import Avatar from "../shared/Avatar";
import { useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, Link } from "react-router-dom";
import { PhotoProvider, PhotoView } from "react-photo-view";
import { HiOutlineChatBubbleOvalLeft, HiOutlineTrash } from "react-icons/hi2";
import DeleteModal from "../modals/DeleteModal";
import Like from "./Like";
import ContactLinks from "../shared/ContactLinks";
import "react-photo-view/dist/react-photo-view.css";

const Post = ({ post, showDelete = true }) => {
  const location = useLocation();
  const viewerId = useSelector((state) => state.auth?.userData?._id);
  const [showModal, setShowModal] = useState(false);
  const {
    _id,
    content,
    fileUrl,
    fileType,
    user,
    community,
    createdAt,
    comments,
  } = post;
  const isAuthor = viewerId === user._id;
  const postLink = { to: `/post/${_id}`, state: { from: location.pathname } };
  const isImage =
    fileType === "image" ||
    (!fileType && /\.(png|jpe?g|gif|webp|svg)$/i.test(fileUrl));

  return (
    <article className="workspace-panel feed-post p-4 pb-1 sm:px-5 sm:pt-5">
      <header className="flex items-center gap-3">
        <Avatar user={user} className="h-10 w-10 text-sm" />
        <div className="min-w-0 flex-1">
          <Link
            to={isAuthor ? "/profile" : `/user/${user._id}`}
            className="block w-fit max-w-full break-words font-semibold leading-5 hover:underline"
          >
            {user.name}
          </Link>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2 text-sm text-slate-600">
            <Link
              to={`/community/${community.name}`}
              className="min-w-0 break-words font-medium text-[#135ca6] hover:underline"
            >
              {community.name}
            </Link>
            <span className="text-xs text-slate-500">{createdAt}</span>
          </div>
        </div>
      </header>
      {content && (
        <Link
          {...postLink}
          className="mt-4 block whitespace-pre-wrap break-words leading-6"
        >
          {content}
        </Link>
      )}
      {fileUrl &&
        (isImage ? (
          <PhotoProvider
            overlayRender={() => (
              <div className="absolute inset-x-0 bottom-0 bg-black/60 px-4 py-3 text-sm text-white">
                {user.name} &middot; {community.name} &middot; {createdAt}
              </div>
            )}
          >
            <PhotoView src={fileUrl}>
              <button
                className="mt-3 block w-full cursor-zoom-in"
                aria-label="Enlarge photo"
              >
                <img
                  className="mx-auto max-h-[65vh] rounded-lg object-contain"
                  src={fileUrl}
                  alt={content || "Post photo"}
                  loading="lazy"
                />
              </button>
            </PhotoView>
          </PhotoProvider>
        ) : (
          <video
            className="mt-3 max-h-[65vh] w-full rounded-lg"
            src={fileUrl}
            controls
            preload="metadata"
          />
        ))}
      <footer className="mt-4 flex items-center gap-3 border-t border-slate-200 pt-1">
        <Like post={post} />
        <Link
          {...postLink}
          className="post-action"
          aria-label={`View comments (${comments.length})`}
        >
          <HiOutlineChatBubbleOvalLeft aria-hidden="true" />
          {comments.length}
        </Link>
        {showDelete && isAuthor && (
          <button
            className="post-action ml-auto hover:bg-red-50 hover:text-red-700"
            aria-label="Delete post"
            title="Delete post"
            onClick={() => setShowModal(true)}
          >
            <HiOutlineTrash aria-hidden="true" />
          </button>
        )}
      </footer>
      <ContactLinks contact={community} />
      {showModal && (
        <DeleteModal
          showModal={showModal}
          postId={_id}
          onClose={() => setShowModal(false)}
          prevPath={location.pathname}
        />
      )}
    </article>
  );
};

export default Post;
