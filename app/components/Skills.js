"use client";
import { skills, tools } from "../data";

// Level → accent colour mapping
const levelStyle = {
  Strong:       "from-purple-500 to-violet-500  border-purple-500/40  text-purple-200",
  Proficient:   "from-blue-500   to-cyan-500     border-blue-500/40    text-blue-200",
  Intermediate: "from-slate-500  to-slate-400    border-slate-500/40   text-slate-300",
};

const skillIcons = {
  Java:       "☕",
  Python:     "🐍",
  "C++":      "⚙️",
  HTML:       "🌐",
  CSS:        "🎨",
  JavaScript: "⚡",
};

const toolIcons = {
  Git:       "🔀",
  "VS Code": "🖥️",
  Vercel:    "▲",
  Netlify:   "🚀",
};

function SkillCard({ skill }) {
  const style = levelStyle[skill.level] ?? levelStyle.Intermediate;
  return (
    <div className="glass-card rounded-2xl p-5 flex flex-col gap-3 hover:scale-105 hover:border-purple-500/40 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group cursor-default">
      {/* Icon + Name */}
      <div className="flex items-center gap-3">
        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
          {skillIcons[skill.name] ?? "💡"}
        </span>
        <span className="text-white font-bold text-base">{skill.name}</span>
      </div>

      {/* Level badge */}
      <div className={`self-start px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${style} border`}>
        {skill.level}
      </div>

      {/* Thin progress bar */}
      <div className="w-full h-1 rounded-full bg-white/5 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${style.split(" ").slice(0,2).join(" ")} transition-all duration-700`}
          style={{
            width:
              skill.level === "Strong"       ? "90%" :
              skill.level === "Proficient"   ? "72%" :
              "52%",
          }}
        />
      </div>
    </div>
  );
}

function ToolBadge({ tool }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2.5 rounded-full glass-card font-semibold text-sm text-gray-300 hover:text-white hover:border-purple-500/30 hover:scale-105 hover:shadow-md hover:shadow-purple-500/10 transition-all duration-300 cursor-default">
      <span>{toolIcons[tool] ?? "🔧"}</span>
      <span>{tool}</span>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-semibold tracking-widest uppercase mb-3">
            What I Know
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Tools
            </span>
          </h2>
          <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />
        </div>

        {/* Languages with proficiency */}
        <div className="glass-card p-8 rounded-3xl mb-8">
          <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-sm font-mono">
              {"</>"}
            </span>
            Languages
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </div>

          {/* Legend */}
          <div className="mt-6 pt-5 border-t border-white/5 flex flex-wrap gap-4 justify-center">
            {Object.entries(levelStyle).map(([level, style]) => (
              <div key={level} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${style.split(" ").slice(0,2).join(" ")}`} />
                <span className="text-xs text-gray-500">{level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div className="glass-card p-8 rounded-3xl">
          <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-sm">
              🛠️
            </span>
            Tools &amp; Platforms
          </h3>
          <div className="flex flex-wrap gap-4">
            {tools.map((tool) => (
              <ToolBadge key={tool} tool={tool} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
