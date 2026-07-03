const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 text-center z-10">
      {/* Background glowing gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[350px] bg-[radial-gradient(circle_at_center,_rgba(99,102,241,0.08)_0%,_transparent_65%)] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-6 transition-all duration-300 hover:border-indigo-500/20">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="text-[10px] uppercase tracking-widest font-extrabold text-slate-400">Enterprise Ready</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Role-Based Access Control
          <span className="block mt-2 bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent animate-gradient-x">
            Security Gate & Posting Feed
          </span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed mb-8 font-light">
          A secure workspace application showing multi-role authentication (User, Manager, Admin) using Node.js, React, Express, MongoDB, and JWT.
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;