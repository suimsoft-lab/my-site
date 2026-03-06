export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-16">
      <div className="max-w-4xl w-full">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-4 tracking-widest uppercase">
          Software Developer
        </p>
        <h1 className="text-5xl sm:text-7xl font-bold text-zinc-900 dark:text-zinc-50 leading-tight mb-6">
          안녕하세요,<br />
          저는 <span className="text-indigo-600 dark:text-indigo-400">홍성학</span>입니다.
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed mb-10">
          사용자 경험을 중심에 두고, 단순하지만 강력한 소프트웨어를 만듭니다.
          코드는 문제를 해결하는 도구이자, 생각을 표현하는 언어입니다.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 text-white text-sm font-medium rounded-full hover:bg-indigo-700 transition-colors"
          >
            프로젝트 보기
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 text-sm font-medium rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            연락하기
          </a>
        </div>
      </div>
    </section>
  );
}
