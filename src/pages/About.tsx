import ConceptBadge from "../components/common/ConceptBadge";

const About = () => {
  // Concept #9: Environment Variables Setup
  const appName = import.meta.env.VITE_APP_NAME;
  const appVersion = import.meta.env.VITE_APP_VERSION;
  const appAuthor = import.meta.env.VITE_APP_AUTHOR;
  const appDesc = import.meta.env.VITE_APP_DESCRIPTION;

  return (
    <div className="max-w-[1000px] mx-auto px-8 pb-20">
      <header className="pt-24 pb-16 text-center">
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-3">
            <ConceptBadge concept="env" label="Environment Variables" />
            <ConceptBadge concept="setup" label="Project Setup" />
          </div>
        </div>
        <h1 className="bg-gradient-to-r from-white to-[#94a3b8] bg-clip-text text-transparent mb-4 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">Project Overview</h1>
        <p className="text-[#94a3b8] max-w-[600px] mx-auto text-lg">
          System configuration and architectural decisions that drive the application.
        </p>
      </header>

      <section className="mb-16">
        <div className="bg-[#0f172a] border border-white/10 rounded-[24px] p-10 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">System Configuration</h2>
          <p className="text-[#94a3b8] mb-8 leading-relaxed">
            This project uses Vite's built-in support for environment variables.
            Values are loaded from a <code>.env</code> file.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "App Name", value: appName },
              { label: "Version", value: appVersion },
              { label: "Author", value: appAuthor }
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/5 p-5 rounded-xl">
                <div className="text-[0.65rem] font-black text-[#475569] uppercase tracking-widest mb-1">{item.label}</div>
                <div className="text-white font-bold">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Architecture Description</h2>
        <div className="space-y-6 text-[#94a3b8] leading-relaxed text-lg">
          <p>
            {appDesc || "This application is built with a modern React + TypeScript foundation, emphasizing clean component separation and type safety."}
          </p>
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <p>
            The project follows a modular structure where UI components, common layouts, and pages are organized into dedicated directories. This ensures scalability and maintainability as the application grows.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;