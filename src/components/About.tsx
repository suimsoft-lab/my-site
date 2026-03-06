const principles = [
  {
    title: "단순함이 최선이다",
    description:
      "복잡한 문제도 단순하게 풀 수 있는 방법을 먼저 찾습니다. 코드는 짧을수록, 읽기 쉬울수록 좋습니다.",
  },
  {
    title: "사용자 중심 설계",
    description:
      "기술은 목적이 아니라 수단입니다. 사용자가 편하게 쓸 수 있는 것이 좋은 소프트웨어의 첫 번째 조건입니다.",
  },
  {
    title: "지속적인 개선",
    description:
      "완벽한 첫 버전보다 빠르게 배포하고 피드백을 받아 개선하는 것이 더 좋은 결과로 이어집니다.",
  },
];

const skills = [
  "TypeScript", "React", "Next.js", "Node.js",
  "Python", "PostgreSQL", "Docker", "Git",
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
          SW 철학
        </h2>
        <p className="text-zinc-600 dark:text-zinc-400 mb-16 max-w-xl leading-relaxed">
          저는 코드를 통해 세상의 문제를 해결하는 것을 좋아합니다.
          다음은 제가 소프트웨어를 만들 때 가장 중요하게 생각하는 원칙들입니다.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mb-20">
          {principles.map((p) => (
            <div key={p.title} className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                {p.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-4">
            기술 스택
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-sm bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-full"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
