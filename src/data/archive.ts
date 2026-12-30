import { CERTIFICATE_IMAGES, PROJECT_IMAGES } from "@/data/media";
import {
  type Category,
  certifications,
  labs,
  projects,
  STATUS_LABELS,
} from "@/data/projects";
import type { ExplorerItem, FolderId } from "@/lib/explorer";
import { pad } from "@/lib/pad";

const CATEGORY_ICONS: Record<Category, ExplorerItem["icon"]> = {
  "Full-Stack": "globe",
  "Systems & IoT": "chip",
  "Security & AI": "code",
};

const noLinks = { href: null, liveUrl: null, repoUrl: null, credentialUrl: null };

/** The rows of the file explorer, derived from the same data as /projects. */
export const archive: Record<FolderId, ExplorerItem[]> = {
  projects: [
    ...projects.map(
      ({ slug, title, status, year, category, stack, summary, liveUrl, repoUrl }): ExplorerItem => ({
        ...noLinks,
        id: slug,
        kind: "flagship",
        icon: CATEGORY_ICONS[category],
        name: title,
        status: status && STATUS_LABELS[status],
        date: String(year),
        type: `Flagship · ${category}`,
        detail: stack.join(", "),
        summary,
        image: PROJECT_IMAGES[slug],
        href: `/projects/${slug}`,
        liveUrl,
        repoUrl,
      }),
    ),
    ...labs.map(
      ({ title, period, category, stack, summary, repoUrl }, index): ExplorerItem => ({
        ...noLinks,
        id: `lab-${pad(index + 1)}`,
        kind: "lab",
        icon: CATEGORY_ICONS[category],
        name: title,
        // Coursework with an end date, so it is done.
        status: STATUS_LABELS.COMPLETED,
        date: period,
        type: `Lab · ${category}`,
        detail: stack.join(", "),
        summary,
        href: "/projects#labs",
        repoUrl,
      }),
    ),
  ],
  certificates: certifications.map(
    ({ id, name, issuer, date, credentialUrl }): ExplorerItem => ({
      ...noLinks,
      id,
      kind: "certificate",
      icon: "badge",
      name,
      status: "Verified",
      date,
      type: "Certificate",
      detail: issuer,
      summary: null,
      image: CERTIFICATE_IMAGES[id],
      credentialUrl,
    }),
  ),
};
