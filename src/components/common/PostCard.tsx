// ─── PostCard Component ────────────────────────────────────────────────────────
// Concept #5: CSS Modules / Styling
// Concept #2: Functional Components with Props

interface PostCardProps {
  title: string;
  body: string;
  userId: number;
}

const PostCard = ({ title, body, userId }: PostCardProps) => {
  return (
    <div className="bg-[#0f172a] border border-white/10 p-6 rounded-[20px] transition-all duration-300 hover:border-sky-500/50 hover:-translate-y-1 hover:shadow-2xl group">
      <div className="text-[0.65rem] font-black text-[#475569] uppercase tracking-widest mb-3 group-hover:text-sky-400 transition-colors">
        User #{userId}
      </div>
      <h3 className="text-lg font-bold text-white mb-3 line-clamp-1 group-hover:text-sky-400 transition-colors capitalize">
        {title}
      </h3>
      <p className="text-[#94a3b8] text-sm leading-relaxed line-clamp-3">
        {body}
      </p>
    </div>
  );
};

export default PostCard;
