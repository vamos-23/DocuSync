export default function FileQueueTable() {
  return (
    <section
      className="
                rounded-2xl
                overflow-hidden
                transition-all
                duration-200
                border
              border-black/8
              bg-[#FBFBF8]
                shadow-[0_12px_32px_rgba(32,35,38,0.06)]
              dark:border-white/10
              dark:bg-[#191D21]
                dark:shadow-[0_12px_32px_rgba(0,0,0,0.18)]
            "
    >
      <header
        className="
            flex
            items-center
            justify-between
            px-7
            py-2
            border-b
          border-white/[0.07]
        "
      >
        <h2
          className="font-semibold text-md uppercase tracking-wide text-white/70
        dark:text-white/70"
        >
          File Queue
        </h2>
        <span
          className="font-mono font-semibold text-base text-white/55
        dark:text-white/55"
        >
          Total: 11 pages
        </span>
      </header>
      <></>
    </section>
  );
}
