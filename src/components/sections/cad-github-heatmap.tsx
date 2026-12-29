import { CadHeatmapGrid } from "@/components/sections/cad-heatmap-grid";
import { siteConfig } from "@/data/site-config";
import { getContributions } from "@/lib/github";

function GitHubLink({ children }: { children: string }) {
  return (
    <a href={siteConfig.social.github} className="text-link">
      {children}
    </a>
  );
}

export async function CadGithubHeatmap() {
  const contributions = await getContributions(siteConfig.githubLogin);

  if (contributions.source === "error") {
    return (
      <div className="gutter border-t border-edge py-6">
        <p className="prose-muted">Live GitHub activity is currently unavailable.</p>
        <GitHubLink>View recent commits on GitHub</GitHubLink>
      </div>
    );
  }

  const { source, days } = contributions;
  const total = days.reduce((sum, day) => sum + (day.count ?? 0), 0);

  if (source === "live" && total === 0) {
    return (
      <div className="gutter border-t border-edge py-6">
        <p className="prose-muted">
          No public GitHub contributions recorded in the last 52 weeks.
        </p>
        <GitHubLink>Browse the repositories on GitHub</GitHubLink>
      </div>
    );
  }

  return (
    <div className="border-t border-edge">
      <div className="cad-label gutter flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-edge py-3">
        {source === "live" ? (
          <>
            <span className="text-status">Live GitHub</span>
            <span>{total.toLocaleString("en-US")} contributions in the last 52 weeks</span>
          </>
        ) : (
          <>
            <span className="text-warn">Fallback Preview</span>
            <span>SAMPLE_PREVIEW: connect GITHUB_TOKEN in Vercel</span>
          </>
        )}
      </div>
      <CadHeatmapGrid days={days} />
    </div>
  );
}
