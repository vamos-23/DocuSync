import { Upload } from "lucide-react";
import { useState } from "react";

export default function FileIngestionModal() {
  const [isDragging, setDragging] = useState<boolean>(false);

  return (
    <section aria-label="File Ingestion & Presets" className="w-full">
      <div
        role="button"
        aria-label="File Dropzone"
        tabIndex={0}
        className={`
            group
            flex
            flex-col
            items-center
            justify-center
            w-full
            cursor-pointer
            min-h-50
            rounded-2xl
            border-2
            px-6
            py-6
            transition-all
            duraton-150
            shadow-[0_0_28px_rgba(32,35,38,0.1)]
            ${
              isDragging
                ? `
                border-dashed
                border-[#697178]
                bg-white

                dark:border-white/40
                dark:bg-white/8
                  dark:shadow-[0_0_28px_rgba(255,255,255,0.08)] 
                  `
                : `
                border-dashed
                  border-black/12
                  bg-[#FBFBF8]
                  hover:border-indigo-400/70
                  hover:bg-indigo-200/15
                   
                  dark:border-white/13
                  dark:bg-[#1D2125]
                  dark:hover:border-white/24
                  dark:hover:bg-[#21262A]
                  `
            }
            `}
      >
        <div className="mb-2 flex rounded-xl h-14 w-14 items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5">
          <Upload
            className={`h-12 w-12`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>
        <p
          className={`
            text-lg font-semibold 
            dark:text-white/85
            text-[#30363B]"
            `}
        >
          Drag & drop PDF files, or use presets below
        </p>
        <p className="text-lg font-mono tracking-tighter dark:text-white/40 text-[#7B8288]">
          PDF only · Maximum 25 MB per file · Multiple files supported
        </p>
      </div>
    </section>
  );
}
