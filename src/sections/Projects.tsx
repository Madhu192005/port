import { useState } from "react";
import { ArrowUpRight, ArrowRight, Layers2 } from "lucide-react";
import { projects } from "../content";
import { filters, type Filter, type Project } from "../types";
import { Modal, Label, External } from "../components/UI";
import { ProjectPreview } from "../components/ProjectPreview";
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
      <section id="work" className="section work wrap">
        <Label>Project showcase</Label>
        <div className="section-heading">
          <h2>
            Selected work<span>.</span>
          </h2>
          <a className="inline-link" href="#collection">
            Project index <ArrowRight size={16} />
          </a>
        </div>
        <div className="featured">
          {projects.slice(0, 4).map((p, i) => (
            <div key={p.title}>
              <button className="project-card" onClick={() => setDetail(p)}>
                <div className={"art art-" + i}>
                  <ProjectPreview
                    kind={
                      (["echo", "supply", "zip", "electricity"] as const)[i]
                    }
                  />
                  <span aria-hidden="true" className="shutters" />
                  <span className="art-id">PROJECT / 0{i + 1}</span>
                  <span className="open-card">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="category">{p.category}</div>
                <h3>{p.title}</h3>
                <div className="tags">
                  {p.stack.slice(0, 4).map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>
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
          <div className="category">{detail.category}</div>
          {projects.indexOf(detail) < 4 && (
            <ProjectPreview
              kind={
                (["echo", "supply", "zip", "electricity"] as const)[
                  projects.indexOf(detail)
                ]
              }
            />
          )}
          <p>{detail.description}</p>
          {detail.features && (
            <ul className="project-features">
              {detail.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}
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
