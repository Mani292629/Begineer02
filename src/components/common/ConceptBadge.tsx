// ─── Concept Badge Component ───────────────────────────────────────────────────
// Concept #2: Functional Components with Props
// Shows which React/TS concept is being demonstrated in each section

export type ConceptType =| "state"| "props"| "events"| "form"| "render"| "list"| "router"
  | "env"
  | "ts"
  | "setup";

interface ConceptBadgeProps {
  concept: ConceptType;
  label: string;
}

const ConceptBadge = ({
  concept,
  label,
}: ConceptBadgeProps) => {
  const colors = {
    state: "text-purple-400 bg-purple-400/10 border-purple-400/20",
    props: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    events: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    form: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    render: "text-pink-400 bg-pink-400/10 border-pink-400/20",
    list: "text-rose-400 bg-rose-400/10 border-rose-400/20",
    router: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
    env: "text-sky-400 bg-sky-400/10 border-sky-400/20",
    ts: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    setup: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  };

  return (
    <span className={`px-2.5 py-1 rounded-full text-[0.65rem] font-black uppercase tracking-widest border transition-all duration-300 hover:scale-105 ${colors[concept]}`}>
      {label}
    </span>
  );
};

export default ConceptBadge;
