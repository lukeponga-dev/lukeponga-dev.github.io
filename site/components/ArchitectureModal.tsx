"use client";

import { useRef } from "react";
import type { PortfolioProject } from "@/lib/projects";

export default function ArchitectureModal({ project }: { project: PortfolioProject }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const architecture = project.architecture;
  const hasArchitecture = Boolean(architecture);
  const titleId = `project-details-title-${project.title.replaceAll(" ", "-")}`;

  return (
    <>
      <button
        className="architecture-trigger"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
      >
        {hasArchitecture ? "System architecture" : "Project details"} <span aria-hidden="true">↗</span>
      </button>
      <dialog
        className="architecture-dialog"
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="architecture-dialog-content">
          <div className="architecture-dialog-head">
            <div>
              <p className="micro-label">{hasArchitecture ? "SYSTEM ARCHITECTURE" : "PROJECT DETAILS"}</p>
              <h2 id={titleId}>{project.title}</h2>
            </div>
            <form method="dialog">
              <button className="dialog-close" aria-label="Close project details">×</button>
            </form>
          </div>
          <p className="architecture-description">{architecture?.description ?? project.description}</p>
          {architecture ? (
            <>
              <div className="architecture-flow" aria-label={`Known system flow for ${project.title}`}>
                {architecture.flow.map((step, index) => (
                  <div className="flow-unit" key={step}>
                    <div className="flow-step">
                      <span className="flow-index">{String(index + 1).padStart(2, "0")}</span>
                      <span>{step}</span>
                    </div>
                    {index < architecture.flow.length - 1 && <span className="flow-arrow" aria-hidden="true">↓</span>}
                  </div>
                ))}
              </div>
              <div className="tradeoff-note">
                <span className="micro-label">{architecture.tradeoff ? "ENGINEERING CONSTRAINT" : "ARCHITECTURE SCOPE"}</span>
                <p>{architecture.tradeoff ?? "Only the system details listed above are currently documented for this project."}</p>
              </div>
            </>
          ) : (
            <div className="tradeoff-note">
              <span className="micro-label">ARCHITECTURE NOT PROVIDED</span>
              <p>The supplied CV describes the project, but does not include its system design or implementation details.</p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
