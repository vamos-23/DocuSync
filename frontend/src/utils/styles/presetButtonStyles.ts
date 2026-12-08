export type PresetButtonColor = "neutral" | "danger";

export const colorStyles: Record<PresetButtonColor, string> = {
  neutral: `
    border
    border-black/[0.08]
    bg-white
    text-[#596168]
    shadow-[0_3px_10px_rgba(32,35,38,0.05)]
    hover:bg-white/50
    hover:text-[#202428]

    dark:border-white/20
    dark:bg-white/[0.05]
    dark:text-white/75
    dark:hover:bg-white/[0.1]
    dark:hover:text-white
    `,
  danger: `
    border
    border-red-200
    bg-red-50
    text-red-700
    hover:bg-red-100
    hover:text-red-800

    dark:border-red-400/25
    dark:bg-red-400/[0.08]
    dark:text-red-300
    dark:hover:bg-red-400/[0.14]
    dark:hover:text-red-200
    `,
};
