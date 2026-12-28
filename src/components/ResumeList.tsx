import { Download } from "lucide-react";
import { resumes } from "../content";
const published = import.meta.glob("../assets/resumes/*.pdf", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;
export function ResumeList({
  files = published,
}: {
  files?: Record<string, string>;
}) {
  return (
    <div className="resumes">
      {resumes.map(([title, slug]) => {
        const url = files["../assets/resumes/" + slug + ".pdf"];
        return url ? (
          <a
            key={slug}
            href={url}
            download={"Madhusudhanan-S-" + slug + ".pdf"}
          >
            {title}
            <Download size={17} />
          </a>
        ) : (
          <p key={slug}>{title} · Public PDF unavailable</p>
        );
      })}
    </div>
  );
}
