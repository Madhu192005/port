import { useState } from "react";
import { ArrowUpRight, Layers2 } from "lucide-react";
import { projects } from "../content";
import { filters, type Filter, type Project } from "../types";
import { Modal, Label, External } from "../components/UI";
import { ProjectPreview } from "../components/ProjectPreview";
import { Showcase } from "../components/Showcase";
import { DeferredSkills } from "./Background";

export function selected(filter: Filter) {
  return filter === "All"
    ? projects
    : projects.filter((p) => p.filters.includes(filter));
}
export default function Projects() {
  const [detail, setDetail] = useState<Project | null>(null),
    [filter, setFilter] = useState<Filter>("All");
  return (
    <>
      <Showcase onView={setDetail} />
      <DeferredSkills />
      <section id="collection" className="section wrap">
        <Label>Collection</Label>
        <div className="section-heading">
          <h2>
            Project index<span>.</span>
          </h2>
          <span className="meta">{projects.length} projects</span>
        </div>
        <div className="filters" aria-label="Project filters">
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={f === filter}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="index-list" key={filter}>
          {selected(filter).map((p) => (
            <button key={p.title} onClick={() => setDetail(p)}>
              <Layers2 size={16} />
              <strong>{p.title}</strong>
              <small>{p.category}</small>
              <ArrowUpRight size={17} />
            </button>
          ))}
        </div>
      </section>
      {detail && (
        <Modal title={detail.title} onClose={() => setDetail(null)}>
          <div className="project-category">{detail.category}</div>
          {detail.screenshot && (
            <figure>
              <img
                src={detail.screenshot}
                alt={
                  detail.title +
                  (detail.showcase?.illustration
                    ? " illustration"
                    : " screenshot")
                }
              />
              {detail.showcase?.illustration && (
                <figcaption>Illustrative preview</figcaption>
              )}
            </figure>
          )}
          {detail.showcase && (
            <>
              <h3>Problem</h3>
              <p>{detail.showcase.problem}</p>
              <h3>Solution</h3>
            </>
          )}
          <p>{detail.description}</p>
          {detail.features && (
            <>
              <h3>Key features</h3>
              <ul className="project-features">
                {detail.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}
          {projects.indexOf(detail) < 4 && (
            <details className="workflow">
              <summary>Illustrative workflow</summary>
              <ProjectPreview
                kind={
                  (["echo", "supply", "zip", "electricity"] as const)[
                    projects.indexOf(detail)
                  ]
                }
              />
            </details>
          )}
          <h3>Technology</h3>
          <div className="tags">
            {detail.stack.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="modal-links">
            {detail.repo && (
              <External url={detail.repo}>
                GitHub <ArrowUpRight size={15} />
              </External>
            )}
            {detail.demo && (
              <External url={detail.demo}>
                Live demo <ArrowUpRight size={15} />
              </External>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
