import { useState } from "react";
import { Link } from "react-router-dom";
import JoinModal from "../modals/JoinModal";

const CommunityCard = ({ community, joined = false }) => {
  const [showJoinModal, setShowJoinModal] = useState(false);
  const memberCount = community.members?.length ?? 0;

  return (
    <article className="workspace-panel flex flex-col overflow-hidden">
      {community.banner && (
        <img className="aspect-[3/1] w-full bg-slate-100 object-cover" src={community.banner} alt="" loading="lazy" />
      )}
      <div className="flex flex-1 flex-col p-4">
        <h2 className="break-words text-base font-semibold">{community.name}</h2>
        <p className="mt-1 text-xs text-slate-600">{memberCount} {memberCount === 1 ? "member" : "members"}</p>
        {community.description && <p className="mt-3 break-words text-sm leading-6 text-slate-700">{community.description}</p>}
        <div className="mt-auto pt-4">
          {joined ? (
            <Link to={`/community/${community.name}`} aria-label={`Open ${community.name}`} className="workspace-secondary w-full">Open community</Link>
          ) : (
            <>
              <button type="button" onClick={() => setShowJoinModal(true)} aria-label={`Join ${community.name}`} className="workspace-primary w-full">Join community</button>
              <JoinModal show={showJoinModal} onClose={() => setShowJoinModal(false)} community={community} />
            </>
          )}
        </div>
      </div>
    </article>
  );
};

export default CommunityCard;
