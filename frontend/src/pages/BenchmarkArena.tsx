import ArenaHeader from "../components/ArenaHeader";
import FileIngestionModal from "../components/fileIngestionPanel/FileIngestionModal";
import FileQueueTable from "../components/fileIngestionPanel/FileQueueTable";
import PresetsButton from "../components/fileIngestionPanel/PresetButtons";
import ArenaSectionHeading from "../layouts/ArenaSectionHeading";
import { FileText, HardDrive, X } from "lucide-react";

export function BenchmarkArena() {
  return (
    <div
      className="
          px-4
          py-6
          sm:px-6
          sm:py-4 
          lg:px-8
          "
    >
      <ArenaHeader />
      <ArenaSectionHeading title="File Ingestion & Presets">
        <FileIngestionModal />
        <div className="flex mt-2 gap-5">
          <PresetsButton
            color="neutral"
            icon={<FileText className="h-4 w-4 shrink-0" aria-hidden="true" />}
            children="Small Batch (3 Light PDFs)"
            onClick={() => {}}
          />
          <PresetsButton
            color="neutral"
            icon={<HardDrive className="h-4 w-4 shrink-0" aria-hidden="true" />}
            children="Heavy Load (10 Multi-Page PDFs)"
            onClick={() => {}}
          />
          <PresetsButton
            color="danger"
            icon={<X className="h-4 w-4 shrink-0" aria-hidden="true" />}
            children="Simulated Outage (Inject Network Error)"
            onClick={() => {}}
          />
        </div>
        <FileQueueTable />
      </ArenaSectionHeading>
    </div>
  );
}
