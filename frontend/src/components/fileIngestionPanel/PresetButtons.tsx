import type { ReactNode } from "react";
import {
  colorStyles,
  type PresetButtonColor,
} from "../../utils/styles/presetButtonStyles";

type PresetButtonProps = {
  color: PresetButtonColor;
  icon: ReactNode;
  children: ReactNode;
  onClick: () => void;
};

export default function PresetsButton({
  color,
  icon,
  children,
  onClick,
}: PresetButtonProps) {
  return (
    <button
      role="tab"
      type="button"
      onClick={onClick}
      className={`
            inline-flex
            gap-2
            px-3
            py-2
            cursor-pointer
            font-medium
            text-[14px]
            tracking-wide
            items-center
            justify-center
            rounded-full
            transition-discrete
            duration-200
            active:scale-[0.988]
            ${colorStyles[color]}
        `}
    >
      {icon}
      {children}
    </button>
  );
}
