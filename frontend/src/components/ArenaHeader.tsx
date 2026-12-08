export default function ArenaHeader() {
  return (
    <section className="mx-auto flex flex-col gap-y-3 mb-7 max-w-4xl">
      <span
        className="text-[13px] font-bold uppercase tracking-widest text-slate-500
      dark:text-white/40"
      >
        Architecture Benchmark / Live Workspace
      </span>
      <h1 className="text-6xl tracking-tight font-bold mb-2">
        Stop guessing.{" "}
        <span className="text-emerald-600 dark:text-emerald-400 ">Start measuring.</span>
      </h1>
      <span
        className="
            max-w-2xl
            text-base
            font-medium
            leading-7
            text-slate-600
            sm:text-lg
            dark:text-white/55
        "
      >
        Side-by-side benchmark: blocking sync I/O vs non-blocking async workers.
      </span>
    </section>
  );
}
