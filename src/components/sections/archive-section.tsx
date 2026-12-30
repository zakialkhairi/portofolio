import { InteractiveFolderCard } from "@/components/explorer/interactive-folder-card";
import { PortfolioExplorer } from "@/components/explorer/portfolio-explorer";
import { Section } from "@/components/shell/section";
import { archive } from "@/data/archive";
import type { ItemKind } from "@/lib/explorer";

const count = (kind: ItemKind) => archive.projects.filter((item) => item.kind === kind).length;

export function ArchiveSection() {
  return (
    <>
      <Section id="projects" title="Portfolio archive">
        <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
          <InteractiveFolderCard
            folder="projects"
            name="Projects"
            hint={`${count("flagship")} Flagship · ${count("lab")} Labs`}
            items={archive.projects}
          />
          <InteractiveFolderCard
            folder="certificates"
            name="Certificates"
            hint="Cisco CCNA & Red Hat Linux"
            items={archive.certificates}
          />
        </div>
      </Section>
      <PortfolioExplorer folders={archive} />
    </>
  );
}
