import { useState, useEffect, useRef } from "react";
import { HiOutlinePhoto, HiOutlineXMark } from "react-icons/hi2";
import { useDispatch, useSelector } from "react-redux";
import {
  createPostAction,
  clearCreatePostFail,
} from "../../redux/actions/postActions";
import InappropriatePostModal from "../modals/InappropriatePostModal";
import TopicConflictModal from "../modals/TopicConflictModal";
import EligibilityDetectionFailModal from "../modals/EligibilityDetectionFailModal";

const PostForm = ({ communityId, communityName }) => {
  const fileInput = useRef(null);
  const dispatch = useDispatch();
  const [showInappropriateContentModal, setShowInappropriateContentModal] =
    useState(false);
  const [showTopicConflictModal, setShowTopicConflictModal] = useState(false);
  const [
    showEligibilityDetectionFailModal,
    setShowEligibilityDetectionFailModal,
  ] = useState(false);

  const [formData, setFormData] = useState({
    content: "",
    file: null,
    error: "",
    loading: false,
  });

  const { isPostInappropriate, postCategory, confirmationToken } = useSelector(
    (state) => ({
      isPostInappropriate: state.posts?.isPostInappropriate,
      postCategory: state.posts?.postCategory,
      confirmationToken: state.posts?.confirmationToken,
    })
  );

  const handleContentChange = (event) => {
    setFormData({
      ...formData,
      content: event.target.value,
    });
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;
    if (selectedFile.size <= 50 * 1024 * 1024) {
      setFormData({
        ...formData,
        file: selectedFile,
        error: "",
      });
    } else {
      event.target.value = "";
      setFormData({
        ...formData,
        file: null,
        error: "Please select an image or video file under 50MB.",
      });
    }
  };

  useEffect(() => {
    if (isPostInappropriate) setShowInappropriateContentModal(true);
    if (postCategory) setShowTopicConflictModal(true);
    if (confirmationToken) setShowEligibilityDetectionFailModal(true);
  }, [isPostInappropriate, postCategory, confirmationToken]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { content, file, loading } = formData;
    if (loading) return;

    if (content.trim().length < 10) return;

    const newPost = new FormData();
    newPost.append("content", content);
    newPost.append("communityId", communityId);
    newPost.append("communityName", communityName);
    if (file) newPost.append("file", file);

    setFormData({
      ...formData,
      loading: true,
    });

    try {
      const created = await dispatch(createPostAction(newPost));
      if (!created) {
        setFormData({ ...formData, loading: false });
        return;
      }
      setFormData({
        content: "",
        file: null,
        error: "",
        loading: false,
      });
      event.target.reset();
    } catch (error) {
      setFormData({
        ...formData,
        loading: false,
      });
    }
  };

  const handleRemoveFile = () => {
    fileInput.current.value = "";
    setFormData({
      ...formData,
      file: null,
      error: "",
    });
  };

  return (
    <>
      <InappropriatePostModal
        closeInappropriateContentModal={() => {
          setShowInappropriateContentModal(false);
          dispatch(clearCreatePostFail());
        }}
        showInappropriateContentModal={showInappropriateContentModal}
        contentType={"post"}
      />

      <TopicConflictModal
        closeTopicConflictModal={() => {
          setShowTopicConflictModal(false);
          dispatch(clearCreatePostFail());
        }}
        showTopicConflictModal={showTopicConflictModal}
        communityName={postCategory?.community}
        recommendedCommunity={postCategory?.recommendedCommunity}
      />

      <EligibilityDetectionFailModal
        closeEligibilityDetectionFailModal={() => {
          setShowEligibilityDetectionFailModal(false);
          dispatch(clearCreatePostFail());
        }}
        showEligibilityDetectionFailModal={showEligibilityDetectionFailModal}
        confirmationToken={confirmationToken}
      />

      <form
        onSubmit={handleSubmit}
        className="workspace-panel p-4 sm:p-5"
        aria-busy={formData.loading}
      >
        <label htmlFor="content" className="block text-base font-semibold">
          Create a post
        </label>
        <textarea
          className="mt-3 block min-h-[104px] w-full resize-y rounded-lg border border-[#c5d0db] p-3 text-base placeholder:text-slate-500"
          placeholder="What would you like to share?"
          name="content"
          id="content"
          aria-describedby="post-length"
          value={formData.content}
          onChange={handleContentChange}
          minLength={10}
          maxLength={3000}
          disabled={formData.loading}
          required
        />
        <p
          id="post-length"
          className="mt-1.5 flex flex-wrap justify-between gap-1 text-xs tabular-nums text-slate-600"
        >
          <span>At least 10 characters</span>
          <span>{formData.content.length} / 3000</span>
        </p>
        {formData.file && (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-slate-50 pl-3 text-sm">
            <span className="min-w-0 break-all">{formData.file.name}</span>
            <button
              type="button"
              className="post-action shrink-0 hover:text-red-700"
              aria-label="Remove attachment"
              onClick={handleRemoveFile}
              disabled={formData.loading}
            >
              <HiOutlineXMark />
            </button>
          </div>
        )}
        {formData.error && (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {formData.error}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <input
            ref={fileInput}
            name="file"
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            hidden
          />
          <button
            type="button"
            className="workspace-secondary"
            onClick={() => fileInput.current.click()}
            disabled={formData.loading}
          >
            <HiOutlinePhoto className="h-5 w-5" aria-hidden="true" />
            Photo or video
          </button>
          <button
            className="workspace-primary disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-600"
            type="submit"
            disabled={formData.loading || formData.content.trim().length < 10}
          >
            {formData.loading ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </>
  );
};

export default PostForm;
