export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 px-6">
      <div className="max-w-4xl mx-auto text-center text-sm text-zinc-500 dark:text-zinc-500">
        © {new Date().getFullYear()} seunghak.hong / suimsoft. All rights reserved.
      </div>
    </footer>
  );
}
