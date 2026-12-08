import { useState } from "react";
import { Clock, Zap, Info, X } from "lucide-react";
import { secondaryDescriptionText } from "../utils/styles/fontStyles";

export default function OnboardingBanner() {
  const [dismissed, setDismissed] = useState<boolean>(false);

  if (dismissed) return null;

  return (
    <section
      role="banner"
      aria-label="Dismissable Onboarding Banner"
      className="
            flex
            items-start
            py-4
            px-4
            mb-7
            gap-5
            border
            border-white/9
            bg-[#F4F4F1]
            rounded-2xl
            dark:bg-[#1B2024]
            shadow-[0_12px_32px_rgba(0,0,0,0.16)]
        "
    >
      <Info className="mt-1 h-5 w-5 shrink-0 text-indigo-600" />
      <p className={`flex-1 ${secondaryDescriptionText}`}>
        <span className="font-bold text-black dark:text-white">
          How this works:
        </span>{" "}
        Synchronous disk I/O{" "}
        <Clock className="mx-1 inline h-4 w-4 shrink-0 text-slate-600 dark:text-white" />{" "}
        starves the Node.js Event Loop, blocking all incoming requests.
        Asynchronous worker queues{" "}
        <Zap className="mx-1 inline h-4 w-4 shrink-0 text-emerald-400" />{" "}
        maintain instant time-to-first-byte by offloading heavy PDF processing
        to background workers. Run both tests below to see the difference in
        real time.
      </p>
      <button
        type="button"
        aria-label="Dismiss explanation"
        onClick={() => setDismissed(true)}
        className="
            rounded-lg
            p-1.5
            text-slate-400
            cursor-pointer
            transition-colors
            duration-150
            hover:bg-black/5
            hover:text-slate-700
            dark:text-white/35
            dark:hover:bg-white/6
            dark:hover:text-white
        "
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </section>
  );
}
