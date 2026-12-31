import { CERTIFICATE_IMAGES, LAB_IMAGES, PROJECT_IMAGES } from "@/data/media";
import {
  type Category,
  certifications,
  labs,
  projects,
  STATUS_LABELS,
} from "@/data/projects";
import type { ExplorerItem, FolderId } from "@/lib/explorer";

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
      ({ slug, title, status, year, category, origin, preparation, summary, liveUrl, repoUrl }): ExplorerItem => ({
        ...noLinks,
        id: slug,
        kind: "flagship",
        icon: CATEGORY_ICONS[category],
        name: title,
        status: status && STATUS_LABELS[status],
        date: String(year),
        type: origin,
        detail: preparation,
        summary,
        image: PROJECT_IMAGES[slug],
        href: `/projects/${slug}`,
        liveUrl,
        repoUrl,
      }),
    ),
    ...labs.map(
      ({ id, title, period, category, icon, origin, preparation, summary, repoUrl }): ExplorerItem => ({
        ...noLinks,
        id,
        kind: "lab",
        icon: icon ?? CATEGORY_ICONS[category],
        name: title,
        // Coursework with an end date, so it is done.
        status: STATUS_LABELS.COMPLETED,
        date: period,
        type: origin,
        detail: preparation,
        summary,
        image: LAB_IMAGES[id],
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
