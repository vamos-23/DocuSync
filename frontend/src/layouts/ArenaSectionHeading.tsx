type ArenaSectionHeadingProps = {
  title: string;
  children: React.ReactNode;
};

export default function ArenaSectionHeading({
  title,
  children,
}: ArenaSectionHeadingProps) {
  return (
    <section className="mx-auto flex flex-col max-w-4xl gap-4">
      <h2 className=" items-center flex gap-2 text-[15px] font-medium uppercase tracking-widest text-slate-500 dark:text-white/40">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
        {title}
      </h2>
      {children}
    </section>
  );
}
