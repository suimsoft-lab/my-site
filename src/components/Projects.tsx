const projects = [
  {
    name: "프로젝트 이름 1",
    description:
      "앱에 대한 간단한 설명을 여기에 씁니다. 어떤 문제를 해결하는지, 어떤 사용자를 위한 것인지 소개하세요.",
    tags: ["React", "TypeScript", "Node.js"],
    link: "https://github.com",
    demo: "https://example.com",
  },
  {
    name: "프로젝트 이름 2",
    description:
      "두 번째 프로젝트 설명입니다. 핵심 기능과 기술적인 도전, 배운 점을 간단히 적어보세요.",
    tags: ["Next.js", "PostgreSQL", "Docker"],
    link: "https://github.com",
    demo: null,
  },
  {
    name: "프로젝트 이름 3",
    description:
      "세 번째 프로젝트 설명입니다. 오픈소스 기여, 개인 도구, 사이드 프로젝트 등 무엇이든 좋습니다.",
    tags: ["Python", "FastAPI", "Redis"],
    link: "https://github.com",
    demo: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          프로젝트
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-16 max-w-xl leading-relaxed">
          직접 만든 앱과 도구들입니다. 각 프로젝트마다 새로운 것을 배우려고 노력했습니다.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col"
            >
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                {project.name}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed flex-1 mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
                >
                  GitHub →
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    Demo →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
