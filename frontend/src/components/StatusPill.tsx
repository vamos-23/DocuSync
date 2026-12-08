import { statusPillText } from "../utils/styles/fontStyles";

type StatusPillProps = {
  title: string;
};

export function StatusPill({
  title,
}: StatusPillProps) {
  return (
    <div
      className="
        inline-flex
        items-center
        gap-1.5
        rounded-full
        border
        border-emerald-200
        bg-emerald-50
        px-2.5
        py-1
        text-emerald-700
        transition-colors

        dark:border-emerald-400/20
        dark:bg-emerald-400/8
        dark:text-emerald-300
      "
    >
      <span
        aria-hidden="true"
        className="relative flex h-1.5 w-1.5"
      >
        <span
          className="
            absolute
            inline-flex
            h-full
            w-full
            animate-ping
            rounded-full
            bg-emerald-500
            opacity-60
          "
        />

        <span
          className="
            relative
            h-1.5
            w-1.5
            rounded-full
            bg-emerald-500
            shadow-[0_0_0_3px_rgba(16,185,129,0.12)]
          "
        />
      </span>

      <span
        className={`
          ${statusPillText}
          text-emerald-700
          dark:text-emerald-300
        `}
      >
        {title}
      </span>
    </div>
  );
}
